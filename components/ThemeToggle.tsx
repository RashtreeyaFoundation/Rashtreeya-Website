// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

'use client';

import { useState } from 'react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  function toggleTheme() {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    setTheme(next);
  }

  return (
    <button
      id="theme-toggle"
      className="glass-btn icon-btn"
      type="button"
      onClick={toggleTheme}
      aria-pressed={theme === 'light'}
      aria-label="Switch color theme"
    >
      <span id="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
