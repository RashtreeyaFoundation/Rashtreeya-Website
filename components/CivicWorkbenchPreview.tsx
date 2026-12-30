// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

'use client';

import { useState } from 'react';
import { PREVIEW_DATA, type PreviewLang, type PreviewMode } from '@/lib/preview-data';

const MODE_OPTIONS: readonly { id: PreviewMode; label: string }[] = [
  { id: 'statement', label: '6-Part Statement Lens' },
  { id: 'bill', label: '6-Sector Bill Impact Matrix' },
];

const LANG_OPTIONS: readonly { id: PreviewLang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'ml', label: 'മലയാളം' },
  { id: 'ur', label: 'اردو (RTL)' },
];

export function CivicWorkbenchPreview() {
  const [mode, setMode] = useState<PreviewMode>('statement');
  const [lang, setLang] = useState<PreviewLang>('en');

  const entry = PREVIEW_DATA[mode][lang];

  return (
    <div className="glass-card preview-shell">
      <div className="preview-controls">
        <div className="segmented" role="tablist" aria-label="Civic workbench view">
          {MODE_OPTIONS.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                className={active ? 'seg-btn is-active' : 'seg-btn'}
                data-mode={opt.id}
                aria-selected={active}
                onClick={() => setMode(opt.id)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="segmented" role="tablist" aria-label="Language preview selector">
          {LANG_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                className={active ? 'seg-btn is-active' : 'seg-btn'}
                data-lang={opt.id}
                lang={opt.id}
                aria-selected={active}
                onClick={() => setLang(opt.id)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="preview-stage"
        className="preview-stage"
        dir={entry.dir}
        lang={entry.lang}
        aria-live="polite"
      >
        <div className="preview-meta">
          <span id="preview-ring" className="trust-pill pill-institutional compact-pill">
            [T] OFFICIAL BASELINE + [A] NEUTRAL SYNTHESIS
          </span>
          <span id="preview-citation" className="mono-meta">
            {entry.citation}
          </span>
        </div>
        <h3 id="preview-title">{entry.title}</h3>
        <p id="preview-summary" className="preview-summary">
          {entry.summary}
        </p>
        <div id="preview-grid" className="preview-grid">
          {entry.tiles.map((tile) => (
            <article key={tile.label} className={`preview-tile tile-${tile.tone}`}>
              <span className="preview-tile-label">{tile.label}</span>
              <p>{tile.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
