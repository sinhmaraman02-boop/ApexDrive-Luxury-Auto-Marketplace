import React, { useState } from 'react';
import { APEX_BRAND_ASSETS } from '../../data/navigation';

interface ApexLogoProps {
  className?: string;
}

export const ApexLogo: React.FC<ApexLogoProps> = ({ className = 'h-8 w-auto' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        className={className}
        viewBox="0 0 40 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="ApexMotors Monogram Logo"
      >
        <path
          d="M20 2L38 30H29.5L20 14.5L10.5 30H2L20 2Z"
          fill="url(#apexGrad)"
        />
        <path d="M14 23H26L23 28H17L14 23Z" fill="#00D2FF" />
        <defs>
          <linearGradient id="apexGrad" x1="2" y1="2" x2="38" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D2FF" />
            <stop offset="1" stopColor="#0066FF" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <img
      src={APEX_BRAND_ASSETS.logoUrl}
      alt="ApexMotors Monogram Logo"
      className={`${className} object-contain`}
      onError={() => setImgFailed(true)}
    />
  );
};
