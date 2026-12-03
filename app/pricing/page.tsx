import type { Metadata } from 'next';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { PricingPage } from '@/components/PricingPage';
import { RevealOnScroll } from '@/components/ScrollMotion';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'Pricing — ISPDock',
  description: 'Four plans from ₦25,000 a month. Each plan moves more of your router work into the dashboard; on Enterprise, nothing is left on the router. Almost 2 months free when you pay yearly.',
};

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
    </>
  );
}
