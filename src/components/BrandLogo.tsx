import React, { useState } from 'react';

interface BrandLogoProps {
  heightClass?: string;
  showText?: boolean;
  centered?: boolean;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  heightClass = 'h-9',
  showText = true,
  centered = false,
  onClick,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const content = (
    <div
      className={`inline-flex items-center gap-3 ${
        centered ? 'flex-col text-center gap-2' : 'text-left'
      }`}
    >
      {!imgFailed ? (
        <img
          src="/interactup-logo.png"
          alt="InteractUp Logo"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${heightClass} w-auto object-contain rounded-xl shrink-0`}
        />
      ) : (
        <div
          className={`${heightClass} aspect-square rounded-xl bg-[#C86D84] flex items-center justify-center shrink-0 shadow-sm`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="w-[68%] h-[68%]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="5"
              y="7"
              width="26"
              height="18"
              rx="6"
              fill="#FFFFFF"
              fillOpacity="0.2"
            />
            <path
              d="M11 21L16.5 14.5L20.5 18L26 11.5"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21.5 11.5H26V16"
              stroke="#F1E6E9"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="11" cy="21" r="2.2" fill="#FFFFFF" />
          </svg>
        </div>
      )}

      {showText && (
        <div className="flex flex-col leading-tight min-w-0">
          <span className="font-display font-bold tracking-tight text-[#23262E] text-base sm:text-lg whitespace-nowrap">
            INTERACTUP
          </span>
          <span className="text-[11px] font-medium text-[#6E7382] whitespace-nowrap">
            Accelerating Potential
          </span>
        </div>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D84] rounded-2xl transition-opacity hover:opacity-90 cursor-pointer"
        aria-label="InteractUp Home Lounge"
      >
        {content}
      </button>
    );
  }

  return content;
};
