// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

export function RashtreeyaLogoSlot() {
  return (
    <span className="rashtreeya-logo-slot" aria-hidden="true">
      <svg viewBox="0 0 1024 1024" width="32" height="32" focusable="false">
        <rect x="48" y="48" width="928" height="928" rx="224" className="logo-bg" strokeWidth="22" />
        <path d="M 272 132 H 432" className="logo-saffron" strokeWidth="20" strokeLinecap="round" />
        <path d="M 456 132 H 568" className="logo-white" strokeWidth="20" strokeLinecap="round" />
        <path d="M 592 132 H 752" className="logo-green" strokeWidth="20" strokeLinecap="round" />
        <circle cx="512" cy="520" r="264" fill="none" className="logo-ring-outer" strokeWidth="30" />
        <circle cx="512" cy="520" r="176" fill="none" className="logo-ring-navy" strokeWidth="24" />
        <g className="logo-spokes" strokeWidth="18" strokeLinecap="round">
          <line x1="512" y1="344" x2="512" y2="416" />
          <line x1="512" y1="624" x2="512" y2="696" />
          <line x1="336" y1="520" x2="408" y2="520" />
          <line x1="616" y1="520" x2="688" y2="520" />
          <line x1="388" y1="396" x2="438" y2="446" />
          <line x1="586" y1="594" x2="636" y2="644" />
          <line x1="636" y1="396" x2="586" y2="446" />
          <line x1="438" y1="594" x2="388" y2="644" />
        </g>
        <circle cx="512" cy="520" r="64" className="logo-core" />
        <circle cx="512" cy="520" r="24" className="logo-pupil" />
      </svg>
    </span>
  );
}
