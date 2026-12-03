import { ImageResponse } from 'next/og';
import { PLANS } from '@/lib/site';
import { Card, fonts, SIZE } from '../_og/card';

// The share card, a plain PNG with an extension so every host serves it as an image.
export const dynamic = 'force-static';

export async function GET() {
  return new ImageResponse(
    <Card
      eyebrow="Pricing"
      title={"Pay for the work\nyou hand over."}
      line="Monthly, no contract. Almost 2 months free when you pay yearly."
      chips={PLANS.map((p) => `${p.name} ₦${p.price.toLocaleString('en')}`)}
    />,
    { ...SIZE, fonts: await fonts() },
  );
}
