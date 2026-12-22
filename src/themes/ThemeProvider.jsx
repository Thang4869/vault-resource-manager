import React from 'react';
import { getThemeTokens, normalizeTheme } from './themeTokens.js';
import './liquidGlass.css';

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
      {children}
    </div>
  );
}
