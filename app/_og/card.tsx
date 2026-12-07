import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ICON_PATH, LOGO_VIEWBOX, WORD_PATH } from '@/lib/logo';

// The share card (WhatsApp, LinkedIn, X, Slack previews), drawn at build time. Same look as the site:
// white page, the blue mark, one big statement, a blue strip along the bottom.
export const SIZE = { width: 1200, height: 630 };

const TEXT = '#0B1020';
const MUTED = '#5B6272';

export async function fonts() {
  const dir = join(process.cwd(), 'app/_og');
  const [regular, semibold] = await Promise.all([readFile(join(dir, 'inter-400.woff')), readFile(join(dir, 'inter-600.woff'))]);
  return [
    { name: 'Inter', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: semibold, weight: 600 as const, style: 'normal' as const },
  ];
}

/** The ISPDock mark in the site's light-mode accent (the cards and logo.png are always on white). */
export const MARK_BLUE = '#2B50EC';
/** The ISPDock icon (square, centred) for logo.png and home-screen icons. */
export function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="-2 -3.5 86.62 86.62">
      <path fill={MARK_BLUE} d={ICON_PATH} />
    </svg>
  );
}

/** The full logo (icon + name) on white: the share cards and the emails' logo. `height` = its height. */
export function FullLogo({ height }: { height: number }) {
  return (
    <svg width={Math.round((height * 287.5) / 79.62)} height={height} viewBox={LOGO_VIEWBOX}>
      <path fill={MARK_BLUE} d={ICON_PATH} />
      <path fill={TEXT} d={WORD_PATH} />
    </svg>
  );
}

export function Card({ eyebrow, title, line, chips }: { eyebrow: string; title: string; line: string; chips: string[] }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#FFFFFF', fontFamily: 'Inter', color: TEXT, position: 'relative' }}>
      {/* the site's faint grid, fading out to the right */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', backgroundImage: 'linear-gradient(#EEF0F4 1px, transparent 1px), linear-gradient(90deg, #EEF0F4 1px, transparent 1px)', backgroundSize: '64px 64px', opacity: 0.9 }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0) 30%, #FFFFFF 85%)' }} />

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '64px 72px 0', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <FullLogo height={52} />
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, color: MUTED, letterSpacing: 2, textTransform: 'uppercase' }}>
            <div style={{ width: 10, height: 10, background: MARK_BLUE }} />{eyebrow}
          </div>
        </div>

        {/* title lines are set by hand (\n) so no word is left alone on a line */}
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 64, fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: -3.2 }}>
          {title.split('\n').map((l) => <div key={l} style={{ display: 'flex' }}>{l}</div>)}
        </div>
        <div style={{ display: 'flex', marginTop: 26, fontSize: 30, color: MUTED, lineHeight: 1.35, maxWidth: 940 }}>{line}</div>

        <div style={{ display: 'flex', gap: 12, marginTop: 'auto', marginBottom: 44 }}>
          {chips.map((c) => <div key={c} style={{ display: 'flex', flexShrink: 0, padding: '10px 18px', border: '1.5px solid #DCDFE6', background: '#FFFFFF', fontSize: 22, color: TEXT }}>{c}</div>)}
        </div>
      </div>

      {/* the mark's blue as the card's bottom edge */}
      <div style={{ display: 'flex', height: 14 }}>
        <div style={{ flex: 1, background: MARK_BLUE }} />
      </div>
    </div>
  );
}
