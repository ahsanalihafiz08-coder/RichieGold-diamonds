import React from 'react';
import { EngagementStyle } from '../data/collections';

interface EngagementStyleSvgProps {
  styleName: EngagementStyle;
  className?: string;
}

export const EngagementStyleSvg: React.FC<EngagementStyleSvgProps> = ({
  styleName,
  className = 'w-11 h-11',
}) => {
  const stroke = 'currentColor';
  const accent = '#8B7765';

  switch (styleName) {
    case 'Solitaire Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="48" r="19" stroke={stroke} strokeWidth="2.2" />
          <circle cx="40" cy="48" r="14.5" stroke={accent} strokeWidth="1" />
          <polygon
            points="40,12 49,21 45,28 35,28 31,21"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <line x1="31" y1="21" x2="49" y2="21" stroke={accent} strokeWidth="1" />
          <line x1="40" y1="12" x2="40" y2="28" stroke={accent} strokeWidth="0.9" />
        </svg>
      );

    case 'Halo Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="51" r="18" stroke={stroke} strokeWidth="2.2" />
          <circle cx="40" cy="24" r="12" fill="#FAF6F0" stroke={stroke} strokeWidth="1.4" strokeDasharray="2.5 2.5" />
          <circle cx="40" cy="24" r="7.2" fill="#FAF6F0" stroke={stroke} strokeWidth="1.5" />
          <circle cx="40" cy="24" r="3.5" stroke={accent} strokeWidth="0.9" />
        </svg>
      );

    case 'Side-Stone Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="49" r="19" stroke={stroke} strokeWidth="2.2" />
          <circle cx="24" cy="37" r="2.2" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
          <circle cx="29" cy="31" r="2.2" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
          <circle cx="51" cy="31" r="2.2" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
          <circle cx="56" cy="37" r="2.2" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
          <polygon
            points="40,13 48,22 44,29 36,29 32,22"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <line x1="32" y1="22" x2="48" y2="22" stroke={accent} strokeWidth="1" />
        </svg>
      );

    case 'Trilogy Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="50" r="18.5" stroke={stroke} strokeWidth="2.2" />
          <polygon
            points="24,20 29,25 27,31 21,31 19,25"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <polygon
            points="56,20 61,25 59,31 53,31 51,25"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <polygon
            points="40,13 48,21 44,29 36,29 32,21"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <line x1="32" y1="21" x2="48" y2="21" stroke={accent} strokeWidth="1" />
        </svg>
      );

    case 'Under-Halo Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="50" r="18" stroke={stroke} strokeWidth="2.2" />
          <rect x="29" y="25" width="22" height="5" rx="2.5" fill="#FAF6F0" stroke={stroke} strokeWidth="1.3" />
          <circle cx="33.5" cy="27.5" r="1" fill={stroke} />
          <circle cx="40" cy="27.5" r="1" fill={stroke} />
          <circle cx="46.5" cy="27.5" r="1" fill={stroke} />
          <polygon
            points="40,11 50,19 46,25 34,25 30,19"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <line x1="30" y1="19" x2="50" y2="19" stroke={accent} strokeWidth="1" />
        </svg>
      );

    case 'Toi et Moi Rings':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="50" r="18.5" stroke={stroke} strokeWidth="2.2" />
          <path
            d="M32 13 C36 19, 39 23, 39 27 C39 31, 36 34, 32 34 C28 34, 25 31, 25 27 C25 23, 28 19, 32 13 Z"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="42"
            y="14"
            width="13"
            height="19"
            rx="2"
            fill="#FAF6F0"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="45" y="17.5" width="7" height="12" stroke={accent} strokeWidth="0.9" />
        </svg>
      );

    case 'Gemstone Rings':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="50" r="18.5" stroke={stroke} strokeWidth="2.2" />
          <ellipse cx="40" cy="23" rx="10" ry="12" fill="#EAE0D2" stroke={stroke} strokeWidth="1.6" />
          <polygon
            points="40,15 46,20 46,26 40,31 34,26 34,20"
            stroke={accent}
            strokeWidth="1.1"
          />
          <circle cx="26" cy="26" r="2.3" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
          <circle cx="54" cy="26" r="2.3" fill="#FAF6F0" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
};
