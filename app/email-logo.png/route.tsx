import { ImageResponse } from 'next/og';
import { FullLogo } from '../_og/card';

// The ISPDock logo as a PNG for the platform's emails (email apps don't show SVG). Shown 140 px wide, drawn at 4x.
export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF' }}><FullLogo height={140} /></div>, { width: 560, height: 156 });
}
