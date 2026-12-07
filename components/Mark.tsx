import { ICON_PATH, ICON_VIEWBOX, LOGO_VIEWBOX, WORD_PATH } from '@/lib/logo';

/** The ISPDock icon alone: it takes the site's accent colour (.mark in globals.css), so it follows light and dark mode. */
export function Mark() {
  return (
    <svg className="mark" viewBox={ICON_VIEWBOX} aria-hidden="true">
      <path fill="currentColor" d={ICON_PATH} />
    </svg>
  );
}

/** The full logo: the icon in the accent colour, the name in the text colour (.logo-full in globals.css). */
export function Logo() {
  return (
    <svg className="logo-full" viewBox={LOGO_VIEWBOX} aria-hidden="true">
      <path className="logo-full-icon" d={ICON_PATH} />
      <path fill="currentColor" d={WORD_PATH} />
    </svg>
  );
}
