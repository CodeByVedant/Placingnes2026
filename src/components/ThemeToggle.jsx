import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, changeTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const themes = [
    { id: 'light', label: 'Light' },
    { id: 'dark', label: 'Dark' },
    { id: 'classic', label: 'Classic' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const handleThemeChange = (themeId) => {
    changeTheme(themeId);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        style={{
          width: '40px',
          height: '40px',
          border: '2px solid var(--border-color)',
          backgroundColor: 'var(--bg-panel)',
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '16px',
          flexShrink: 0
        }}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '🎨'}
      </button>

      {isOpen && (
        <div 
          style={{
            position: 'absolute',
            right: '0',
            marginTop: '8px',
            backgroundColor: 'var(--bg-panel)',
            border: '3px solid var(--border-color)',
            boxShadow: '4px 4px 0 var(--shadow-color)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            padding: '4px',
            minWidth: '110px'
          }}
        >
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => handleThemeChange(t.id)}
              style={{
                padding: '10px 16px',
                fontSize: '13px',
                fontWeight: 'bold',
                backgroundColor: theme === t.id ? '#E21818' : 'var(--bg-panel)',
                color: theme === t.id ? '#FFFFFF' : 'var(--text-primary)',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'background-color 0.2s',
                whiteSpace: 'nowrap',
                marginBottom: '2px'
              }}
              onMouseEnter={(e) => {
                if (theme !== t.id) {
                  e.currentTarget.style.backgroundColor = '#FFD700';
                  e.currentTarget.style.color = '#080808';
                }
              }}
              onMouseLeave={(e) => {
                if (theme !== t.id) {
                  e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
