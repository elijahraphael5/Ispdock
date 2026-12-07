// Where every "Book a demo" button goes (the Calendly booking page). Change this one line to move it.
export const CONTACT = 'https://calendly.com/elijahraphael5/30min';
export const CONTACT_EMAIL = 'hello@ispdock.com';

// Who stands behind ISPDock (legal pages, footer). Add the registered address here when it is confirmed.
export const COMPANY = { legalName: 'Metasoft Limited', rc: 'RC 9918520' };
// The date the current legal pages took effect. Change it whenever their wording changes.
export const LEGAL_UPDATED = '27 November 2026';
export const LEGAL_PAGES = [
  ['/privacy', 'Privacy policy'],
  ['/terms', 'Terms of service'],
  ['/refunds', 'Refund policy'],
  ['/cookies', 'Cookie policy'],
] as const;

// Plans: keep equal to the platform's pricing sheet (docs/pricing.md in isp-platform).
// Monthly, per company, before 7.5% VAT. `extra` = each customer above `limit`, a month.
export type PlanKey = 'starter' | 'growth' | 'business' | 'enterprise';
export type Plan = {
  key: PlanKey; name: string; price: number; limit: number; extra: number;
  staff: number | null; routers: number | null; promise: string; for: string;
};
export const PLANS: Plan[] = [
  { key: 'starter', name: 'Starter', price: 45000, limit: 200, extra: 150, staff: 5, routers: 3, promise: 'Bill and get paid.', for: 'For a new ISP or a hotspot business. Billing and logins run here; most router work is still done on the router.' },
  { key: 'growth', name: 'Growth', price: 160000, limit: 1000, extra: 130, staff: 15, routers: 10, promise: 'Run the office from one screen.', for: 'For an ISP with a few areas and a small team. Money, messages and reports move into the dashboard.' },
  { key: 'business', name: 'Business', price: 380000, limit: 3000, extra: 100, staff: 40, routers: 30, promise: 'Fix faults from the dashboard.', for: 'For an established ISP with engineers. Most faults are found and fixed from the dashboard.' },
  { key: 'enterprise', name: 'Enterprise', price: 750000, limit: 7500, extra: 80, staff: null, routers: null, promise: 'The dashboard runs the network.', for: 'For ISPs that want every daily job in one place: no Winbox, no hunting, money found for you.' },
];
export const TOP = PLANS[PLANS.length - 1];
/** The one-off installation, the same on every plan. */
export const INSTALL = 500000;
/** Paying a year ahead takes this share off. */
export const YEAR_OFF = 0.15;
/** What a plan costs a month for n customers, extra customers included. */
export const monthly = (p: Plan, n: number) => p.price + Math.max(0, n - p.limit) * p.extra;
/** The cheapest plan for n customers (counting extra customers), or null above Enterprise's limit. */
export const cheapest = (n: number) => (n > TOP.limit ? null : PLANS.reduce((a, b) => (monthly(b, n) < monthly(a, n) ? b : a)));

