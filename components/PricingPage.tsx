'use client';

import { Fragment, useState } from 'react';
import { FEATURE_GROUPS, INSTALL, OWN_SERVER, PLANS, STARTER_INSTALL, ROUTER_JOBS, TOP, YEAR_OFF, has, naira, routerShare, type Plan, type PlanKey } from '@/lib/site';
import { Compare } from './Compare';
import { ContactLink } from './ContactLink';
import { JOBS, Meter, Pricing, perMonth } from './Pricing';

const count = (n: number | null) => (n == null ? 'Unlimited' : n.toLocaleString('en-NG'));
const num = (n: number) => n.toLocaleString('en-NG');

// Each plan explained in full: who it is for, a normal day on it, and the signs it is time for the next one.
const DETAIL: Record<PlanKey, { who: string; day: string; next: string[] }> = {
  starter: {
    who: 'A new ISP, a hotspot business or one estate network: up to about 200 customers, with one or two people doing everything.',
    day: 'Customers pay online and are cut off and reconnected by themselves; invoices, receipts and reminders go out without you. You still open the router to change a speed, to check why one customer is slow, to give someone a static IP or to open a port.',
    next: ['You message customers one by one from your phone', 'Income and stock live in a spreadsheet', 'Changing a plan means changing the speed on the router too', '“My internet is slow” means a trip into Winbox'],
  },
  growth: {
    who: 'An ISP with a few areas: 200 to 1,000 customers and a small office team.',
    day: 'The office runs in the dashboard: broadcasts, accounts, stock, the cash desk and monthly reports. Plans set the speed on the router, and diagnostics say in plain words why one customer is offline. Engineers still open the router to ping, watch traffic, set static IPs and forward ports.',
    next: ['Engineers share one router password', 'Nobody knows who changed a router setting, or when', 'Static IPs and port forwards are set by hand and missed on the bill', 'Technicians get their jobs by WhatsApp'],
  },
  business: {
    who: 'An established ISP: 1,000 to 3,000 customers, engineers on the network and technicians in the field.',
    day: 'Most faults are found and fixed from the dashboard: ping, traceroute and live traffic, the history of every router setting, static IPs and port forwards, and logins for engineers that remove themselves. What is left on the router: your fibre, OLTs and ONUs, and working out who an outage hits.',
    next: ['A fibre cut means phoning around to learn who is affected', 'ONUs are registered by hand at the OLT', 'You suspect people are online without paying but cannot prove it', 'Problems are found when customers call'],
  },
  enterprise: {
    who: 'An ISP with 3,000 to 7,500 customers, fibre in the ground and a team on call. Above 7,500 we price a plan for your size.',
    day: 'Every daily router job is a button in the dashboard. Each morning Revenue leaks lists the people online without paying, the automations run 11 checks and write the owner a brief, the map shows who a cut affects, ONUs are set up from the dashboard and on-call wakes the right engineer. A router is opened once: the day it is set up.',
    next: [],
  },
};

// What the one-off installation pays for, in order
const INSTALL_STEPS: Array<[string, string]> = [
  ['Your routers connected', 'We connect each MikroTik (RouterOS 6 or 7) and check logins, speeds and cut-off work on it.'],
  ['Your customers brought in', 'From your spreadsheet, your old system or straight from the router, with their plans, balances and logins.'],
  ['Payments switched on', 'Your own Paystack, Monnify, OPay or Flutterwave account, so money goes straight to you.'],
  ['Your domain and emails', 'admin. and my. on your own domain, with invoices and receipts sent in your name.'],
  ['Your team trained', 'Office, engineers and technicians, each on the part they use, before any customer sees it.'],
  ['Go-live with us beside you', 'Customers get their portal logins in one go, and we watch the first billing run with you.'],
];

