// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

import { NextResponse } from 'next/server';
import packageJson from '@/package.json';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'rashtreeya-website',
    version: packageJson.version,
  });
}
