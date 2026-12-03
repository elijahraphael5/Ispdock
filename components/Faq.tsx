import { Head } from './Head';

const QA = [
  ["Does the customers' money go through ISPDock?", 'No. You connect your own Paystack, Monnify or OPay account, and payments go straight to you. ISPDock only bills you for the platform.'],
  ['Which routers does it work with?', 'MikroTik on RouterOS 6 or 7, for PPPoE, static IP, hotspot and MAC logins, plus router monitoring; one pasted line sets a router up. Other devices can be monitored by ping and ports. Fibre OLTs from Huawei and ZTE are supported in Enterprise.'],
  ['Can I keep my own domain?', 'Yes. Your staff and customers use addresses on your domain, such as admin.yourisp.com and my.yourisp.com. You add one record at your domain provider and we take care of the rest.'],
  ['Can I see it before I pay?', 'Yes. Book a demo and we show you Enterprise running, with every tool switched on, and answer every question about your network before you choose a plan.'],
  ['Do I still need Winbox?', 'Less on every plan. Starter handles logins, cut-off and hotspot; Growth adds speeds and connection checks; Business adds the router toolbox, settings history, static IPs and engineer logins; on Enterprise the map, fibre, ONUs and on-call are in the dashboard too, so the router is only opened the day it is set up.'],
  ['What happens when I grow past my plan?', "Nothing stops. Each customer over the limit costs ₦100 a month on Starter and Growth, ₦80 on Business and ₦60 on Enterprise, and your dashboard tells you when the next plan would be cheaper. Above 7,500 customers we make an Enterprise plan for your size."],
  ['Is there a contract?', 'No. Pay monthly, or a year ahead and get almost 2 months free. Installation is ₦500,000 (₦100,000 on Starter, which you set up with our guide and one call), paid once and not refunded, because it pays for the work of moving you in: routers connected, customers brought in, payments, emails and your domain set up, and your staff trained.'],
  ['Is my data backed up?', 'Yes. The database is backed up every day and a copy is kept off the server.'],
];

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap grid">
        <Head label="FAQ" title="Questions" />
        <div className="faq col-main reveal">
          {QA.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
