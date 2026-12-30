/* Every price on the site and in the rate cards. n = naira, d = US dollars. Change a price here only.
   Visitors in Nigeria see naira, everyone else sees dollars.
   The two are set separately: dollars are not naira converted. RATE is only used if a price has no d. */
const RATE = 1400;
const N = v => '₦' + Math.round(v).toLocaleString('en-US'), D = v => '$' + Math.round(v).toLocaleString('en-US');
const usd = x => x.d || Math.round(x.n / RATE);

const LIST = [
  { t: 'Start small', note: 'Fixed prices, paid in full before work starts. I use a ready-made layout, so it stays quick and affordable.', rows: [
    { id: 'found', name: 'Get found on Google', n: 50000, d: 100, fixed: 1, what: 'I put your business on Google Search and Google Maps and set up WhatsApp Business, so customers can find you, see what you sell and message you.', inc: ['Your address, opening hours, photos and phone number on Google', 'WhatsApp Business profile', 'WhatsApp catalogue with your products', 'One round of changes'] },
    { id: 'one', name: 'One-page website', n: 100000, d: 100, fixed: 1, what: 'A website with one page. It shows what you do, your photos, where you are and a button to message you on WhatsApp.', inc: ['Ready-made layout with your words and photos', 'WhatsApp button and map', 'Works well on phones', 'One round of changes'] },
    { id: 'sales', name: 'Sales page', n: 200000, d: 200, fixed: 1, what: 'One page that sells one product. People see the photos, the price and why they should buy it, then fill in an order form.', inc: ['Ready-made layout with your product', 'Order form', 'Ready for you to send Meta ads to', 'One round of changes'] } ] },
  { t: 'Grow', note: 'Designed for you. You pay 50% to start and 50% at launch.', rows: [
    { id: 'biz', name: 'Business website', n: 500000, d: 500, best: 1, what: 'A full website with up to 5 pages, such as Home, About, Services, Gallery and Contact. People can read about your business and send you a message.', inc: ['Designed for you and for phones', 'WhatsApp, call and map buttons', 'Contact or enquiry form', 'Basic setup so Google can show your pages'] },
    { id: 'store', name: 'Online store', n: 1000000, d: 1000, what: 'A website where people buy from you. They choose products, pay online or on delivery, and check where their order is.', inc: ['Online payments', 'Pay on delivery', 'Order tracking for your customers', 'You can add and edit products yourself'] },
    { id: 'custom', name: 'Custom website', n: 2000000, d: 2250, what: 'A website designed from the start for your business, with special features such as bookings, calculators or moving scenes.', inc: ['A design made only for you', 'Bookings', 'A private page where you edit the site yourself', 'Motion and smart tools'] } ] },
  { t: 'Build big', note: 'Built and paid for in stages, with something to see at each one.', rows: [
    { id: 'system', name: 'Web system', n: 3500000, d: 1750, what: 'A private website your team logs in to for daily work, such as stock, bookings or customer records. It replaces spreadsheets and paper.', inc: ['A login for each person on your team', 'All records in one place', 'Stock or bookings', 'Built around how you work'] },
    { id: 'app', name: 'Mobile app', n: 6000000, d: 3000, what: 'Your own app that customers download to their phones from Google Play and the App Store.', inc: ['Works on Android and iPhone', 'Login, saved data, maps and notifications', 'I send it to the app stores for you', 'Built in stages, and you try each one'] },
    { id: 'platform', name: 'Full platform', n: 12000000, d: 6000, n2: 20000000, d2: 10000, what: 'An app for your customers, a website, and a private page where your team runs everything, all connected. A delivery or booking business would need this.', inc: ['Android and iPhone app', 'Website', 'Private page for your team', 'Priced after we plan it together'] } ] },
  { t: 'Meta ads', note: 'You pay Meta for the ads themselves, separately.', rows: [
    { id: 'adsetup', name: 'Ads setup', n: 100000, d: 150, fixed: 1, what: 'I get your Facebook and Instagram ad account ready, so you can start running ads and see which ones bring orders. You pay for this once.', inc: ['Facebook and Instagram ad account', 'Tracking, to count orders from your ads', 'First groups of people to show ads to'] },
    { id: 'ads', name: 'Managed ads', n: 150000, d: 175, mo: 1, what: 'I run your Facebook and Instagram ads for you. I set them up, watch what each order costs, change what is not working and send you a report.', inc: ['Campaigns, ads and audiences', 'Checked against what each order costs', 'A report you can read every month'] } ] },
];
const BY = Object.fromEntries(LIST.flatMap(g => g.rows).map(r => [r.id, r]));

const money = (() => {
  let cur = 'usd';
  try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Lagos') cur = 'ngn'; } catch (e) {}
  const paint = () => {
    document.querySelectorAll('[data-ngn]').forEach(e => { const v = e.dataset[cur]; if (e.tagName === 'A') e.href = v; else e.textContent = v; });
  };
  const set = c => { if (c !== cur) { cur = c; paint(); document.dispatchEvent(new Event('currency')); } };
  /* The clock above is only a first guess, and the answer if the check below can't be reached. */
  if (/^http/.test(location.protocol)) fetch('/api/where').then(r => r.ok ? r.text() : '').then(c => { if (/^[A-Z]{2}$/.test(c.trim())) set(c.trim() === 'NG' ? 'ngn' : 'usd'); }).catch(() => {});
  return { get cur() { return cur; }, set, paint, of: x => cur === 'ngn' ? x.n : usd(x), fmt: v => (cur === 'ngn' ? N : D)(v) };
})();
/* A price that swaps with the visitor's country. */
const tag = r => { const m = n => '₦' + n / 1e6 + 'm'; return r.n2 ? `<b class="rng" data-ngn="${m(r.n)} to ${m(r.n2)}" data-usd="${D(r.d)} to ${D(r.d2)}"></b>` : `<b data-ngn="${N(r.n)}" data-usd="${D(usd(r))}"></b>`; };
