# Rashtreeya Website (`dev.rashtreeya.in` / `rashtreeya.in`)

Official Next.js `16.5.3` App Router website for **Rashtreeya** (*राष्ट्रीय* / *രാഷ്ട്രീയം* — `com.rashtreeya.app`), built in WCAG AA/AAA **Indian Tricolour Civic Glassmorphism** matching Figma `W01` (`K3eKFABfSvpKiOOY2hy8pc` / `11:8`).

## Highlights
- **Next.js `16.5.3` App Router (`output: 'standalone'`)** with strict TypeScript, zero external CDN dependencies, zero tracking, and CSP/security headers.
- **Interactive Non-Partisan Workbench Preview:** 6-Part Statement Lens & 6-Sector Bill Impact Matrix across English, हिन्दी, മലയാളം, and اردو (live `dir="rtl"`), plus Dark/Light Tricolour theme switching.
- **Container & TLS Parity:** Multi-stage `node:22-alpine` non-root (`nextjs:nodejs`, UID/GID `1001`) `Dockerfile` with `GET /api/health` for Traefik v3 CNSA 2.0 TLS 1.3 deployment on `dev.rashtreeya.in`.
- **Open-Source & Security Governance:** Apache-2.0 (`LICENSE`), NSA CNSA 2.0 (`SECURITY.md`), `.github/CODEOWNERS` (`@jirankurian`), and zero-leak `.gitignore`.

## Local Development & Verification

```bash
npm install
npm run type-check
npm run lint
npm test
npm run build
```

## Docker Build

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://dev.rashtreeya.in -t rashtreeya-website .
docker run --rm -p 3000:3000 rashtreeya-website
```
