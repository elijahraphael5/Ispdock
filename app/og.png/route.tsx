import { ImageResponse } from 'next/og';
import { PLANS } from '@/lib/site';
import { Card, fonts, SIZE } from '../_og/card';

// The share card, a plain PNG with an extension so every host serves it as an image.
export const dynamic = 'force-static';

export async function GET() {
  return new ImageResponse(
    <Card
      eyebrow="For ISPs in Nigeria"
      title={"Run your whole ISP\nfrom one dock."}
      line="Billing, payments, customers, support and your MikroTik network in one platform."
      chips={['Auto cut-off & reconnect', 'PPPoE · Hotspot · RADIUS', `From ₦${PLANS[0].price.toLocaleString('en')}/month`]}
    />,
    { ...SIZE, fonts: await fonts() },
  );
}
