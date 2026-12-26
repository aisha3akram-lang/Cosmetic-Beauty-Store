import { useState } from 'react';
import type { ProductMedia } from '../types/store';

interface ProductMediaFrameProps {
  media: ProductMedia;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspectClassName?: string;
  hoverZoom?: boolean;
}

function EyelashCurlerStudioVisual({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3ECE2] via-[#EBE1D4] to-[#E1D4C3]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.75) 0%, transparent 52%), radial-gradient(circle at 75% 88%, rgba(194,161,126,0.22) 0%, transparent 48%)',
        }}
      />
      <div className="absolute bottom-[18%] h-[10%] w-[58%] rounded-[999px] bg-[#4A3C32]/12 blur-md" />
      <svg
        viewBox="0 0 280 210"
        className="relative z-10 h-[78%] w-[78%] drop-shadow-[0_12px_18px_rgba(74,60,50,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldRod" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4CAA8" />
            <stop offset="45%" stopColor="#C2A17E" />
            <stop offset="100%" stopColor="#8A6B54" />
          </linearGradient>
          <linearGradient id="goldLoop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DFC4A1" />
            <stop offset="100%" stopColor="#9B7A5E" />
          </linearGradient>
        </defs>
        {/* Top curved clamp */}
        <path
          d="M92 50 C112 31, 168 31, 188 50"
          stroke="url(#goldRod)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Inner silicone pad */}
        <path
          d="M97 65 C115 49, 165 49, 183 65"
          stroke="#4A3C32"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Lower clamp bar */}
        <path
          d="M94 72 C114 55, 166 55, 186 72"
          stroke="url(#goldRod)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Side support posts */}
        <path
          d="M94 50 L94 72 M186 50 L186 72 M103 65 L120 112 M177 65 L160 112"
          stroke="url(#goldRod)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Center pivot bar */}
        <circle cx="140" cy="108" r="5" fill="url(#goldRod)" />
        {/* Left handle stem and finger loop */}
        <path
          d="M120 112 L106 146"
          stroke="url(#goldRod)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse
          cx="98"
          cy="168"
          rx="18"
          ry="24"
          transform="rotate(14 98 168)"
          stroke="url(#goldLoop)"
          strokeWidth="5.5"
        />
        {/* Right handle stem and finger loop */}
        <path
          d="M160 112 L174 146"
          stroke="url(#goldRod)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse
          cx="182"
          cy="168"
          rx="18"
          ry="24"
          transform="rotate(-14 182 168)"
          stroke="url(#goldLoop)"
          strokeWidth="5.5"
        />
        {/* Upper sliding frame highlight */}
        <path
          d="M108 58 L128 106 M172 58 L152 106"
          stroke="#F5EFE7"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function ProductMediaFrame({
  media,
  alt,
  className = '',
  imageClassName = '',
  aspectClassName = 'aspect-[4/3]',
  hoverZoom = false,
}: ProductMediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (media.illustration === 'eyelash-curler') {
    return (
      <div className={`relative overflow-hidden bg-beige ${aspectClassName} ${className}`}>
        <div
          className={`h-full w-full transition-transform duration-300 ease-out ${
            hoverZoom ? 'group-hover:scale-[1.04]' : ''
          }`}
        >
          <EyelashCurlerStudioVisual alt={alt} />
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-ivory via-beige to-[#DFD3C3] p-6 text-center ${aspectClassName} ${className}`}
      >
        <span className="font-serif text-lg text-espresso">{alt}</span>
        <span className="mt-1 text-xs text-taupe">Cosmetic Beauty Store</span>
      </div>
    );
  }

  const baseScale = media.scale ?? 1;

  return (
    <div className={`relative overflow-hidden bg-beige ${aspectClassName} ${className}`}>
      <div
        className={`h-full w-full transition-transform duration-300 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.05]' : ''
        }`}
      >
        <img
          src={media.image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{
            objectPosition: media.objectPosition,
            transform: baseScale !== 1 ? `scale(${baseScale})` : undefined,
            transformOrigin: media.transformOrigin ?? media.objectPosition,
          }}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </div>
    </div>
  );
}