const FAQ: Array<[string, string]> = [
  ['What counts as a customer?', 'Each customer account in your dashboard, active or suspended. Accounts you delete stop counting from the next month.'],
  ['What happens when I pass my plan’s limit?', 'Nothing stops. Each customer over the limit is added to the month’s bill at your plan’s rate, and the dashboard tells you when the next plan would cost less.'],
  ['Can I change plan?', 'Yes. Tell us and we switch it. Moving up gives you the new tools straight away.'],
  ['How does paying yearly work?', 'You pay twelve months at once and get almost 2 months free (15% off). The plan’s limits and extra-customer rate stay the same.'],
  ['Is VAT included?', 'No. Every price on this page is before 7.5% VAT, which is added to the invoice.'],
  ['Why is there an installation fee?', 'It pays for real work: connecting your routers, bringing your customers in, setting up payments, your domain and emails, and training your team. It is paid once and is not refunded. On Starter you set up with our guide (one line on the MikroTik, customers imported from the router) and one call with us, so it is ₦100,000.'],
  ['Is there a contract?', 'No. Pay monthly and stop when you want, or pay a year ahead and get almost 2 months free.'],
  ['Does my customers’ money pass through you?', 'No. Payments go to your own payment account. We only bill you for the platform.'],
];

const NAV: Array<[string, string]> = [['plans', 'Plans'], ['plan-by-plan', 'Plan by plan'], ['router-jobs', 'Router jobs'], ['compare', 'Compare'], ['others', 'Other platforms'], ['installation', 'Installation'], ['custom', 'Custom'], ['questions', 'Questions']];

/** Price lines in one plan's breakdown: a label, a bold figure and a short line under it. */
function Rows({ p, yearly }: { p: Plan; yearly: boolean }) {
  const rows: Array<[string, string, string]> = [
    ['Monthly', (p.key === 'enterprise' ? 'from ' : '') + naira(perMonth(p, yearly)), yearly ? `paid yearly: ${naira(p.price * 12 * (1 - YEAR_OFF))} a year, almost 2 months free` : `for up to ${num(p.limit)} customers`],
    ['Each extra customer', '+ ' + naira(p.extra), `a month, for each customer over ${num(p.limit)}`],
    ['Installation', naira(p.install), p.install < INSTALL ? 'once: you set up with our guide and one call' : 'once, when you join; we move you in'],
    ...(p.key === 'enterprise' ? [['Your own server', '+ ' + naira(OWN_SERVER), 'a month, if you want one'] as [string, string, string]] : []),
    ['Staff logins', count(p.staff), p.staff ? 'people who sign in to your dashboard' : 'as many as you need'],
    ['Routers', count(p.routers), p.routers ? 'MikroTik routers connected' : 'as many as you need'],
  ];
  return (
    <dl className="pp-rows">
      {rows.map(([k, v, u]) => <div key={k}><dt>{k}</dt><dd><b>{v}</b><small>{u}</small></dd></div>)}
    </dl>
  );
}

