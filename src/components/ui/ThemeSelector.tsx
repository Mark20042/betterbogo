/**
 * Theme selector component for choosing typography themes
 */

import { useState } from 'react';
import { typographyThemes } from '../../lib/typographyThemes';

interface ThemeSelectorProps {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
  className?: string;
}

export default function ThemeSelector({
  currentTheme,
  onThemeChange,
  className = '',
}: ThemeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const themes = Object.keys(typographyThemes);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 border border-ed-rule-strong bg-ed-paper px-3 py-2 text-ed-ink hover:border-ed-navy hover:bg-ed-paper-2 focus:outline-none focus:ring-2 focus:ring-ed-navy"
      >
        <span className="text-sm font-medium">Theme: {currentTheme}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-10 mt-1 w-48 border border-ed-rule bg-ed-paper">
          <div className="py-1">
            {themes.map(theme => (
              <button
                key={theme}
                onClick={() => {
                  onThemeChange(theme);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-ed-navy-tint hover:text-ed-navy ${
                  currentTheme === theme
                    ? 'bg-ed-navy-tint font-medium text-ed-navy'
                    : 'text-ed-ink-2'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="capitalize">{theme}</span>
                  {currentTheme === theme && (
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
