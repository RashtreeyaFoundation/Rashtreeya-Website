// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
const nextConfig = fs.readFileSync(path.join(rootDir, "next.config.ts"), "utf8");
const dockerfile = fs.readFileSync(path.join(rootDir, "Dockerfile"), "utf8");
const layoutTsx = fs.readFileSync(path.join(rootDir, "app", "layout.tsx"), "utf8");
const pageTsx = fs.readFileSync(path.join(rootDir, "app", "page.tsx"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "app", "globals.css"), "utf8");
const healthRoute = fs.readFileSync(path.join(rootDir, "app", "api", "health", "route.ts"), "utf8");
const previewTsx = fs.readFileSync(path.join(rootDir, "components", "CivicWorkbenchPreview.tsx"), "utf8");
const logoTsx = fs.readFileSync(path.join(rootDir, "components", "RashtreeyaLogoSlot.tsx"), "utf8");
const themeTsx = fs.readFileSync(path.join(rootDir, "components", "ThemeToggle.tsx"), "utf8");
const previewData = fs.readFileSync(path.join(rootDir, "lib", "preview-data.ts"), "utf8");
const svg = fs.readFileSync(path.join(rootDir, "public", "rashtreeya-logo.svg"), "utf8");
const codeowners = fs.readFileSync(path.join(rootDir, ".github", "CODEOWNERS"), "utf8");
const licenseText = fs.readFileSync(path.join(rootDir, "LICENSE"), "utf8");
const securityMd = fs.readFileSync(path.join(rootDir, "SECURITY.md"), "utf8");

test("Next.js 16.5.3 standalone config, non-root Dockerfile, health route & OSS governance match Innvt standard", () => {
  assert.equal(pkg.dependencies.next, "16.5.3");
  assert.equal(pkg.devDependencies["eslint-config-next"], "16.5.3");
  assert.equal(pkg.license, "Apache-2.0");

  assert.match(nextConfig, /output:\s*'standalone'/);
  assert.match(nextConfig, /poweredByHeader:\s*false/);
  assert.match(nextConfig, /Content-Security-Policy/);
  assert.match(nextConfig, /X-Content-Type-Options/);

  assert.match(dockerfile, /FROM node:22-alpine AS base/);
  assert.match(dockerfile, /adduser --system --uid 1001 nextjs/);
  assert.match(dockerfile, /USER nextjs/);
  assert.match(dockerfile, /\/api\/health/);
  assert.match(dockerfile, /CMD \["node", "server\.js"\]/);
  assert.match(dockerfile, /dev\.rashtreeya\.in/);

  assert.match(healthRoute, /service:\s*'rashtreeya-website'/);
  assert.match(healthRoute, /ok:\s*true/);

  assert.match(codeowners, /\*\s+@jirankurian/);
  assert.match(licenseText, /Apache License/);
  assert.match(securityMd, /NSA CNSA 2\.0/);
  assert.match(securityMd, /ML-KEM-1024/);
  assert.match(securityMd, /ML-DSA-87/);
});

