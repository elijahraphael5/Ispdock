import { ImageResponse } from 'next/og';
import { Logo } from '../_og/card';

// A raster logo for search engines (structured data) and home-screen icons; the favicon stays SVG.
export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(<Logo size={512} />, { width: 512, height: 512 });
}
