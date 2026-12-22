import React from 'react';
import { getThemeTokens, normalizeTheme } from './themeTokens.js';

export default function ThemeProvider({ theme, dark, className, style, children }) {
  const selectedTheme = normalizeTheme(theme);

  return (
    <div
      data-vault-theme={selectedTheme}
      className={className}
      style={{
        ...getThemeTokens(selectedTheme, dark),
        ...style,
      }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        width="1"
        height="1"
        style={{ position: 'absolute', inset: '-1px', overflow: 'hidden', pointerEvents: 'none' }}
      >
        <defs>
          <filter
            id="vault-liquid-refraction"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="8"
              result="glassNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="glassNoise"
              scale="14"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