test("W01 Website locks Indian Tricolour Civic Glassmorphism WCAG AA/AAA tokens", () => {
  // Dark Mode (Constitutional Obsidian)
  assert.match(css, /--canvas:\s*#080B14/i);
  assert.match(css, /--accent:\s*#FF9933/i);
  assert.match(css, /--on-accent:\s*#140B02/i);
  assert.match(css, /--institutional:\s*#4F74D6/i);
  assert.match(css, /--institutional-text:\s*#7B9CF0/i);
  assert.match(css, /--verified:\s*#22A855/i);

  // Light Mode (Pure Alabaster Glass)
  assert.match(css, /--canvas:\s*#F8FAFC/i);
  assert.match(css, /--accent:\s*#C85A00/i);
  assert.match(css, /--accent-text:\s*#A84900/i);
  assert.match(css, /--on-accent:\s*#FFFFFF/i);
  assert.match(css, /--institutional:\s*#132B75/i);
  assert.match(css, /--verified:\s*#138808/i);

  // Accessibility & Spatial Glassmorphism v3 requirements
  assert.match(css, /backdrop-filter:\s*blur\(24px\)/);
  assert.match(css, /prefers-reduced-transparency:\s*reduce/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("W01 Website has semantic landmarks, Rashtreeya Logo Slot SVG, official India portals, and zero fake downloads", () => {
  assert.match(pageTsx, /<header\b/);
  assert.match(pageTsx, /<main\b/);
  assert.match(pageTsx, /<footer\b/);
  assert.match(logoTsx, /className="rashtreeya-logo-slot"/);
  assert.match(layoutTsx, /\/rashtreeya-logo\.svg/);
  assert.match(pageTsx, /Read the record\. See every side\./);
  assert.match(pageTsx, /Decide for yourself\./);
  assert.match(pageTsx, /com\.rashtreeya\.app/);
  assert.match(pageTsx, /Primary-Source Web Research: OFF by Default/);

  // Official primary-source domain allowlist pills
  for (const domain of ["egazette.gov.in", "sansad.in", "prsindia.org", "rbi.org.in", "mospi.gov.in"]) {
    assert.match(pageTsx, new RegExp(domain.replace(/\./g, "\\.")));
  }

  // Swappable vector Logo Slot SVG (zero raster embeds)
  assert.match(svg, /viewBox="0 0 1024 1024"/);
  assert.doesNotMatch(svg, /<image\b/i);

  // Zero fake download binaries or external CDN scripts/stylesheets
  assert.doesNotMatch(pageTsx, /href="[^"]*\.(dmg|pkg|exe|msi|msix|apk|ipa|snap|AppImage)"/i);
  assert.doesNotMatch(layoutTsx, /https?:\/\/fonts\.googleapis\.com|https?:\/\/cdn\./i);
  assert.doesNotMatch(pageTsx, /<script[^>]+src="https?:\/\//i);
});

test("W01 Website supports interactive Statement Lens, Bill Impact Matrix, and EN/HI/ML/UR(RTL) previews", () => {
  for (const mode of ["statement", "bill"]) {
    assert.match(previewTsx, new RegExp(`id:\\s*'${mode}'`));
    assert.match(previewData, new RegExp(`\\b${mode}:`));
  }
  for (const lang of ["en", "hi", "ml", "ur"]) {
    assert.match(previewTsx, new RegExp(`id:\\s*'${lang}'`));
    assert.match(previewData, new RegExp(`\\b${lang}:`));
  }
  // Confirm Urdu preview switches live to right-to-left direction
  assert.match(previewData, /dir:\s*'rtl'/);
  assert.match(previewTsx, /dir=\{entry\.dir\}/);
});

test("Zero retired legacy or partisan bias identifiers anywhere in Rashtreeya Website", () => {
  const bannedA = String.fromCharCode(106, 111, 118, 105, 116, 104);
  const bannedB = String.fromCharCode(118, 105, 118, 97, 114);
  const bannedC = String.fromCharCode(110, 101, 120, 117, 115);

  for (const [name, content] of [
    ["next.config.ts", nextConfig],
    ["Dockerfile", dockerfile],
    ["app/layout.tsx", layoutTsx],
    ["app/page.tsx", pageTsx],
    ["app/globals.css", css],
    ["app/api/health/route.ts", healthRoute],
    ["components/CivicWorkbenchPreview.tsx", previewTsx],
    ["components/RashtreeyaLogoSlot.tsx", logoTsx],
    ["components/ThemeToggle.tsx", themeTsx],
    ["lib/preview-data.ts", previewData],
    ["public/rashtreeya-logo.svg", svg],
  ]) {
    const lower = content.toLowerCase();
    assert.equal(lower.includes(bannedA), false, `${name} must not contain retired legacy identifier`);
    assert.equal(lower.includes(bannedB), false, `${name} must not contain superseded draft identifier`);
    assert.equal(lower.includes(bannedC), false, `${name} must not contain retired runtime identifier`);
  }
});
