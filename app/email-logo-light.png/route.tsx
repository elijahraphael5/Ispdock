import { ImageResponse } from 'next/og';
import { ICON_PATH, LOGO_VIEWBOX, WORD_PATH } from '@/lib/logo';
import { MARK_BLUE } from '../_og/card';

// The ISPDock logo for LIGHT backgrounds (emails, documents): blue icon, black name, transparent background.
// Its twin /email-logo.png (white name) is for dark backgrounds — every email ISPDock itself sends is dark.
// Shown 140 px wide, drawn at 4x.
export const dynamic = 'force-static';

const H = 140;

export function GET() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={Math.round((H * 287.5) / 79.62)} height={H} viewBox={LOGO_VIEWBOX}>
        <path fill={MARK_BLUE} d={ICON_PATH} />
        <path fill="#0B1020" d={WORD_PATH} />
      </svg>
    </div>,
    { width: 560, height: 156 },
  );
}
