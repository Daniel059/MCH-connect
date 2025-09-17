import React from 'react';

interface MCHLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon-only' | 'text-only';
  className?: string;
}

export function MCHLogo({ size = 'md', variant = 'full', className = '' }: MCHLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-xl'
  };

  if (variant === 'text-only') {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <span className={`font-bold text-primary ${textSizes[size]}`}>
          MCH Connect
        </span>
      </div>
    );
  }

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 96 96"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sky blue gradient background */}
        <defs>
          <linearGradient id="skyBlueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" />
            <stop offset="50%" stopColor="#4A90E2" />
            <stop offset="100%" stopColor="#2E86AB" />
          </linearGradient>
          <linearGradient id="motherGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="100%" stopColor="#A0522D" />
          </linearGradient>
          <linearGradient id="babyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4A460" />
            <stop offset="100%" stopColor="#DEB887" />
          </linearGradient>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.1"/>
          </filter>
        </defs>
        
        {/* Background circle with subtle shadow */}
        <circle cx="48" cy="48" r="48" fill="url(#skyBlueGradient)" filter="url(#softShadow)" />
        
        {/* Expectant mother silhouette */}
        <g transform="translate(18, 12)">
          {/* Head with hair detail */}
          <circle cx="16" cy="12" r="6" fill="url(#motherGradient)" />
          <path d="M12 8 Q16 6 20 8 Q22 10 20 12 Q16 10 12 12 Q10 10 12 8" fill="url(#motherGradient)" opacity="0.8" />
          
          {/* Body and pregnant belly */}
          <path
            d="M10 18 Q8 22 8 28 Q8 35 12 40 Q14 42 16 42 Q18 42 20 40 Q24 35 24 28 Q24 22 22 18 Q20 16 16 16 Q12 16 10 18 Z"
            fill="url(#motherGradient)"
          />
          
          {/* Pregnant belly highlight */}
          <ellipse cx="16" cy="30" rx="6" ry="8" fill="url(#motherGradient)" opacity="0.8" />
          <ellipse cx="16" cy="28" rx="4" ry="6" fill="white" opacity="0.1" />
          
          {/* Arms with more detail */}
          <path d="M10 20 Q6 22 6 26 Q6 28 8 28 Q10 26 10 24" fill="url(#motherGradient)" />
          <path d="M22 20 Q26 22 26 26 Q26 28 24 28 Q22 26 22 24" fill="url(#motherGradient)" />
          
          {/* Legs */}
          <path d="M12 42 Q10 46 10 52 Q10 54 12 54 Q14 52 14 48" fill="url(#motherGradient)" />
          <path d="M20 42 Q22 46 22 52 Q22 54 20 54 Q18 52 18 48" fill="url(#motherGradient)" />
        </g>
        
        {/* Baby/infant icon */}
        <g transform="translate(57, 22)">
          {/* Baby head */}
          <circle cx="8" cy="8" r="5" fill="url(#babyGradient)" />
          
          {/* Baby body */}
          <ellipse cx="8" cy="16" rx="4" ry="6" fill="url(#babyGradient)" />
          
          {/* Baby arms */}
          <circle cx="4" cy="14" r="2" fill="url(#babyGradient)" />
          <circle cx="12" cy="14" r="2" fill="url(#babyGradient)" />
          
          {/* Baby legs */}
          <circle cx="6" cy="20" r="1.5" fill="url(#babyGradient)" />
          <circle cx="10" cy="20" r="1.5" fill="url(#babyGradient)" />
          
          {/* Baby face features */}
          <circle cx="7" cy="7" r="0.5" fill="#333" />
          <circle cx="9" cy="7" r="0.5" fill="#333" />
          <path d="M6 9 Q8 10 10 9" stroke="#333" strokeWidth="0.5" fill="none" />
          
          {/* Baby highlight */}
          <ellipse cx="8" cy="6" rx="2" ry="1.5" fill="white" opacity="0.2" />
        </g>
        
        {/* Heart symbol between mother and baby */}
        <g transform="translate(40, 35)">
          <path
            d="M8 4 Q8 2 6 2 Q4 2 4 4 Q4 2 2 2 Q0 2 0 4 Q0 6 4 10 Q8 6 8 4 Z"
            fill="#FF69B4"
            opacity="0.8"
          />
          <path
            d="M8 4 Q8 2 6 2 Q4 2 4 4 Q4 2 2 2 Q0 2 0 4 Q0 6 4 10 Q8 6 8 4 Z"
            fill="white"
            opacity="0.3"
            transform="scale(0.8) translate(1, 1)"
          />
        </g>
        
        {/* MCH Text - only show if not icon-only variant */}
        {variant !== 'icon-only' && (
          <text
            x="48"
            y="78"
            textAnchor="middle"
            className={`${textSizes[size]} font-bold fill-white`}
            style={{ 
              fontSize: size === 'sm' ? '8px' : size === 'md' ? '10px' : size === 'lg' ? '12px' : '16px',
              fontFamily: 'system-ui, sans-serif'
            }}
          >
            MCH
          </text>
        )}
        
        {/* Decorative elements - small stars */}
        <g fill="white" opacity="0.6">
          <g transform="translate(15, 25) scale(0.4)">
            <path d="M5 0 L6 3 L10 3 L7 5 L8 8 L5 6 L2 8 L3 5 L0 3 L4 3 Z" />
          </g>
          <g transform="translate(70, 35) scale(0.3)">
            <path d="M5 0 L6 3 L10 3 L7 5 L8 8 L5 6 L2 8 L3 5 L0 3 L4 3 Z" />
          </g>
          <g transform="translate(25, 65) scale(0.25)">
            <path d="M5 0 L6 3 L10 3 L7 5 L8 8 L5 6 L2 8 L3 5 L0 3 L4 3 Z" />
          </g>
        </g>
        
        {/* Subtle overlay for depth */}
        <circle cx="48" cy="48" r="48" fill="none" stroke="white" strokeWidth="0.5" opacity="0.2" />
      </svg>
    </div>
  );
}