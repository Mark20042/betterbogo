import React from 'react';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type Hotline = {
  label: string;
  labelKey: string;
  numbers: string[];
  urgent?: boolean;
};

const hotlines: Hotline[] = [
  {
    label: 'Command Center',
    labelKey: 'hotlines.commandCenter',
    numbers: ['0995-614-6128'],
    urgent: true,
  },
  {
    label: 'CBDRRMO',
    labelKey: 'hotlines.cbdrrmo',
    numbers: ['0945-685-2435'],
  },
  {
    label: 'Police Station',
    labelKey: 'hotlines.police',
    numbers: ['0905-600-2028', '0921-236-5637'],
  },
  {
    label: 'Fire Station',
    labelKey: 'hotlines.fire',
    numbers: ['0917-127-9158'],
  },
];

const HotlineNumber: React.FC<{ number: string; label: string }> = ({
  number,
  label,
}) => (
  <a
    href={`tel:${number.replace(/-/g, '')}`}
    aria-label={`${label}: ${number}`}
    className="inline-block shrink-0 whitespace-nowrap font-display text-[10.5px] font-bold leading-tight tracking-[-0.01em] tabular-nums text-ed-on-band no-underline decoration-ed-on-band/60 underline-offset-2 hover:underline sm:text-[12px]"
  >
    {number}
  </a>
);

/**
 * Emergency hotlines, designed for the dark utility strip at the very top of
 * the header: a phone icon, caption and number per agency. Two agencies per
 * row on phones, one inline row with hairline dividers from `sm` up. Every
 * number is a `tel:` link.
 */
const EmergencyHotlines: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
      <span className="hidden shrink-0 lg:flex">
        <span className="font-display text-[13px] font-bold uppercase leading-none tracking-[0.16em] text-ed-seal">
          {t('hotlines.caption')}
        </span>
      </span>
      <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-0 sm:gap-y-1.5">
        {hotlines.map((hotline, index) => (
          <div
            key={hotline.label}
            className={`flex min-w-0 items-start gap-1.5 sm:items-center sm:gap-2 ${
              index > 0 ? 'sm:border-l sm:border-ed-on-band/20 sm:pl-5' : ''
            } ${index < hotlines.length - 1 ? 'sm:mr-5' : ''}`}
          >
            <Phone
              className="mt-[1px] hidden h-3 w-3 shrink-0 text-ed-seal min-[360px]:block sm:mt-0 sm:h-3.5 sm:w-3.5"
              aria-hidden
            />
            <div className="flex min-w-0 flex-col">
              <span
                className={`whitespace-nowrap text-[8px] font-semibold uppercase leading-none tracking-[0.08em] min-[360px]:tracking-[0.1em] sm:text-[9px] sm:tracking-[0.16em] ${
                  hotline.urgent ? 'text-ed-seal' : 'text-ed-on-band/55'
                }`}
              >
                {t(hotline.labelKey, hotline.label)}
              </span>
              <span className="mt-0.5 flex flex-wrap gap-x-1.5">
                {hotline.numbers.map(number => (
                  <HotlineNumber
                    key={number}
                    number={number}
                    label={hotline.label}
                  />
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyHotlines;
