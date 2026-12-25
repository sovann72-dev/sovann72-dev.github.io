import type { Locale } from "../lib/i18n";

interface CountryFlagProps {
  locale: Locale;
  className?: string;
}

export function CountryFlag({ locale, className = "" }: CountryFlagProps) {
  if (locale === "en") {
    return (
      <svg
        viewBox="0 0 120 70"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <rect width="120" height="70" fill="#012169" />
        {/* St Andrew's white diagonal saltire (exact 2:1 slope through center 60,35) */}
        <path
          d="M-10,0 L130,70 M130,0 L-10,70"
          stroke="#FFFFFF"
          strokeWidth="6"
        />
        {/* St Patrick's counterchanged red saltire polygons (no clipPath ID collisions) */}
        <g fill="#C8102E">
          <polygon points="-10,0 60,35 55.53,35 -10,2.24" />
          <polygon points="60,35 130,70 130,67.76 64.47,35" />
          <polygon points="60,35 130,0 125.53,0 60,32.76" />
          <polygon points="60,35 -10,70 -5.53,70 60,37.24" />
        </g>
        {/* St George's white fimbriation */}
        <rect x="0" y="30" width="120" height="10" fill="#FFFFFF" />
        <rect x="55" y="0" width="10" height="70" fill="#FFFFFF" />
        {/* St George's red cross */}
        <rect x="0" y="32" width="120" height="6" fill="#C8102E" />
        <rect x="57" y="0" width="6" height="70" fill="#C8102E" />
      </svg>
    );
  }

  if (locale === "km") {
    return (
      <svg
        viewBox="0 0 120 70"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Top and bottom royal blue bands */}
        <rect width="120" height="70" fill="#022687" />
        {/* Center crimson red band */}
        <rect x="0" y="23" width="120" height="24" fill="#E6192E" />
        {/* Angkor Wat temple silhouette positioned cleanly in the right-center red band */}
        <g transform="translate(68 35.5) scale(0.9) translate(-64 -35.5)">
          <g fill="#FFFFFF">
            {/* Stepped base terraces */}
            <rect x="49.5" y="42.1" width="29" height="1.1" />
            <rect x="50.7" y="40.9" width="26.6" height="1.2" />
            <rect x="52" y="39.8" width="24" height="1.1" />
            {/* Main colonnaded gallery */}
            <rect x="52.6" y="36.2" width="22.8" height="3.6" />
            {/* Left flanking prang (lotus-bud spire) */}
            <polygon points="54.2,36.2 58.8,36.2 58.4,34.4 58.6,34.1 58.1,32.7 57.6,31.3 56.5,29.4 55.4,31.3 54.9,32.7 54.4,34.1 54.6,34.4" />
            {/* Center main prang */}
            <polygon points="61,36.2 67,36.2 66.5,34 66.7,33.6 66.1,31.7 65.5,29.9 64.8,28.3 64,26.8 63.2,28.3 62.5,29.9 61.9,31.7 61.3,33.6 61.5,34" />
            {/* Right flanking prang */}
            <polygon points="69.2,36.2 73.8,36.2 73.4,34.4 73.6,34.1 73.1,32.7 72.6,31.3 71.5,29.4 70.4,31.3 69.9,32.7 69.4,34.1 69.6,34.4" />
          </g>
          {/* Fine architectural linework & portals */}
          <g
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="0.42"
            strokeOpacity="0.65"
          >
            <line x1="50.7" y1="42.1" x2="77.3" y2="42.1" />
            <line x1="52" y1="40.9" x2="76" y2="40.9" />
            <line x1="52.6" y1="39.8" x2="75.4" y2="39.8" />
            <line x1="52.6" y1="36.2" x2="75.4" y2="36.2" />
            {/* Tower cornice bands */}
            <line x1="61.5" y1="33.8" x2="66.5" y2="33.8" />
            <line x1="62.1" y1="31.7" x2="65.9" y2="31.7" />
            <line x1="62.8" y1="29.8" x2="65.2" y2="29.8" />
            <line x1="54.6" y1="34.2" x2="58.4" y2="34.2" />
            <line x1="55.1" y1="32.6" x2="57.9" y2="32.6" />
            <line x1="69.6" y1="34.2" x2="73.4" y2="34.2" />
            <line x1="70.1" y1="32.6" x2="72.9" y2="32.6" />
          </g>
          <g fill="#1A1A1A" fillOpacity="0.58">
            <rect x="63.1" y="37.5" width="1.8" height="2.3" />
            <rect x="55.8" y="37.7" width="1.4" height="2.1" />
            <rect x="70.8" y="37.7" width="1.4" height="2.1" />
          </g>
        </g>
      </svg>
    );
  }

  // France (fr)
  return (
    <svg
      viewBox="0 0 120 70"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="0" y="0" width="44" height="70" fill="#002654" />
      <rect x="44" y="0" width="32" height="70" fill="#FFFFFF" />
      <rect x="76" y="0" width="44" height="70" fill="#CE1126" />
    </svg>
  );
}
