import { ImageResponse } from 'next/og';
import { Logo } from '../_og/card';

// A raster logo for search engines (structured data) and home-screen icons; the favicon stays SVG.
export const dynamic = 'force-static';

export function GET() {
  // White square with room around the mark, so home screens (which fill transparency with black) show it cleanly.
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF' }}><Logo size={360} /></div>, { width: 512, height: 512 });
}
