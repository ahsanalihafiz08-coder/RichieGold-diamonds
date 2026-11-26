import React from 'react';
import { DiamondShape } from '../data/collections';

interface DiamondShapeSvgProps {
  shape: DiamondShape;
  className?: string;
}

/**
 * Architectural top-down facet diagrams for each diamond cut.
 * Ensures accurate cut geometry rather than generic gemstone substitutes.
 */
export const DiamondShapeSvg: React.FC<DiamondShapeSvgProps> = ({
  shape,
  className = 'w-14 h-14',
}) => {
  const stroke = '#241914';
  const innerStroke = '#8B7765';
  const fill = '#FAF6F0';

  switch (shape) {
    case 'Round':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="30" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <polygon points="40,22 53,27 58,40 53,53 40,58 27,53 22,40 27,27" stroke={stroke} strokeWidth="1" />
          <polygon points="40,10 53,27 70,40 53,53 40,70 27,53 10,40 27,27" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="10" x2="40" y2="22" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="58" x2="40" y2="70" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="10" y1="40" x2="22" y2="40" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="58" y1="40" x2="70" y2="40" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Oval':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <ellipse cx="40" cy="40" rx="22" ry="31" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <polygon points="40,20 51,28 54,40 51,52 40,60 29,52 26,40 29,28" stroke={stroke} strokeWidth="1" />
          <polygon points="40,9 51,28 62,40 51,52 40,71 29,52 18,40 29,28" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="9" x2="40" y2="20" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="60" x2="40" y2="71" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Emerald':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <polygon points="24,10 56,10 62,17 62,63 56,70 24,70 18,63 18,17" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <polygon points="27,16 53,16 57,21 57,59 53,64 27,64 23,59 23,21" stroke={innerStroke} strokeWidth="0.9" />
          <polygon points="30,22 50,22 52,25 52,55 50,58 30,58 28,55 28,25" stroke={stroke} strokeWidth="1" />
          <line x1="24" y1="10" x2="30" y2="22" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="56" y1="10" x2="50" y2="22" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="18" y1="17" x2="28" y2="25" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="62" y1="17" x2="52" y2="25" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="24" y1="70" x2="30" y2="58" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="56" y1="70" x2="50" y2="58" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="18" y1="63" x2="28" y2="55" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="62" y1="63" x2="52" y2="55" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Pear':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <path
            d="M40 9 C48 23, 62 35, 62 49 C62 62, 52 71, 40 71 C28 71, 18 62, 18 49 C18 35, 32 23, 40 9 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M40 21 C45 30, 53 38, 53 48 C53 56, 47 61, 40 61 C33 61, 27 56, 27 48 C27 38, 35 30, 40 21 Z"
            stroke={stroke}
            strokeWidth="1"
          />
          <line x1="40" y1="9" x2="40" y2="21" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="61" x2="40" y2="71" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="18" y1="49" x2="27" y2="48" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="62" y1="49" x2="53" y2="48" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="25" y1="33" x2="33" y2="37" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="55" y1="33" x2="47" y2="37" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="26" y1="64" x2="33" y2="58" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="54" y1="64" x2="47" y2="58" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Radiant':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <polygon points="23,11 57,11 63,18 63,62 57,69 23,69 17,62 17,18" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <polygon points="28,20 52,20 55,24 55,56 52,60 28,60 25,56 25,24" stroke={stroke} strokeWidth="1" />
          <line x1="23" y1="11" x2="28" y2="20" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="57" y1="11" x2="52" y2="20" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="11" x2="28" y2="20" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="40" y1="11" x2="52" y2="20" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="40" y1="69" x2="28" y2="60" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="40" y1="69" x2="52" y2="60" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="17" y1="40" x2="25" y2="24" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="17" y1="40" x2="25" y2="56" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="63" y1="40" x2="55" y2="24" stroke={innerStroke} strokeWidth="0.8" />
          <line x1="63" y1="40" x2="55" y2="56" stroke={innerStroke} strokeWidth="0.8" />
        </svg>
      );

    case 'Princess':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="13" y="13" width="54" height="54" rx="2" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <rect x="23" y="23" width="34" height="34" stroke={stroke} strokeWidth="1" />
          <line x1="13" y1="13" x2="67" y2="67" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="67" y1="13" x2="13" y2="67" stroke={innerStroke} strokeWidth="0.85" />
          <polygon points="40,13 57,40 40,67 23,40" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Marquise':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <path
            d="M40 7 C55 21, 59 32, 59 40 C59 48, 55 59, 40 73 C25 59, 21 48, 21 40 C21 32, 25 21, 40 7 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M40 19 C49 28, 51 35, 51 40 C51 45, 49 52, 40 61 C31 52, 29 45, 29 40 C29 35, 31 28, 40 19 Z"
            stroke={stroke}
            strokeWidth="1"
          />
          <line x1="40" y1="7" x2="40" y2="19" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="61" x2="40" y2="73" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="21" y1="40" x2="29" y2="40" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="51" y1="40" x2="59" y2="40" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="27" y1="26" x2="34" y2="29" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="53" y1="26" x2="46" y2="29" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="27" y1="54" x2="34" y2="51" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="53" y1="54" x2="46" y2="51" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Heart':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <path
            d="M40 25 C34 13, 14 14, 13 31 C12 46, 26 57, 40 69 C54 57, 68 46, 67 31 C66 14, 46 13, 40 25 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M40 31 C36 22, 22 23, 21 33 C20 43, 30 51, 40 59 C50 51, 60 43, 59 33 C58 23, 44 22, 40 31 Z"
            stroke={stroke}
            strokeWidth="1"
          />
          <line x1="40" y1="25" x2="40" y2="31" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="59" x2="40" y2="69" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="13" y1="31" x2="21" y2="33" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="67" y1="31" x2="59" y2="33" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="25" y1="18" x2="29" y2="25" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="55" y1="18" x2="51" y2="25" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );

    case 'Cushion':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <path
            d="M21 15 Q40 11 59 15 Q69 21 65 40 Q69 59 59 65 Q40 69 21 65 Q11 59 15 40 Q11 21 21 15 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M27 24 Q40 21 53 24 Q59 27 56 40 Q59 53 53 56 Q40 59 27 56 Q21 53 24 40 Q21 27 27 24 Z"
            stroke={stroke}
            strokeWidth="1"
          />
          <line x1="21" y1="15" x2="27" y2="24" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="59" y1="15" x2="53" y2="24" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="21" y1="65" x2="27" y2="56" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="59" y1="65" x2="53" y2="56" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="13" x2="40" y2="22" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="40" y1="58" x2="40" y2="67" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="13" y1="40" x2="23" y2="40" stroke={innerStroke} strokeWidth="0.85" />
          <line x1="57" y1="40" x2="67" y2="40" stroke={innerStroke} strokeWidth="0.85" />
        </svg>
      );
  }
};
