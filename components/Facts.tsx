const FACTS = [
  ['12 tools', 'to run the whole ISP, from billing to stock, all in one dashboard'],
  ['30 s', 'between router checks, with an alert the moment one stops answering'],
  ['1 dockhub', 'for billing, customers, support and your network, under one login'],
  ['1 week', 'to move you over, usually: customers, routers, addresses and staff'],
];

export function Facts() {
  return (
    <section className="section-sm facts-field" aria-label="At a glance">
      <div className="wrap grid facts">
        {FACTS.map(([n, t]) => (
          <div className="fact reveal" key={t}>
            <div className="glass">
              <i className="glass-lens" aria-hidden="true" />
              <i className="glass-sheen" aria-hidden="true" />
              <i className="glass-rim" aria-hidden="true" />
              <strong>{n}</strong><span>{t}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
