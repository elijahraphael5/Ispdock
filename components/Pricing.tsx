'use client';

import { useEffect, useRef, useState } from 'react';
import { KEY, PLANS, ROUTER_JOBS, TOP, YEAR_OFF, cheapest, missing, monthly, naira, prefersStill, routerShare, type Plan, type PlanKey } from '@/lib/site';
import { ContactLink } from './ContactLink';

const MIN = 50, MAX = 10000;

export const perMonth = (p: Plan, yearly: boolean) => (yearly ? Math.round((p.price * (1 - YEAR_OFF)) / 100) * 100 : p.price);
export const JOBS = ROUTER_JOBS.length;

/** The router jobs a plan does from the dashboard, as a row of segments. */
export function Meter({ plan, compact }: { plan: PlanKey; compact?: boolean }) {
  const n = routerShare(plan);
  return (
    <div className={'jobs' + (compact ? ' jobs-sm' : '')} role="img" aria-label={`${n} of ${JOBS} router jobs done from the dashboard`}>
      {ROUTER_JOBS.map((f, i) => <i key={f.name} className={i < n ? 'on' : undefined} />)}
    </div>
  );
}

export function Pricing({ yearly, setYearly }: { yearly: boolean; setYearly: (y: boolean) => void }) {
  const [n, setN] = useState(2500);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const best = cheapest(n);
  const lit = (best ?? TOP).key;

  // This section re-renders as the slider moves, so its parts (data-self) reveal themselves instead of being left to ScrollMotion
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) { setSeen(true); return; }
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const rv = (c: string) => c + ' reveal' + (seen ? ' in' : '');

  const top = monthly(TOP, n);
  const leaks = Math.round(n * 0.05) * 15000;
  const gap = best && best.key !== 'enterprise' ? missing(best.key) : [];

  return (
    <section className="section pp-first" id="plans" ref={ref}>
      <div className="wrap grid">

        <div className={rv('trial col-main')} data-self>
          <div>
            <p className="label"><span className="dot" aria-hidden="true" />Enterprise</p>
            <h3>On Enterprise, your engineers stop logging in to routers.</h3>
            <p>Logins, speeds, static IPs, port forwards, fibre, ONUs, outages and fixes all happen in the dashboard, with a record of who did what. The router is opened once, the day you set it up.</p>
          </div>
          <ol className="ladder" aria-label="Router work done from the dashboard, by plan">
            {PLANS.map((p) => (
              <li key={p.key} className={p.key === 'enterprise' ? 'is-top' : undefined}>
                <span>{p.name}</span>
                <Meter plan={p.key} compact />
                <b>{routerShare(p.key)} of {JOBS}</b>
              </li>
            ))}
          </ol>
          <ContactLink className="btn btn-primary">See Enterprise in a demo <span className="arr" aria-hidden="true">→</span></ContactLink>
        </div>

        <div className={rv('calc col-main')} data-self aria-labelledby="calcLabel">
          <div className="calc-top">
            <label id="calcLabel" htmlFor="custCount">How many customers do you have?</label>
            <div className="bill" role="group" aria-label="How you pay">
              <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
              <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly <em>almost 2 months free</em></button>
            </div>
          </div>
          <div className="calc-row">
            <input type="range" id="custCount" min={MIN} max={MAX} step={50} value={n} aria-describedby="calcOut"
              onChange={(e) => setN(Number(e.target.value))} style={{ ['--fill' as string]: ((n - MIN) / (MAX - MIN) * 100) + '%' }} />
            <output id="custOut" htmlFor="custCount">{n.toLocaleString('en-NG')}</output>
          </div>
          <div id="calcOut" className="calc-out" aria-live="polite">
            {!best ? (
              <p><b>Enterprise</b>, priced for your size above {TOP.limit.toLocaleString('en-NG')} customers, with its own server. <ContactLink>Talk to us</ContactLink>.</p>
            ) : (
              <>
                <p>
                  {best.key === 'enterprise' ? <><b>Enterprise</b> is also your cheapest plan: </> : <>Cheapest for you: <b>{best.name}</b>, </>}
                  <b>{naira(monthly(best, n))}</b> a month{monthly(best, n) > best.price ? <> with {(n - best.limit).toLocaleString('en-NG')} extra customers</> : null}, about {naira(monthly(best, n) / n)} per customer.
                </p>
                {gap.length ? (
                  <p className="calc-up"><b>Enterprise</b> is {naira(top - monthly(best, n))} more ({naira(top / n)} per customer) and adds {gap.length} tools {best.name} doesn’t have, including Revenue leaks, the automations, the network map and fibre monitoring.</p>
                ) : null}
                <p className="calc-leak">If 5 in every 100 of your customers were online but not billed, at ₦15,000 a plan that is <b>{naira(leaks)} a month</b> you never see. Revenue leaks finds them{leaks >= top ? <>: more than Enterprise costs.</> : '.'}</p>
              </>
            )}
          </div>
        </div>

        <div className="plans">
          {PLANS.map((p) => {
            const ent = p.key === 'enterprise';
            return (
              <article key={p.key} className={rv('plan' + (ent ? ' plan-top' : '') + (lit === p.key ? ' is-fit' : ''))} data-plan={p.key} data-self>
                {ent ? <span className="plan-tag">Most complete</span> : null}
                <div className="plan-pane">
                  <h3>{p.name}</h3>
                  <p className="plan-promise">{p.promise}</p>
                  <p className="price">{ent ? <span>from </span> : null}<strong>{naira(perMonth(p, yearly))}</strong><span>/month</span></p>
                  <p className="price-note">{yearly ? <>{naira(p.price * 12 * (1 - YEAR_OFF))} a year, almost 2 months free</> : <>Up to {p.limit.toLocaleString('en-NG')} customers</>}</p>
                  <span className="fit">Cheapest for {n.toLocaleString('en-NG')} customers</span>
                  <div className="plan-jobs">
                    <Meter plan={p.key} />
                    <small>{routerShare(p.key)} of {JOBS} router jobs in the dashboard</small>
                  </div>
                  <ul className="ticks">{KEY[p.key].map((t) => <li key={t}>{t}</li>)}</ul>
                  <ContactLink className={'btn btn-block ' + (ent ? 'btn-primary' : 'btn-ghost')}>Choose {p.name}</ContactLink>
                  <a className="plan-more" href={'#plan-' + p.key}>What {p.name} includes</a>
                </div>
              </article>
            );
          })}
        </div>

        <div className={rv('why')} data-self>
          <div><strong>Pays for itself</strong><span>Revenue leaks usually finds more each month than Enterprise costs: people online without a paid invoice, on a cheaper plan than they use, or never suspended.</span></div>
          <div><strong>No more Winbox</strong><span>Every router job your team does in a day is a button in the dashboard, with a record of who pressed it. New engineers are useful on day one.</span></div>
          <div><strong>Fewer surprises</strong><span>Eleven checks run every day, the network map shows who a fibre cut affects, and on-call wakes the right engineer before customers call.</span></div>
        </div>

      </div>
    </section>
  );
}
