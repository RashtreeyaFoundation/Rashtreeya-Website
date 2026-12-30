// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

import { CivicWorkbenchPreview } from '@/components/CivicWorkbenchPreview';
import { RashtreeyaLogoSlot } from '@/components/RashtreeyaLogoSlot';
import { ThemeToggle } from '@/components/ThemeToggle';

const OFFICIAL_INDIA_PORTALS = [
  { domain: 'egazette.gov.in', tone: 'portal-institutional' },
  { domain: 'sansad.in', tone: 'portal-institutional' },
  { domain: 'prsindia.org', tone: 'portal-institutional' },
  { domain: 'rbi.org.in', tone: 'portal-verified' },
  { domain: 'mospi.gov.in', tone: 'portal-verified' },
] as const;

export default function HomePage() {
  return (
    <>
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Rashtreeya Home">
            <RashtreeyaLogoSlot />
            <span className="brand-wordmark">
              <strong>Rashtreeya</strong>
              <span className="brand-indic-hi" lang="hi">
                राष्ट्रीय
              </span>
              <span className="brand-dot" aria-hidden="true">
                ·
              </span>
              <span className="brand-indic-ml" lang="ml">
                രാഷ്ട്രീയം
              </span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            <a href="#features">Features</a>
            <a href="#neutrality">Editorial Neutrality</a>
            <a href="#preview">22 Indian Languages</a>
            <a href="#packs">Country Packs</a>
            <a href="#platforms">Open Source</a>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <a className="primary-btn" href="#platforms">
              Download Free
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="hero">
          <div className="container hero-inner">
            <div className="trust-pill-row" role="list" aria-label="Core civic guarantees">
              <span className="trust-pill pill-verified" role="listitem">
                100% LOCAL-FIRST · OFFLINE BY DEFAULT
              </span>
              <span className="trust-pill pill-institutional" role="listitem">
                STRICTLY NON-PARTISAN · MEMKERNEL U &gt; T &gt; A
              </span>
              <span className="trust-pill pill-accent" role="listitem">
                INDIA 22 LANGUAGES + GLOBAL PACKS
              </span>
            </div>

            <h1 className="hero-title">
              Read the record. See every side.
              <br />
              Decide for yourself.
            </h1>

            <p className="hero-subtitle">
              Rashtreeya turns dense Parliamentary Bills, Budgets, Gazettes, and political speeches
              into calm, mother-tongue briefings — pairing verified official records with
              steel-manned arguments from every side, completely privately on your own device.
            </p>

            <div className="hero-cta-row">
              <a className="primary-btn btn-lg" href="#platforms">
                Download for macOS, Windows, Linux, iOS &amp; Android
              </a>
              <a className="glass-btn btn-lg" href="#neutrality">
                Read Our Editorial Neutrality Charter &rarr;
              </a>
            </div>

            <div id="features" className="pillars-grid">
              <article className="glass-card pillar-card pillar-accent">
                <p className="eyebrow eyebrow-accent">DECODE · 22 INDIAN LANGUAGES</p>
                <h2>Bills, Gazettes &amp; Budgets in Plain Mother Tongue</h2>
                <p>
                  Drop any official PDF or scan a circular offline. Get a 6-sector Impact Matrix
                  covering households, farmers, MSMEs, federalism, fiscal outlays, and
                  constitutional rights.
                </p>
              </article>

              <article className="glass-card pillar-card pillar-institutional">
                <p className="eyebrow eyebrow-institutional">READ BETWEEN THE LINES</p>
                <h2>Six-Part Non-Partisan Statement Lens</h2>
                <p>
                  Separates verbatim quotes, official MoSPI/RBI/Budget baselines, steel-manned
                  proponents, steel-manned critics, transparent context lenses, and dated precedent
                  timelines.
                </p>
              </article>

              <article className="glass-card pillar-card pillar-verified">
                <p className="eyebrow eyebrow-verified">SOVEREIGN PRIVACY · MEMKERNEL</p>
                <h2>Zero Cloud Account. Zero Political Profiling.</h2>
                <p>
                  Powered locally by Ava Core (Global + Indic Track) and MemKernel{' '}
                  <code>U &gt; T &gt; A</code> trust isolation. Primary-source web verification is
                  strictly opt-in with PII redaction.
                </p>
              </article>
            </div>

            <section className="glass-card provenance-strip" aria-label="Primary source architecture">
              <div className="provenance-copy">
                <span className="trust-pill pill-institutional compact-pill">[T] PRIMARY SOURCE</span>
                <h2>Built on Innvt Framework · Unified Spatial Glassmorphism v3</h2>
                <p>
                  Native .NET 10 + Avalonia + compiled Rust <code>libava_mobile_ffi</code> +
                  SQLCipher AES-256 · India Pack v1 &amp; Pluggable Global Packs.
                </p>
              </div>
              <ul className="portal-badges" aria-label="India primary-source official domain allowlist">
                {OFFICIAL_INDIA_PORTALS.map((portal) => (
                  <li key={portal.domain} className={`portal-pill ${portal.tone}`}>
                    {portal.domain}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        <section id="preview" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="eyebrow eyebrow-accent">INTERACTIVE CIVIC WORKBENCH PREVIEW</p>
                <h2>Experience Mother-Tongue Civic Clarity (Including RTL Urdu)</h2>
              </div>
              <div className="privacy-chip" role="status">
                <span className="status-dot" aria-hidden="true" />
                <span>Primary-Source Web Research: OFF by Default</span>
              </div>
            </div>

            <CivicWorkbenchPreview />
          </div>
        </section>

        <section id="neutrality" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="eyebrow eyebrow-institutional">CONSTITUTIONAL INTEGRITY</p>
                <h2>Editorial Neutrality Charter &amp; MemKernel Trust Rings</h2>
              </div>
            </div>

            <div className="charter-grid">
              <article className="glass-card charter-card">
                <span className="trust-pill pill-accent compact-pill">[U] USER SOVEREIGNTY</span>
                <h3>Your Notes, Never Monitored</h3>
                <p>
                  Every saved note, highlight, and bookmark stays inside your local AES-256
                  SQLCipher vault with FTS5 search. Rashtreeya never asks which party you support
                  and builds zero political profile.
                </p>
              </article>

              <article className="glass-card charter-card">
                <span className="trust-pill pill-institutional compact-pill">
                  [T] VERIFIED PRIMARY RECORD
                </span>
                <h3>Immutable Official Citations</h3>
                <p>
                  Gazette texts, Parliamentary debates, RBI statistics, and MoSPI baselines reside
                  in Trust Ring <code>[T]</code>. Assistant commentary in <code>[A]</code> can never
                  overwrite or mutate a primary record.
                </p>
              </article>

              <article className="glass-card charter-card">
                <span className="trust-pill pill-verified compact-pill">
                  [A] MULTI-PERSPECTIVE SYNTHESIS
                </span>
                <h3>Zero Endorsements. Zero Rankings.</h3>
                <p>
                  Automated neutrality guards reject party endorsements, voting prescriptions, and
                  fabricated bias scores. Every issue presents steel-manned proponents, steel-manned
                  critics, and transparent context lenses side by side.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="packs" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="eyebrow eyebrow-verified">EXTENSIBLE ARCHITECTURE</p>
                <h2>India Union &amp; States Pack v1 + Pluggable Global Packs</h2>
              </div>
            </div>

            <div className="packs-grid">
              <article className="glass-card pack-card">
                <div className="pack-head">
                  <h3>India Union &amp; States Pack v1</h3>
                  <span className="trust-pill pill-verified compact-pill">BUNDLED · OFFLINE</span>
                </div>
                <p>
                  Supports all <strong>22 Eighth Schedule Indian languages + English</strong>{' '}
                  (including RTL Urdu &amp; Kashmiri), Lok Sabha / Rajya Sabha / State Assembly
                  procedures, Union Budget schedules, and official domain allowlists.
                </p>
                <p className="mono-meta">
                  Pack ID: in-union-states-v1 · 23 Locales · Zero Hardcoded Politics
                </p>
              </article>

              <article className="glass-card pack-card">
                <div className="pack-head">
                  <h3>Global Parliamentary Template Pack</h3>
                  <span className="trust-pill pill-institutional compact-pill">PLUGGABLE JSON</span>
                </div>
                <p>
                  Any democracy worldwide can plug in its own gazette schema, bicameral/unicameral
                  legislature labels, constitutional anchors, and official primary-source domains
                  without changing a single line of C# core code.
                </p>
                <p className="mono-meta">Pack ID: global-template-v1 · Open Schema</p>
              </article>
            </div>
          </div>
        </section>

        <section id="platforms" className="section">
          <div className="container">
            <div className="glass-card platforms-card">
              <div className="section-header compact-header">
                <div>
                  <p className="eyebrow eyebrow-accent">CROSS-PLATFORM NATIVE APPS</p>
                  <h2>One Native Codebase Across Desktop &amp; Mobile</h2>
                  <p className="muted-copy">
                    Package ID: <code>com.rashtreeya.app</code> · Ubuntu Snap:{' '}
                    <code>rashtreeya</code> · Signed release installers publish after final human
                    release approval (zero placeholder binaries are hosted here).
                  </p>
                </div>
              </div>

              <div className="platform-list" role="list">
                <div className="platform-item" role="listitem">
                  <strong>macOS (Apple Silicon)</strong>
                  <span>Native .NET 10 + Avalonia + Metal Ava Core</span>
                </div>
                <div className="platform-item" role="listitem">
                  <strong>Windows (x64 &amp; ARM64)</strong>
                  <span>Mica Glass + SQLCipher AES-256 Vault</span>
                </div>
                <div className="platform-item" role="listitem">
                  <strong>Linux (Snap / AppImage)</strong>
                  <span>
                    <code>rashtreeya</code> Snap + Offline Civic Packs
                  </span>
                </div>
                <div className="platform-item" role="listitem">
                  <strong>iOS &amp; Android</strong>
                  <span>
                    VisionOS Ornament Bar + <code>libava_mobile_ffi</code>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container footer-inner">
          <div>
            <strong>Rashtreeya</strong> (<code>com.rashtreeya.app</code>) — Local-First Civic &amp;
            Political Literacy.
          </div>
          <div className="footer-meta">
            Indian Tricolour Civic Glassmorphism · Powered by Innvt Framework, Ava Core &amp;
            MemKernel · Zero Tracking
          </div>
        </div>
      </footer>
    </>
  );
}
