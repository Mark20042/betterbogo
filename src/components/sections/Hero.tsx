import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type Hls from 'hls.js';
import Container from '../ui/Container';

const env = import.meta.env;
const siteName = env.VITE_SITE_NAME || 'BetterBogo';
const eyebrow =
  [env.VITE_PROVINCE, env.VITE_REGION].filter(Boolean).join(' · ') ||
  'Cebu · Region VII (Central Visayas)';

// The city film lives on Mux and is streamed as adaptive HLS from its CDN,
// so the masthead never sends the raw 24 MB export to the browser.
const MUX_PLAYBACK_ID = 'hhJlVGO9dKARJ4HFhPqmvJrqMh7mibFu6ccfyo3pCiM';
const MUX_SRC = `https://stream.mux.com/${MUX_PLAYBACK_ID}.m3u8`;
const MUX_POSTER = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.jpg?time=1&width=1920`;

// Band Navy masthead: flat colour band with the city film cropped behind it.
export default function Hero() {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const play = () => void video.play().catch(() => {});
    let hls: Hls | undefined;
    let cancelled = false;

    void import('hls.js').then(({ default: HlsPlayer }) => {
      if (cancelled) return;
      // Prefer MSE: some browsers advertise HLS support they cannot decode.
      if (HlsPlayer.isSupported()) {
        hls = new HlsPlayer({ capLevelToPlayerSize: true });
        hls.on(HlsPlayer.Events.MANIFEST_PARSED, play);
        hls.loadSource(MUX_SRC);
        hls.attachMedia(video);
        return;
      }
      // iOS Safari has no MSE and plays the manifest natively instead.
      video.src = MUX_SRC;
      video.addEventListener('loadedmetadata', play, { once: true });
    });

    return () => {
      cancelled = true;
      hls?.destroy();
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden border-b-4 border-ed-moss bg-ed-navy-2 py-20 text-ed-on-band md:py-[clamp(2.75rem,13vh,9rem)]">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center motion-reduce:hidden"
        poster={MUX_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ed-navy-2/90 via-ed-navy-2/65 to-ed-navy-2/30"
        aria-hidden
      />
      <Container>
        <div className="max-w-[850px] animate-fade-in">
          <p className="eyebrow flex items-center gap-2 text-ed-seal">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[clamp(36px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.02em] text-ed-on-band">
            {siteName}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-ed-on-band/85 max-md:text-base">
            {t('hero.subtitle')}
          </p>
        </div>
      </Container>
    </section>
  );
}
