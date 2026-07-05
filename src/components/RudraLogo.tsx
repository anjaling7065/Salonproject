import React from "react";

interface LogoProps {
  className?: string;
  size?: number; // width and height in pixels
  showPhone?: boolean;
}

// 1. Icon Only: The elegant "R" fused with shears/scissors
export const RudraLogoIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 48,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
    >
      <defs>
        <linearGradient id="gold-grad-icon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B7845B" /> {/* Champagne Bronze */}
          <stop offset="30%" stopColor="#E6C594" /> {/* Bright Gold Highlight */}
          <stop offset="70%" stopColor="#C48A5A" /> {/* Copper Glow */}
          <stop offset="100%" stopColor="#8F5E36" /> {/* Dark Bronze */}
        </linearGradient>
        <filter id="subtle-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Elegant, Custom Serified "R" merged with Shears/Scissors */}
      <g filter="url(#subtle-shadow)">
        {/* Main Vertical Stem of R with elegant serifs */}
        <path
          d="M32 25 H45 C45 25 43 28 43 32 V72 C43 76 45 78 45 78 H32 C32 78 34 76 34 72 V32 C34 28 32 25 32 25 Z"
          fill="url(#gold-grad-icon)"
        />

        {/* The Bowl and Tail of the "R" beautifully swept with a scissors blade */}
        {/* Outer bowl path */}
        <path
          d="M43 32 C50 32 68 31 68 47 C68 59 52 61 43 61"
          stroke="url(#gold-grad-icon)"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Beautiful sweeping Tail of R (which also mimics a curved scissors blade) */}
        <path
          d="M48 59 C54 59 62 65 67 71 C70 74 72 78 74 78 C74 78 71 76 68 73 C62 67 55 61 48 61"
          fill="url(#gold-grad-icon)"
        />

        {/* Shear/Scissors Ring and Pivot Point */}
        {/* Scissors pivot screw */}
        <circle cx="48" cy="48" r="2.5" fill="#F8F6F2" />
        
        {/* Left Finger Loop / Scissors handle at lower-left of the bowl */}
        <circle
          cx="38"
          cy="58"
          r="6"
          stroke="url(#gold-grad-icon)"
          strokeWidth="3"
          fill="none"
        />
        {/* Accent loop connection */}
        <path
          d="M38 52 C38 52 42 49 46 49"
          stroke="url(#gold-grad-icon)"
          strokeWidth="2.5"
          fill="none"
        />

        {/* The elegant Shears crossing blade that sweeps up and outward, intersecting the R */}
        <path
          d="M33 65 C40 55 52 44 70 33 C72 31.8 73 31.5 72 33 C68 38 55 52 44 65"
          fill="url(#gold-grad-icon)"
        />

        {/* Delicate decorative hair whip/curves representing Unisex Salon style */}
        <path
          d="M66 38 C72 39 74 36 71 31 C68 26 58 24 50 25"
          stroke="url(#gold-grad-icon)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
};

// 2. Full Circular Luxury Badge Logo (exactly matching the user's logo mockup)
export const RudraLogoCircular: React.FC<LogoProps> = ({
  className = "",
  size = 180,
  showPhone = true,
}) => {
  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Outer container mimicking the black/dark textured circle badge */}
      <div
        className="absolute inset-0 rounded-full flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-luxury-gold/30 bg-[#1A1A1A]"
        style={{
          background: "radial-gradient(circle at center, #262626 0%, #111111 100%)",
        }}
      >
        {/* Internal Gold Ring with spacing */}
        <div className="absolute inset-2.5 rounded-full border-2 border-double border-luxury-gold/50" />
        <div className="absolute inset-3 rounded-full border border-luxury-gold/20" />

        {/* Content Centered */}
        <div className="relative flex flex-col items-center justify-center text-center w-full h-full px-4 pt-1 pb-2">
          {/* Main "R" Icon */}
          <RudraLogoIcon size={size * 0.38} className="mb-0" />

          {/* RUDRA BRAND NAME */}
          <h1
            className="font-cinzel font-semibold tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-[#B7845B] via-[#E6C594] to-[#C48A5A]"
            style={{
              fontSize: `${size * 0.09}px`,
              lineHeight: 1.1,
              marginTop: `${size * -0.01}px`
            }}
          >
            RUDRA
          </h1>

          {/* UNISEX SALON */}
          <span
            className="font-sans font-medium tracking-[0.25em] text-[#E6C594]/80 block"
            style={{
              fontSize: `${size * 0.045}px`,
              marginTop: `${size * 0.02}px`
            }}
          >
            UNISEX SALON
          </span>

          {/* Elegant Divider / flourishes */}
          <div className="flex items-center justify-center gap-1.5 w-1/2 opacity-70" style={{ marginTop: `${size * 0.02}px`, marginBottom: `${size * 0.01}px` }}>
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent to-[#B7845B]" />
            <span className="text-[#B7845B]" style={{ fontSize: `${size * 0.025}px` }}>♦</span>
            <div className="h-[1px] w-full bg-gradient-to-l from-transparent to-[#B7845B]" />
          </div>

          {/* PHONE CONTACT INFO */}
          {showPhone && (
            <span
              className="font-sans font-normal tracking-[0.15em] text-[#EFE8DD]/70 block"
              style={{
                fontSize: `${size * 0.042}px`
              }}
            >
              M : 8172931277
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// 3. Horizontal Modern Logo for Header / Navbars
export const RudraLogoHorizontal: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 40,
}) => {
  return (
    <div className={`flex items-center gap-2.5 group ${className}`}>
      {/* Icon portion */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-luxury-gold/30 bg-[#1A1A1A] group-hover:border-luxury-gold group-hover:scale-105 transition-all duration-500 shadow-md">
        {/* Thin Gold Circular Trim */}
        <div className="absolute inset-0.5 rounded-full border border-luxury-gold/15 pointer-events-none" />
        <RudraLogoIcon size={24} />
      </div>

      {/* Text portion */}
      <div className="flex flex-col">
        <span className="font-cinzel text-sm md:text-base font-bold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-[#B7845B] via-[#D8C3A5] to-[#C48A5A]">
          RUDRA
        </span>
        <span className="font-sans text-[7.5px] tracking-[0.35em] text-luxury-gray uppercase font-semibold leading-none">
          UNISEX SALON
        </span>
      </div>
    </div>
  );
};
