import { Compare } from '@/components/Compare';
import { Facts } from '@/components/Facts';
import type { Metadata } from 'next';
import { Faq, QA } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { faqPage, pageMeta, software } from '@/lib/seo';
import { PLANS } from '@/lib/site';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Manifesto } from '@/components/Manifesto';
import { MoveOver } from '@/components/MoveOver';
import { Nav } from '@/components/Nav';
import { Network } from '@/components/Network';
import { PricingTeaser } from '@/components/PricingTeaser';
import { Product } from '@/components/Product';
import { GlassFx } from '@/components/GlassFx';
import { ScrollMotion } from '@/components/ScrollMotion';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Spotlights } from '@/components/Spotlights';

export const metadata: Metadata = pageMeta(
  '/',
  'ISP Billing & Management Software in Nigeria | ISPDock',
  `Billing, payments, customers, support and your MikroTik network in one platform built for Nigerian internet service providers. From ₦${PLANS[0].price.toLocaleString('en')} a month.`,
);

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        {/* one blended glow rising from below the facts up into the hero */}
        <div className="flow">
          
          <Hero />
          <Facts />
        </div>
        <Manifesto />
        <Product />
        <Spotlights />
        <Network />
        <PricingTeaser />
        <Compare />
        <MoveOver />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <SmoothScroll />
      <ScrollMotion />
      <GlassFx />
      <JsonLd data={[software, faqPage(QA)]} />
    </>
  );
}
