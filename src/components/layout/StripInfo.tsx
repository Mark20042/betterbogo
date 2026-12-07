import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

// Bogo City, Cebu
const LATITUDE = 11.0517;
const LONGITUDE = 124.0055;

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=' +
  `${LATITUDE}&longitude=${LONGITUDE}` +
  '&current=temperature_2m&timezone=Asia%2FManila';

const dateFormat: Intl.DateTimeFormatOptions = {
  timeZone: 'Asia/Manila',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
};

const timeFormat: Intl.DateTimeFormatOptions = {
  timeZone: 'Asia/Manila',
  hour: 'numeric',
  minute: '2-digit',
};

/**
 * Live line for the utility strip: current temperature in Bogo City plus the
 * Philippine date and time. The temperature is dropped when the weather
 * request fails, so the strip never shows a stale or invented number.
 */
type StripInfoProps = {
  className?: string;
};

const StripInfo: React.FC<StripInfoProps> = ({ className = '' }) => {
  const { t } = useTranslation();
  const [now, setNow] = useState(() => new Date());
  const [temperature, setTemperature] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch(WEATHER_URL, { signal: controller.signal })
      .then(response => (response.ok ? response.json() : null))
      .then(data => {
        const value = data?.current?.temperature_2m;
        if (typeof value === 'number') setTemperature(Math.round(value));
      })
      .catch(() => {
        /* offline or blocked: keep the temperature hidden */
      });

    return () => controller.abort();
  }, []);

  return (
    <div
      className={`hidden whitespace-nowrap text-[9px] leading-none text-ed-on-band/70 sm:flex sm:flex-row sm:items-center sm:gap-1.5 xl:gap-2 xl:text-[11px] ${className}`}
    >
      {temperature !== null && (
        <>
          <span className="font-semibold tabular-nums text-ed-on-band">
            {temperature}°C
          </span>
          <span
            className="hidden text-ed-on-band/30 sm:inline"
            aria-hidden="true"
          >
            |
          </span>
        </>
      )}

      <time
        className="tabular-nums"
        dateTime={now.toISOString()}
        aria-label={t('hotlines.dateTime')}
      >
        <span>{now.toLocaleDateString('en-PH', dateFormat)}</span>
        <span className="text-ed-on-band/40" aria-hidden="true">
          {' '}
          ·{' '}
        </span>
        <span>{now.toLocaleTimeString('en-PH', timeFormat)} PHT</span>
      </time>
    </div>
  );
};

export default StripInfo;