export function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const starterGroups = FEATURE_GROUPS.map((g) => ({ title: g.title, items: g.items.filter((f) => f.from === 'starter') })).filter((g) => g.items.length);

  return (
    <div id="pricing">
      <header className="pp-hero">
        <div className="wrap grid">
          <p className="label rail">Pricing</p>
          <div className="col-main">
            <h1>Pay for the work you hand over.</h1>
            <p className="lede">Every plan bills your customers, takes their payments and cuts off and reconnects them by itself. Each plan up moves more of your team’s work off the router and into the dashboard, until on Enterprise nothing is left on the router at all.</p>
            <p className="pp-terms"><span>Monthly, per company</span><span>Before 7.5% VAT</span><span>No contract</span><span>Almost 2 months free yearly</span><span>Installation once: {naira(STARTER_INSTALL)} on Starter, {naira(INSTALL)} on the others</span></p>
          </div>
        </div>
      </header>

      <nav className="pp-nav" aria-label="On this page">
        <div className="wrap">
          <ul>{NAV.map(([id, t]) => <li key={id}><a href={'#' + id}>{t}</a></li>)}</ul>
          <ContactLink className="btn btn-primary btn-sm">Book a demo</ContactLink>
        </div>
      </nav>

      <Pricing yearly={yearly} setYearly={setYearly} />

      <section className="section pp-sec" id="included">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">On every plan</p>
            <h2 className="col-main">What even Starter does for you.</h2>
            <p className="lede col-text">The basics of running an ISP are never held back. Every plan, from {naira(PLANS[0].price)} a month, includes all of this.</p>
          </header>
          <div className="pp-pillars col-main reveal">
            {starterGroups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul>{g.items.map((f) => <li key={f.name}><b>{f.name}</b>{f.note ? <span>{f.note}</span> : null}<em>Included</em></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint pp-sec" id="plan-by-plan">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">Plan by plan</p>
            <h2 className="col-main">What each plan takes off your hands.</h2>
            <p className="lede col-text">Who each plan is for, what a normal day looks like on it, which router jobs it moves into the dashboard, and the signs it is time for the next one.</p>
          </header>
          {PLANS.map((p, i) => {
            const d = DETAIL[p.key];
            const ent = p.key === 'enterprise';
            const done = ROUTER_JOBS.filter((f) => has(p.key, f));
            const left = ROUTER_JOBS.filter((f) => !has(p.key, f));
            const next = PLANS[i + 1];
            const included = FEATURE_GROUPS.map((g) => ({ title: g.title, items: g.items.filter((f) => has(p.key, f)) })).filter((g) => g.items.length);
            const newHere = FEATURE_GROUPS.flatMap((g) => g.items).filter((f) => f.from === p.key);
            return (
              <article key={p.key} id={'plan-' + p.key} className={'pp-plan reveal' + (ent ? ' pp-plan-top' : '')}>
                <div className="pp-plan-side">
                  <p className="label">{String(i + 1).padStart(2, '0')} · {ent ? 'The full platform' : `${done.length} of ${JOBS} router jobs`}</p>
                  <h3>{p.name}</h3>
                  <p className="pp-promise">{p.promise}</p>
                  <p className="pp-who">{d.who}</p>
                  <Rows p={p} yearly={yearly} />
                  <ContactLink className={'btn btn-block ' + (ent ? 'btn-primary' : 'btn-ghost')}>Choose {p.name}</ContactLink>
                </div>
                <div className="pp-plan-main">
                  <h4>A normal day on {p.name}</h4>
                  <p className="pp-day">{d.day}</p>

                  <h4>Router work</h4>
                  <div className="pp-split">
                    <div>
                      <p className="pp-split-h"><span>In the dashboard</span><b>{done.length}</b></p>
                      <ul className="ticks">{done.map((f) => <li key={f.name}>{f.name}</li>)}</ul>
                    </div>
                    <div className={left.length ? 'is-left' : 'is-none'}>
                      <p className="pp-split-h"><span>Still done on the router</span><b>{left.length}</b></p>
                      {left.length ? <ul className="pp-cross">{left.map((f) => <li key={f.name}>{f.name}</li>)}</ul> : <p className="pp-none">Nothing. Your engineers work from the dashboard.</p>}
                    </div>
                  </div>
                  <Meter plan={p.key} />

                  <h4>{i === 0 ? 'Everything included' : `New on ${p.name}`}</h4>
                  <ul className="pp-new">{(i === 0 ? newHere.slice(0, 8) : newHere).map((f) => <li key={f.name}><b>{f.name}</b>{f.note ? <span>{f.note}</span> : null}</li>)}</ul>
                  {i > 0 ? <p className="pp-plus">Plus everything in {PLANS[i - 1].name}: {included.reduce((n, g) => n + g.items.length, 0) - newHere.length} tools.</p> : null}

                  {next ? (
                    <div className="pp-next">
                      <h4>Time for {next.name} when</h4>
                      <ul>{d.next.map((t) => <li key={t}>{t}</li>)}</ul>
                      <a href={'#plan-' + next.key}>See what {next.name} adds →</a>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section pp-sec" id="router-jobs">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">Router jobs</p>
            <h2 className="col-main">The {JOBS} router jobs, and who still does them by hand.</h2>
            <p className="lede col-text">The day-to-day work an ISP’s team does on MikroTik routers and OLTs. Each one becomes a button in the dashboard from the plan shown, with a record of who pressed it.</p>
          </header>
          <div className="table-wrap col-main reveal">
            <table className="matrix pp-jobs">
              <caption className="sr-only">Router jobs, how they are done by hand, and the plan that moves them into the dashboard</caption>
              <thead><tr><th scope="col">Job</th><th scope="col">Without it, your team</th>{PLANS.map((p) => <th scope="col" key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>{p.name}</th>)}</tr></thead>
              <tbody>
                {ROUTER_JOBS.map((f) => (
                  <tr key={f.name}>
                    <th scope="row">{f.name}</th>
                    <td className="pp-manual">{f.manual}</td>
                    {PLANS.map((p) => <td key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>{has(p.key, f) ? <span className="yes" role="img" aria-label="In the dashboard" /> : <span className="no" role="img" aria-label="By hand" />}</td>)}
                  </tr>
                ))}
                <tr className="pp-total"><th scope="row">Done from the dashboard</th><td />{PLANS.map((p) => <td key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>{routerShare(p.key)} of {JOBS}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-tint pp-sec" id="compare">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">Compare</p>
            <h2 className="col-main">Every feature, every plan.</h2>
          </header>
          <div className="table-wrap col-main reveal" id="plans-compared">
            <table className="matrix">
              <caption className="sr-only">What comes with each plan</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  {PLANS.map((p) => <th scope="col" key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>{p.name}<small>{p.key === 'enterprise' ? 'from ' : ''}{naira(perMonth(p, yearly))}/mo</small></th>)}
                </tr>
              </thead>
              <tbody>
                <tr className="grp"><th scope="colgroup" colSpan={5}>Size and price</th></tr>
                {([['Customers included', (p: Plan) => num(p.limit)], ['Each extra customer', (p: Plan) => naira(p.extra)], ['Staff logins', (p: Plan) => count(p.staff)], ['Routers', (p: Plan) => count(p.routers)], ['Per customer at the limit', (p: Plan) => naira(p.price / p.limit)], ['Router jobs from the dashboard', (p: Plan) => `${routerShare(p.key)} of ${JOBS}`], ['Installation, once', (p: Plan) => naira(p.install)]] as const).map(([name, val]) => (
                  <tr key={name}><th scope="row">{name}</th>{PLANS.map((p) => <td key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>{val(p)}</td>)}</tr>
                ))}
                {FEATURE_GROUPS.map((g) => (
                  <Fragment key={g.title}>
                    <tr className="grp"><th scope="colgroup" colSpan={5}>{g.title}</th></tr>
                    {g.items.map((f) => (
                      <tr key={f.name}>
                        <th scope="row">{f.name}{f.note ? <small>{f.note}</small> : null}</th>
                        {PLANS.map((p) => (
                          <td key={p.key} className={p.key === 'enterprise' ? 'col-top' : undefined}>
                            {has(p.key, f) ? <span className="yes" role="img" aria-label="Included" /> : <span className="no" role="img" aria-label="Not included" />}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Compare id="others" label="Other platforms" />

      <section className="section section-tint pp-sec" id="installation">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">Installation</p>
            <h2 className="col-main">{naira(INSTALL)}, once. {naira(STARTER_INSTALL)} on Starter.</h2>
            <p className="lede col-text">You don’t set ISPDock up on your own. We move you in, usually within a week, and your customers notice one thing: a better portal.</p>
          </header>
          <ol className="pp-steps col-main reveal">
            {INSTALL_STEPS.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{d}</p></li>)}
          </ol>
          <div className="pp-examples col-main reveal">
            <h3>How a bill is worked out</h3>
            <dl className="pp-rows">
              <div><dt>Growth, 1,200 customers</dt><dd><b>{naira(PLANS[1].price + 200 * PLANS[1].extra)}</b><small>{naira(PLANS[1].price)} + 200 extra customers × {naira(PLANS[1].extra)}</small></dd></div>
              <div><dt>Business, paid yearly</dt><dd><b>{naira(PLANS[2].price * 12 * (1 - YEAR_OFF))}</b><small>a year instead of {naira(PLANS[2].price * 12)}: almost 2 months free</small></dd></div>
              <div><dt>Enterprise, 7,000 customers</dt><dd><b>{naira(TOP.price)}</b><small>within the limit: about {naira(TOP.price / 7000)} per customer</small></dd></div>
              <div><dt>VAT</dt><dd><b>+ 7.5%</b><small>added to every invoice</small></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section-tint pp-sec pp-custom-sec" id="custom">
        <div className="wrap grid">
          <div className="pp-custom col-main reveal">
            <p className="label">More than {num(TOP.limit)} customers</p>
            <h2>An Enterprise plan made for your size.</h2>
            <p>Everything in Enterprise, on a server of your own, at a per-customer price set for your network.</p>
            <ul className="pp-chips"><li>Your own server</li><li>Per-customer price for your size</li><li>Second copies in another place</li><li>Moving several companies in</li></ul>
            <ContactLink className="btn btn-primary">Talk to us <span className="arr" aria-hidden="true">→</span></ContactLink>
          </div>
        </div>
      </section>

      <section className="section pp-sec" id="questions">
        <div className="wrap grid">
          <header className="head reveal">
            <p className="label rail">Questions</p>
            <h2 className="col-main">About paying for ISPDock.</h2>
          </header>
          <div className="faq col-main reveal">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
    </div>
  );
}
