import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = { title: 'Page not found | ISPDock', robots: { index: false } };

// A broken or old link: keep the visitor on the site with the menu and the main pages.
export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav base="/" />
      <main id="main" className="legal">
        <div className="wrap grid">
          <header className="legal-head col-main">
            <p className="label">404</p>
            <h1>This page isn’t here.</h1>
            <p className="lede">The link may be old or mistyped. These are the main pages:</p>
            <div className="cta-row" style={{ marginTop: 28 }}>
              <a className="btn btn-primary" href="/">ISPDock home <span className="arr" aria-hidden="true">→</span></a>
              <a className="btn btn-ghost" href="/pricing">Pricing</a>
            </div>
          </header>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
