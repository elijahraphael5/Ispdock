import type { Metadata } from 'next';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMeta, PRICING_SHARE_IMAGE, software } from '@/lib/seo';
import { PLANS } from '@/lib/site';
import { Nav } from '@/components/Nav';
import { PricingPage } from '@/components/PricingPage';
import { RevealOnScroll } from '@/components/ScrollMotion';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = pageMeta(
  '/pricing',
  `ISPDock Pricing: ISP Billing Software Plans from ₦${PLANS[0].price.toLocaleString('en')}`,
  `Four plans from ₦${PLANS[0].price.toLocaleString('en')} a month. Each plan moves more of your router work into the dashboard; on Enterprise, nothing is left on the router. Almost 2 months free when you pay yearly.`,
  PRICING_SHARE_IMAGE,
);

export default function Pricing() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav base="/" current="/pricing" />
      <main id="main">
        <PricingPage />
        <FinalCta pricing={null} />
      </main>
      <Footer base="/" />
      <SmoothScroll />
      <RevealOnScroll />
      <JsonLd data={[software, breadcrumbs([['ISPDock', '/'], ['Pricing', '/pricing']])]} />
    </>
  );
}
