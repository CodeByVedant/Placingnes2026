import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function MobileThemeSelector() {
  const { theme, changeTheme } = useTheme();

  const themes = [
    { id: 'light', label: 'Light', icon: 'fa-sun' },
    { id: 'dark', label: 'Dark', icon: 'fa-moon' },
    { id: 'classic', label: 'Classic', icon: 'fa-palette' }
  ];

  return (
    <div className="pt-2 mt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
      <p 
        className="text-[10px] font-black uppercase tracking-wider px-3 py-1 mb-2" 
        style={{ color: 'var(--text-tertiary)' }}
      >
        Theme
      </p>
      <div className="flex gap-2 px-3 py-2">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => changeTheme(t.id)}
            className={`flex-1 text-xs font-bold py-2.5 px-2 border-2 transition-all ${
              theme === t.id 
                ? 'bg-red-600 text-white border-black' 
                : 'hover:bg-yellow-100'
            }`}
            style={theme !== t.id ? {
              backgroundColor: 'var(--bg-panel)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)'
            } : {}}
          >
            <i className={`fa-solid ${t.icon} mr-1`} />
            <span className="hidden xs:inline">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
