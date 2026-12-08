import type { ServiceItem } from '../data/barbershop';
import { REAL_PHOTOS } from '../data/barbershop';

interface ServiceVisualProps {
  visualType: ServiceItem['visualType'];
  index: string;
  caption: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export function ServiceVisual({
  visualType,
  index,
  caption,
  imageSrc,
  imageAlt,
  imagePosition = 'object-[50%_20%]',
}: ServiceVisualProps) {
  if (imageSrc) {
    return (
      <div className="relative h-52 bg-[#111111] overflow-hidden border-b border-[#B8924A]/25">
        <img
          src={imageSrc}
          alt={imageAlt || caption}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${imagePosition} transition-transform duration-500 group-hover:scale-105`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-[#0D0D0D]/25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-3 border border-[#B8924A]/30 pointer-events-none"
        />
        <span className="absolute top-5 left-6 z-10 font-serif text-xs tracking-[0.2em] text-[#F5E6C4] drop-shadow-sm tabular-nums">
          {index}
        </span>
        <span className="absolute bottom-4 left-6 right-6 z-10 text-[11px] font-medium tracking-[0.16em] uppercase text-[#FAF9F6] drop-shadow-sm">
          {caption}
        </span>
      </div>
    );
  }

  const backdropSrc =
    visualType === 'barba' ||
    visualType === 'barba-navalha' ||
    visualType === 'corte-navalha'
      ? REAL_PHOTOS.barberAtChair
      : REAL_PHOTOS.fullTeam;

  return (
    <div className="relative h-52 bg-[#111111] overflow-hidden border-b border-[#B8924A]/25">
      {/* Subtle real barbershop environment backdrop (ambient texture without face cropping) */}
      <img
        src={backdropSrc}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-bottom opacity-20 grayscale contrast-125 scale-110 transition-transform duration-500 group-hover:scale-[1.15]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 to-[#0D0D0D]/60"
      />

      {/* Editorial frame hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-3 border border-[#B8924A]/25 pointer-events-none"
      />

      {/* Center fine-line gold instrument illustration */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div className="w-16 h-16 flex items-center justify-center text-[#D2B270] transition-transform duration-300 group-hover:-translate-y-0.5">
          {renderInstrumentSvg(visualType)}
        </div>
        <span className="mt-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C2B8]">
          {caption}
        </span>
      </div>

      {/* Editorial numeric index */}
      <span className="absolute top-5 left-6 z-10 font-serif text-xs tracking-[0.2em] text-[#C9A35B] tabular-nums">
        {index}
      </span>
    </div>
  );
}

function renderInstrumentSvg(type: ServiceItem['visualType']) {
  switch (type) {
    case 'aparar-barba':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <rect
            x="24"
            y="18"
            width="16"
            height="34"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M24 22H40" stroke="currentColor" strokeWidth="1.5" />
          <path d="M27 12V18M32 10V18M37 12V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="34" r="2.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 42V46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'barba':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <path
            d="M22 22C22 15.373 26.477 10 32 10C37.523 10 42 15.373 42 22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M20 26H44L41 34H23L20 26Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M25 34L27 52H37L39 34"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M24 22H40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'barba-navalha':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <path
            d="M14 42L44 16L50 22L22 47L14 42Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 45L48 52C50.5 52.5 52 50 50.5 48L24 43"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="44" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'corte-navalha':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <path
            d="M16 20L48 34L45 41L14 26L16 20Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M46 37L20 50C17.5 51 16 48.5 18 47L42 35"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M18 14L44 26" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" strokeLinecap="round" />
        </svg>
      );
    case 'corte-tesoura':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <circle cx="20" cy="46" r="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="44" cy="46" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 41L42 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M40 41L22 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="32" cy="28.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'corte-cabelo':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" aria-hidden="true">
          <rect
            x="16"
            y="14"
            width="8"
            height="36"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M24 18H31M24 23H31M24 28H31M24 33H31M24 38H31M24 43H31M24 47H31"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M40 16L48 48" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="48" cy="48" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
