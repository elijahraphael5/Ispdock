import { FEATURE_GROUPS, INSTALL, KEY, STARTER_INSTALL, PLANS, ROUTER_JOBS, naira, routerShare } from '@/lib/site';
import { Head } from './Head';
import { Meter } from './Pricing';

const JOBS = ROUTER_JOBS.length;

// Home page: the four plans at a glance and what every plan includes; the full story is on /pricing
export function PricingTeaser() {
  const basics = FEATURE_GROUPS.flatMap((g) => g.items).filter((f) => f.from === 'starter');
  return (
    <section className="section" id="pricing">
      <div className="wrap grid">
        <Head label="Pricing" title="Every plan runs your ISP." muted="Enterprise runs your network too." lede={`Monthly, before 7.5% VAT, no contract, almost 2 months free when you pay yearly. Installation once: ${naira(STARTER_INSTALL)} on Starter, ${naira(INSTALL)} on the others. Each plan moves more of your router work into the dashboard.`} />
        <ul className="teaser reveal">
          {PLANS.map((p) => (
            <li key={p.key} className={p.key === 'enterprise' ? 'is-top' : undefined}>
              <a href={'/pricing#plan-' + p.key}>
                {p.key === 'enterprise' ? <span className="teaser-tag">Most complete</span> : null}
                <span className="teaser-name">{p.name}</span>
                <span className="teaser-promise">{p.promise}</span>
                <strong>{naira(p.price)}<small>/month</small></strong>
                <span className="teaser-for">Up to {p.limit.toLocaleString('en-NG')} customers</span>
                <Meter plan={p.key} compact />
                <span className="teaser-jobs">{routerShare(p.key)} of {JOBS} router jobs in the dashboard</span>
                <ul className="ticks">{KEY[p.key].map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="teaser-more">See {p.name} in full <span aria-hidden="true">→</span></span>
              </a>
            </li>
          ))}
        </ul>
        <div className="teaser-base reveal">
          <div>
            <p className="label">On every plan</p>
            <ul className="teaser-basics">{basics.map((f) => <li key={f.name}>{f.name}</li>)}</ul>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="/pricing">See plans in full <span className="arr" aria-hidden="true">→</span></a>
            <a className="btn btn-ghost" href="/pricing#compare">Compare every feature</a>
          </div>
        </div>
      </div>
    </section>
  );
}