// What comes with each plan. `from` = the first plan that has it (every plan above has it too).
// The "router" group is the router work a plan lets your team do from the dashboard instead of on the router.
export type Feature = { name: string; note?: string; from: PlanKey; /** router jobs: what a team does by hand without it */ manual?: string };
export const FEATURE_GROUPS: Array<{ title: string; key?: 'router'; items: Feature[] }> = [
  { title: 'Run the business', items: [
    { name: 'Billing, automatic invoices and payment reminders', from: 'starter' },
    { name: 'Online payments', note: 'Paystack, Monnify, OPay, Flutterwave, straight to your account', from: 'starter' },
    { name: 'Customer portal on your own domain', note: 'Customers pay, see usage and chat with you', from: 'starter' },
    { name: 'Support tickets and live chat', from: 'starter' },
    { name: 'Staff roles and an audit log of every action', from: 'starter' },
    { name: 'Cash desk, refunds and sales agents', from: 'growth' },
    { name: 'Email, SMS and WhatsApp broadcasts', from: 'growth' },
    { name: 'Customer emails turned into tickets', from: 'growth' },
    { name: 'Accounting and stock', from: 'growth' },
    { name: 'IP lookup for police and NCC requests', note: 'Every session kept for 3 years, searched in seconds', from: 'growth' },
    { name: 'Field jobs on technicians’ phones', note: 'Steps, photos, signatures; routers tracked by serial number', from: 'business' },
    { name: 'Public API and webhooks', from: 'business' },
    { name: 'Your logo and colours on the dashboard and portal', note: 'Starter and Growth show the ISPDock logo there; every email and invoice carries your logo on all plans', from: 'business' },
    { name: 'Email assistant that drafts support replies', from: 'enterprise' },
  ] },
  { title: 'Router work from the dashboard', key: 'router', items: [
    { name: 'PPPoE and static IP logins with automatic cut-off', note: 'Suspended when a bill is due, back the moment it is paid', from: 'starter', manual: 'Disable the login on the router when someone has not paid, and remember to turn it back on' },
    { name: 'Hotspot, vouchers and data caps', from: 'starter', manual: 'Create hotspot users, profiles and limits on the router' },
    { name: 'MikroTik set up with one line', note: 'RouterOS 6 and 7; customers imported from the router', from: 'starter', manual: 'Set up RADIUS, the PPPoE server and the firewall by hand on every router' },
    { name: 'Router up and down alerts', from: 'starter', manual: 'Find out a router is down when customers start calling' },
    { name: 'Plans set the speed on the router', note: 'Change a plan and the speed follows', from: 'growth', manual: 'Edit the queue or PPP profile on the router every time a plan changes' },
    { name: 'Connection diagnostics for any customer', note: 'Why one customer is offline or slow, in plain words', from: 'growth', manual: 'Look through sessions, queues and logs to work out why one customer is slow' },
    { name: 'Router toolbox', note: 'Ping, traceroute and live traffic without logging in', from: 'business', manual: 'Log in to the router to run ping, traceroute and torch' },
    { name: 'Router settings history', note: 'Every change kept, compared and scored', from: 'business', manual: 'Export the settings and compare them by eye, if anyone saved a copy' },
    { name: 'Static IPs and port forwards', note: 'Set on the router and billed on the invoice', from: 'business', manual: 'Add addresses and NAT rules by hand, and remember to bill for them' },
    { name: 'Temporary engineer logins', note: 'The router removes them by itself; no shared passwords', from: 'business', manual: 'Share the admin password, and change it on every router when someone leaves' },
    { name: 'IP addresses handed out by themselves, and carrier NAT', note: 'The next free address goes to each new customer', from: 'business', manual: 'Pick a free address from a spreadsheet for every new customer and type it on the router' },
    { name: 'Internet links, power and router updates', note: 'Backup links and batteries watched; routers upgraded a few at a time', from: 'business', manual: 'Find a dead backup link or flat battery when it fails, and upgrade routers one by one' },
    { name: 'Devices at home', note: 'Every phone and TV behind a customer’s router, and its Wi-Fi signal', from: 'business', manual: 'Ask the customer to read what is connected off their router' },
    { name: 'Network map with fibre-cut outages and live traffic', from: 'enterprise', manual: 'Keep a drawing or spreadsheet of your fibre, and phone around to find who a cut affects' },
    { name: 'Fibre and OLT monitoring, ONU set-up, TR-069', from: 'enterprise', manual: 'Log in to the OLT to register each ONU and read its signal' },
    { name: 'On-call escalation', note: 'The right engineer is woken before customers call', from: 'enterprise', manual: 'Call engineers one by one until someone picks up' },
  ] },
  { title: 'Grow and report', items: [
    { name: 'Business dashboards', from: 'starter' },
    { name: 'Monthly service reports and NCC returns', from: 'growth' },
    { name: 'Customer journey and benchmarks', note: 'Every customer’s full history; how you compare', from: 'business' },
    { name: 'Likely to leave', note: 'Early warnings and win-back offers', from: 'business' },
    { name: 'Revenue leaks', note: 'Customers online but not billed, on the wrong plan or unpaid', from: 'enterprise' },
    { name: 'Owner brief, cash forecast and weekly summaries', note: 'What came in, what is owed and what needs a look, by email', from: 'business' },
    { name: 'Automations', note: '11 checks every day that flag problems and suggest the fix', from: 'enterprise' },
  ] },
  { title: 'Extras you can offer your customers', items: [
    { name: 'Household members', note: 'Family get their own portal sign-in', from: 'starter' },
    { name: 'Speed boost', note: 'Customers buy a faster speed for hours or a weekend', from: 'growth' },
    { name: 'Pause my plan', note: 'Internet off while away; the renewal date moves', from: 'growth' },
    { name: 'Family-safe internet', note: 'Adult and gambling sites filtered, free or billed', from: 'growth' },
    { name: 'Payday billing and referrals', note: 'Renewals moved to payday; free days for bringing a friend', from: 'growth' },
    { name: 'Borrow days', note: 'Good payers stay online a few days past an unpaid bill', from: 'business' },
    { name: 'Public status page', note: 'Problems by area with the expected fix time, and email updates', from: 'business' },
    { name: 'Downtime and uptime credits', note: 'Lost days given back by themselves', from: 'business' },
  ] },
  { title: 'Looked after', items: [
    { name: 'Daily backups kept off the server', from: 'starter' },
    { name: 'Priority support and a monthly review call', from: 'enterprise' },
    { name: 'Second copies that keep running if one stops', from: 'enterprise' },
  ] },
];
export const RANK: Record<PlanKey, number> = { starter: 0, growth: 1, business: 2, enterprise: 3 };
export const has = (plan: PlanKey, f: Feature) => RANK[plan] >= RANK[f.from];
// Three lines per plan card; the full story of each plan is on the pricing page.
export const KEY: Record<PlanKey, string[]> = {
  starter: ['Billing, payments and your own portal', 'Cut off and reconnected by itself', 'Hotspot, vouchers and data caps'],
  growth: ['Everything in Starter', 'Broadcasts, accounts and stock', 'Speeds and diagnostics in the dashboard'],
  business: ['Everything in Growth', 'Router toolbox and settings history', 'Static IPs, port forwards, engineer logins'],
  enterprise: ['Everything in Business', 'Revenue leaks and automations', 'Network map, fibre and on-call'],
};

export const ALL_FEATURES = FEATURE_GROUPS.flatMap((g) => g.items);
export const ROUTER_JOBS = FEATURE_GROUPS.find((g) => g.key === 'router')!.items;
/** How many of the router jobs a plan does from the dashboard. */
export const routerShare = (plan: PlanKey) => ROUTER_JOBS.filter((f) => has(plan, f)).length;
/** What a plan is missing, the top plan's tools first. */
export const missing = (plan: PlanKey) => ALL_FEATURES.filter((f) => !has(plan, f)).sort((a, b) => RANK[b.from] - RANK[a.from]);

export const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG');

// True when the visitor asked for less motion. Client only.
export const prefersStill = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
