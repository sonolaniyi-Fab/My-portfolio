// Storm: everything that moves or fills itself in. Plain JavaScript, no libraries.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
const naira = n => '₦' + Math.round(n).toLocaleString('en');
const P = (who, w = '', css = '') => `<i data-p="${who}" style="${w ? '--w:' + w + ';' : ''}${css}"></i>`;

/* ---------- words and figures ---------- */
const VIEW = {
  cravespot: { who: 'femi_shout', at: 'cravespot.store', p: [['Home', '', 'cr_home', 'cr_m_home', 'crave-desk', 'crave-phone'], ['Naija Kitchen', '/naija', 'cr_naija', 'cr_m_naija']] },
  ajala: { who: 'rider', at: 'ajala.live', p: [['Home', '', 'web_desk', 'web_mob_clean']] },
  spotshop: { who: 'sitter', at: 'spotshop.org', p: [['Home', '', 'ss_home', 'ss_m_home'], ['Shop', '/shop', 'ss_shop', 'ss_m_shop'], ['Cars', '/product-category/cars', 'ss_cars', 'ss_m_cars'], ['Car listing', '/product/honda-crosstour-2010', 'ss_product', 'ss_m_product'], ['Guides', '/guides', 'ss_guides', 'ss_m_guides']] },
  arese: { who: 'camera', at: 'arese.fit', p: [['Home', '', 'ar_home', 'ar_m_home'], ['Shop', '/shop', 'ar_shop', 'ar_m_shop'], ['Product', '/product/adidas-campus', 'ar_product', 'ar_m_product'], ['Cart and menu', '/cart', 'ar_cart', 'ar_m_menu'], ['Checkout', '/checkout', 'ar_checkout', 'ar_m_checkout']] },
  pickget: { who: 'carrier', at: 'pickandget.com.ng', p: [['Home', '', 'pg_home', 'pg_m_home'], ['Product page', '/arctic-air-pocket-chill', 'pg_product', 'pg_m_product'], ['Earbuds page', '/2in1-bluetooth-ear-buds', 'pg_buds', 'pg_m_buds'], ['About', '/about-us', 'pg_about', 'pg_m_about'], ['FAQs', '/faqs', 'pg_faqs', 'pg_m_faqs']] },
};
const APP = [['app_home', 'Find a route'], ['app_planner', 'Plan a journey'], ['app_brief', 'Route brief'], ['app_journey', 'One step at a time'], ['app_grid', 'The Grid: live road reports'], ['app_report', 'Report the road'], ['app_done', 'You made it']];
const FUNNEL = [['spot_blender', 'Rechargeable blender'], ['spot_dryer', 'Foldable clothes dryer'], ['spot_confirm', 'Order confirmation']];
const DO = [
  ['femi_lap', 'Business websites', 'A fast site that makes you look established and makes it easy to contact you. Good for clinics, schools, dealers, restaurants and consultants.', ['Works on cheap phones and slow data', 'WhatsApp, call and map buttons', 'Found on Google']],
  ['carrier', 'Online stores', 'A store that takes orders and payments without you chasing screenshots on WhatsApp. I built and run my own, so I know what gets orders.', ['Cash on delivery or card', 'Product pages built to sell', 'Pixel and tracking set up']],
  ['rider', 'Mobile apps', 'Android and iOS apps with sign-in, maps, live data and push notifications. Àjàlá is a full app I designed and built alone.', ['One codebase for both', 'Database and login included', 'Published to both app stores']],
  ['femi_shout', 'Meta ads', 'I set up and run Facebook and Instagram ads built around cost per order and your profit, not clicks and likes.', ['Pixel and Conversions API', 'Campaigns, ads and audiences', 'Reports you can read']],
  ['pusher', 'Booking and tools', 'Booking pages, dashboards, order trackers and automations that replace spreadsheets and endless chat threads.', ['Online booking with deposits', 'Admin dashboard you control', 'Automations with n8n and Make']],
  ['painter', 'Care after launch', "I don't disappear after launch. Updates, fixes and small changes, so your site keeps working.", ['Hosting and domain help', 'Monthly care plan, optional', 'Training so you can edit it']],
];
const RES = [
  [1637, 'orders', 'Rechargeable blender, two campaigns.', 'clamp(76px,26.5vw,372px)', P('girl', 'max(.52em,86px)', 'right:1%;bottom:calc(.73em - var(--w)*.2)') + P('sitter', 'max(.44em,74px)', 'left:-.02em;bottom:calc(.673em - var(--w)*.39)'), [['Views','1,157,285'],['People reached','401,745'],['Time','13 weeks'],['Orders a day','about 18'],['Ads for each order','₦862']]],
  [110, 'enquiries', 'Car listing. 19% of views became clicks.', 'clamp(80px,18vw,260px)', P('femi_shout', 'max(.66em,104px)', 'right:calc(var(--w)*-.94);bottom:calc(var(--w)*-.09)'), [['Views','7,094'],['People reached','5,167'],['Ads for each enquiry','₦202']]],
  [93, 'orders', 'Foldable fan.', 'clamp(80px,18vw,260px)', P('rider', 'max(.6em,96px)', 'right:calc(var(--w)*-.92);bottom:calc(var(--w)*-.09)'), [['Views','68,056'],['People reached','43,033'],['Ads for each order','₦517']]],
];
const GOALS = [
  ['Sales', 862, 'orders', 'Rechargeable blender: 1,637 orders at ₦862 each.'],
  ['WhatsApp chats', 114, 'people messaging you', 'PS4 campaign: 35 WhatsApp conversations at ₦114 each.'],
  ['Enquiries', 202, 'enquiries', 'Car listing: 110 website enquiries at ₦202 each. A small test for another car cost ₦1,331 each.'],
  ['Visitors', 11, 'page visits', 'Range Rover listing: 347 product page visits at ₦11 each.'],
];
const ADS = [['ad-kitchen-pepper', 'No light? No problem.', 'Blender ad'], ['ad-one-tap', 'One tap', 'Blender ad'], ['ad-aunty-rugs', 'Aunty rates our rugs', 'Spotshop social video'], ['ad-ajala', 'Get the app', 'Àjàlá social video']];
const TB = [['FROST', 513, '₦483', '₦247,923', '202,053', '402,427', '₦616', '2.81%'], ['FROST LAG', 244, '₦411', '₦100,254', '128,079', '190,320', '₦527', '2.49%'], ['FROST abj', 232, '₦887', '₦205,809', '183,049', '353,345', '₦582', '1.70%'], ['FOLDABLE FAN', 93, '₦517', '₦48,098', '43,033', '68,056', '₦707', '2.71%'], ['LAMP LAG', 73, '₦455', '₦33,204', '28,698', '40,283', '₦824', '2.56%']];

/* ---------- fill the page ---------- */
$('#yr').textContent = new Date().getFullYear();
const mv = (n, [l, t, w, h], d) => `<i data-p="mv-${n}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--t:${d}s"></i>`;
$('#scene').insertAdjacentHTML('beforeend', mv('painter', [9.4, 36.71, 18, 34.67], 1.1) + mv('sitter', [48.07, 9.51, 14, 26.67], 1.6) + mv('hood', [72.53, 9.87, 15.33, 25.78], .9) + mv('shout', [46.93, 59.91, 22.67, 32.89], 1.2));

const filmBtn = el => { const b = $('.bbar button', el); if (b) b.textContent = $$('.scr video', el).some(m => !m.paused) ? 'Pause film' : 'Play film'; };
$$('[data-view]').forEach(el => {
  const v = VIEW[el.dataset.view], name = v.at, many = v.p.length > 1;
  el.innerHTML = (many ? `<div class="tabs" role="group" aria-label="${name} pages">${v.p.map(x => `<button>${x[0]}</button>`).join('')}</div>` : '') +
    `<div class="dw">${P(v.who)}<div class="desk"><div class="bbar"><i></i><i></i><i></i><span></span>${v.p[0][4] ? '<button>Pause film</button>' : ''}</div><div class="scr" tabindex="0" role="group" aria-label="${name} on a computer, scrollable"><img alt="" decoding="async"></div></div></div><div class="mob"><div class="scr" tabindex="0" role="group" aria-label="${name} on a phone, scrollable"><img alt="" decoding="async"></div></div>`;
  const show = (k, first) => {
    const x = v.p[k], [a, b] = $$('.scr', el);
    [[a, x[2], 'computer', x[4]], [b, x[3], 'phone', x[5]]].forEach(([s, f, on, film]) => { const im = $('img', s), old = $('video', s); if (old) { vio.unobserve(old); old.remove(); } if (film) { const m = document.createElement('video'); Object.assign(m, { muted: true, loop: true, playsInline: true, preload: 'metadata', poster: `video/${film}.webp`, src: `video/${film}.mp4` }); m.setAttribute('playsinline', ''); m.setAttribute('aria-hidden', 'true'); m.tabIndex = -1; m.dataset.auto = ''; m.onplay = m.onpause = () => { filmBtn(el); }; s.prepend(m); if (!el.dataset.held) vio.observe(m); } im.src = `img/${f}.webp`; im.alt = `${name} ${x[0].toLowerCase()} page on a ${on}`; s.scrollTop = 0; });
    $('.bbar span', el).textContent = name + x[1]; const fb = $('.bbar button', el); if (fb) { fb.hidden = !x[4]; filmBtn(el); }
    $$('.tabs button', el).forEach((t, i) => t.setAttribute('aria-pressed', i === k));
    if (!first) { const m = $('.mob', el); m.classList.remove('new'); void m.offsetWidth; m.classList.add('new'); }
  };
  $$('.tabs button', el).forEach((t, k) => t.onclick = () => show(k)); const fb = $('.bbar button', el); if (fb) fb.onclick = () => { const ms = $$('.scr video', el), go = ms.every(m => m.paused); ms.forEach(m => { if (go) { delete el.dataset.held; vio.unobserve(m); m.play().then(() => { if (!still) vio.observe(m); }).catch(() => {}); } else { el.dataset.held = 1; vio.unobserve(m); m.pause(); } }); }; const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); if (!$('.scr img', el).getAttribute('src')) show(0, true); } }, { rootMargin: '900px' }); near.observe(el);
});
$('#funnels').innerHTML = FUNNEL.map(f => `<figure><div class="mob"><div class="scr" tabindex="0" role="group" aria-label="${f[1]} page, scrollable"><img src="img/${f[0]}.webp" alt="${f[1]} page" loading="lazy"></div></div><figcaption>${f[1]}</figcaption></figure>`).join('');
$('#strip').innerHTML = APP.map(a => `<img src="img/${a[0]}.webp" alt="Àjàlá app: ${a[1]}" loading="lazy">`).join('');
$('#stand').innerHTML = DO.map(d => P(d[0])).join('');
$('#dol').innerHTML = DO.map((d, i) => `<li><button aria-expanded="${!i}"><span class="big">${d[1]}</span></button><div><div><p>${d[2]}</p><ul>${d[3].map(x => `<li>${x}</li>`).join('')}</ul></div></div></li>`).join('');
const pick = i => { $$('#dol>li').forEach((l, k) => { l.classList.toggle('on', k === i); $('button', l).setAttribute('aria-expanded', k === i); }); $$('#stand>i').forEach((x, k) => x.classList.toggle('on', k === i)); };
$$('#dol>li>button').forEach((b, i) => b.onclick = () => pick(i)); pick(0);
$('#nums').innerHTML = RES.map(r => `<div class="num"><div class="big" style="--s:${r[3]}">${r[0].toLocaleString('en')}${r[4]}</div><p><b>${r[1]}</b>${r[2]}<span class="kv">${r[5].map(k => `<span>${k[0]}</span><strong>${k[1]}</strong>`).join('')}</span></p></div>`).join('');
$('#ads').innerHTML = ADS.map(a => `<button aria-label="Play the ad: ${a[1]}"><video src="video/${a[0]}.mp4" poster="video/${a[0]}.jpg" preload="none" playsinline loop></video><span>${a[1]}<small>${a[2]}</small></span></button>`).join('');
$('#tb').innerHTML = TB.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
$('#pl').innerHTML = LIST.map(g => `<section><h3>${g.t}</h3><p>${g.note}</p><ul>${g.rows.map(x => `<li><details class="pr${x.best ? ' best' : ''}"${x.best ? ' open' : ''}><summary><span class="n">${x.name}</span><span class="d">${x.what}</span><span class="v">${x.fixed || x.n2 ? '' : '<small>from</small>'}${tag(x)}${x.mo ? '<small>a month</small>' : ''}</span></summary><ul>${x.inc.map(i => `<li>${i}</li>`).join('')}</ul></details></li>`).join('')}</ul></section>`).join('');
$$('#stairs>li').forEach((l, i) => l.style.setProperty('--k', i));

/* ---------- the little people ---------- */
const MOVES = /wave|elder|girl|shout|painter|push|sitter|walk|think|mv-/;
const seen = new IntersectionObserver(es => es.forEach(e => {
  const s = e.target.style;
  if (e.isIntersecting && !e.target.dataset.in) { e.target.dataset.in = 1; s.backgroundImage = `url(crew/${e.target.dataset.p}.webp)`; }
  s.animationPlayState = e.isIntersecting ? 'running' : 'paused';
}), { rootMargin: '900px' });
$$('[data-p]').forEach(x => {
  x.setAttribute('aria-hidden', 'true'); if (MOVES.test(x.dataset.p)) x.classList.add('mv'); seen.observe(x);
  x.onclick = () => { x.classList.remove('hop'); void x.offsetWidth; x.classList.add('hop'); }; x.onanimationend = () => x.classList.remove('hop');
});

/* ---------- menu, rain, scrolling ---------- */
const nav = $('#nav'), menu = $('#menu'), links = $('#links');
const setMenu = o => { links.classList.toggle('open', o); nav.classList.toggle('op', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.onclick = () => setMenu(!links.classList.contains('open')); links.onclick = () => setMenu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menu.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
const wx = $('#wx'), night = () => root.dataset.mode === 'night', keep = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const sky = () => { wx.textContent = root.dataset.sky === 'clear' ? 'Bring back the rain' : 'Stop the rain'; };
wx.onclick = () => { if (root.dataset.sky) delete root.dataset.sky; else root.dataset.sky = 'clear'; keep('sky', root.dataset.sky || ''); sky(); go(); }; sky();
const light = () => { const w = night() ? 'Switch to day' : 'Switch to night'; $$('[data-lt] span').forEach(s => s.textContent = w); $$('.lt').forEach(b => b.title = w); $('meta[name=theme-color]').content = night() ? '#121820' : '#2C3540'; };
$$('[data-lt]').forEach(b => b.onclick = () => { root.classList.add('turn'); if (night()) delete root.dataset.mode; else root.dataset.mode = 'night'; keep('mode', root.dataset.mode || ''); light(); dispatchEvent(new Event('mode')); setTimeout(() => root.classList.remove('turn'), 900); }); light();
{ const c = $('#stars'), n = c.getContext('2d'), draw = () => { const w = c.width = c.offsetWidth, h = c.height = c.offsetHeight; let q = 11; const r = () => (q = q * 16807 % 2147483647) / 2147483647; for (let i = 0; i < w * h / 5200; i++) { n.globalAlpha = .25 + r() * .7; n.fillStyle = r() < .2 ? '#ffe9b8' : '#dfe9ff'; n.beginPath(); n.arc(r() * w, r() * r() * h * .9, .5 + r() * r() * 1.3, 0, 7); n.fill(); } }; draw(); let last = innerWidth; addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; draw(); } }); }

const cv = $('#rain'), x = cv.getContext('2d'); let drops = [], inView = true, raf = 0;
const fit = () => { cv.width = cv.clientWidth; cv.height = cv.clientHeight; drops = Array.from({ length: Math.min(150, cv.width / 9) }, () => [Math.random() * cv.width * 1.2, Math.random() * cv.height, .5 + Math.random()]); };
const draw = () => {
  raf = 0; x.clearRect(0, 0, cv.width, cv.height); x.strokeStyle = '#DCE7F0';
  for (const d of drops) { x.globalAlpha = .1 + d[2] * .17; x.lineWidth = d[2] * 1.1; x.beginPath(); x.moveTo(d[0], d[1]); x.lineTo(d[0] - 5 * d[2], d[1] + 22 * d[2]); x.stroke(); d[1] += 11 * d[2]; d[0] -= 2.5 * d[2]; if (d[1] > cv.height) { d[1] = -25; d[0] = Math.random() * cv.width * 1.2; } }
  if (!still) go();
};
const go = () => { if (!raf && inView && root.dataset.sky !== 'clear') raf = requestAnimationFrame(draw); };
let W = 0; const size = () => { if (innerWidth !== W) { W = innerWidth; fit(); go(); } }; size();
new IntersectionObserver(([e]) => { inView = e.isIntersecting; go(); }).observe(cv);

const roll = $('#roll'), coin = $('img', roll), pushy = $('.pushy', roll), waf = $('#waf'), end = $('#contact');
let lastY = scrollY, up = false; // on phones the WhatsApp button only shows while scrolling back up, so it never sits on what you are reading
const onScroll = () => {
  if (Math.abs(scrollY - lastY) > 6) { up = scrollY < lastY; lastY = scrollY; }
  nav.classList.toggle('on', scrollY > 40);
  waf.classList.toggle('on', (up || innerWidth > 860) && scrollY > innerHeight * .9 && end.getBoundingClientRect().top > innerHeight * .8);
  const r = roll.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
  const d = coin.offsetWidth || r.height * .88, pw = pushy.offsetWidth, k = still ? .4 : Math.max(0, Math.min(1, 1 - (r.top + r.height / 2) / innerHeight)), at = pw * .62 + k * (r.width - d - pw * .62);
  coin.style.transform = `translateX(${at}px) rotate(${(at / (d / 2)) * 57.3}deg)`; pushy.style.transform = `translateX(${at - pw * .74}px)`;
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { size(); onScroll(); }); addEventListener('load', onScroll); onScroll();

/* on phones the running total stays in sight while people tick */
const qbar = $('#qbar'), copyTotal = () => { $('b', qbar).textContent = $('#qTotal').textContent + ($('#qMoRow').style.display === 'none' ? '' : ' + ' + $('#qMonthly').textContent + ' a month'); };
addEventListener('DOMContentLoaded', () => { new MutationObserver(copyTotal).observe($('.qs'), { subtree: true, childList: true, attributes: true, characterData: true }); copyTotal(); });
const qIn = { g: false, s: false }, qio = new IntersectionObserver(es => { es.forEach(e => qIn[e.target.id === 'qGroups' ? 'g' : 's'] = e.isIntersecting); const on = qIn.g && !qIn.s; qbar.classList.toggle('on', on); root.classList.toggle('inquote', qIn.g || qIn.s); }, { rootMargin: '-35% 0px -80px' });
qio.observe($('#qGroups')); qio.observe($('.qs'));

/* ---------- app screens, photos, calculator, videos ---------- */
const strip = $('#strip'), shots = $$('img', strip); let cur = 0;
const nowAt = () => { const l = strip.scrollLeft, max = strip.scrollWidth - strip.clientWidth, x0 = shots[0].offsetLeft; cur = l >= max - 4 && max > 0 ? shots.length - 1 : shots.reduce((b, s, i) => Math.abs(s.offsetLeft - x0 - l) < Math.abs(shots[b].offsetLeft - x0 - l) ? i : b, 0); $('#stripnow').textContent = `${APP[cur][1]}, ${cur + 1} of ${APP.length}`; };
strip.addEventListener('scroll', nowAt, { passive: true }); nowAt();
$$('.stripnav button').forEach(b => b.onclick = () => { const w = shots[1].offsetLeft - shots[0].offsetLeft, max = strip.scrollWidth - strip.clientWidth, d = +b.dataset.d; let to = strip.scrollLeft + d * w; if (d > 0 && strip.scrollLeft >= max - 4) to = 0; if (d < 0 && strip.scrollLeft <= 4) to = max; strip.scrollTo({ left: to, behavior: still ? 'auto' : 'smooth' }); });

$$('.stack').forEach(st => {
  const im = $$('img', st), caps = st.dataset.caps.split('|'), cap = $('.cap', st.parentNode); let k = 0, x0 = 0, swiped = false;
  const lay = () => { im.forEach((m, j) => m.className = 'p' + Math.min(3, (j - k + im.length) % im.length)); cap.textContent = `${caps[k]}, ${k + 1} of ${im.length}`; };
  const next = d => { k = (k + d + im.length) % im.length; lay(); };
  st.onclick = () => { if (swiped) { swiped = false; return; } next(1); };
  st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; swiped = false; }, { passive: true });
  st.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) { swiped = true; next(dx < 0 ? 1 : -1); setTimeout(() => swiped = false, 400); } }); lay();
});

let gi = 0; const bud = $('#goalbud');
$('#goaltabs').innerHTML = GOALS.map(g => `<button>${g[0]}</button>`).join('');
const goal = () => { const g = GOALS[gi], b = +bud.value; $('#goalbudv').textContent = naira(b); $('#goalbig').textContent = Math.floor(b / g[1]).toLocaleString('en'); $('#goalest').textContent = `${g[2]} a day, at ${naira(g[1])} each`; $('#goalproof').textContent = g[3]; $$('#goaltabs button').forEach((t, i) => t.setAttribute('aria-pressed', i === gi)); };
$$('#goaltabs button').forEach((t, i) => t.onclick = () => { gi = i; goal(); }); bud.oninput = goal; goal();

const vids = $$('#ads button');
vids.forEach(b => { const v = $('video', b); b.onclick = () => { if (v.paused) { vids.forEach(o => { if (o !== b) $('video', o).pause(); }); v.play().catch(() => {}); } else v.pause(); }; v.onplay = () => { b.classList.add('play'); b.setAttribute('aria-label', b.getAttribute('aria-label').replace('Play', 'Pause')); }; v.onpause = () => { b.classList.remove('play'); b.setAttribute('aria-label', b.getAttribute('aria-label').replace('Pause', 'Play')); }; });
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (v.dataset.auto !== undefined) { if (e.isIntersecting && !still) v.play().catch(() => {}); else v.pause(); } else if (!e.isIntersecting) v.pause(); }), { threshold: .25 });
$$('video').forEach(v => vio.observe(v));

/* ---------- the building: a film of the crew at work, then a big still you can zoom into ---------- */
const ROOM = /*BOX*/{"SHOP": [17.2, 71.5, 43.4, 19.4], "CARS": [59.8, 70.8, 21.4, 18.2], "RESTAURANT": [17.0, 55.1, 22.5, 18.7], "CLINIC": [38.8, 54.7, 22.0, 18.5], "SALON": [59.9, 54.3, 21.5, 18.2], "SCHOOL": [16.8, 37.9, 22.6, 18.7], "PROPERTY": [38.7, 37.7, 22.1, 18.5], "GYM": [59.9, 37.5, 21.6, 18.2], "DELIVERY": [16.5, 20.3, 22.8, 18.7], "CHARITY": [38.6, 20.4, 22.3, 18.4], "YOUR BUSINESS": [60.0, 20.5, 21.8, 18.2]}/*BOX*/;
const TRADE = [
  ['SHOP', 'Shop', 'A store that takes orders day and night, with cash on delivery or card, and ads that bring the buyers.', ['#spotshop', 'See Spotshop']],
  ['CARS', 'Car dealer', 'A page for every car with photos, price and a WhatsApp button, and ads that bring enquiries.', ['#results', 'See my car ad results']],
  ['RESTAURANT', 'Restaurant', 'A menu people can order from on their phone, table booking, and ads shown to people nearby.'],
  ['CLINIC', 'Clinic', 'Online booking with reminders, your doctors and opening hours, and a map to the door.'],
  ['SALON', 'Salon', 'Booking with a deposit so people turn up, a gallery of your work, and ads for quiet days.'],
  ['SCHOOL', 'School', 'Admission forms, fee payment and news for parents, all on one site your staff can update.'],
  ['PROPERTY', 'Property', 'Listings people can filter by area and price, and inspection requests sent to your WhatsApp.'],
  ['GYM', 'Gym', 'Membership sign-up and payment, class times, and a page for your January offer.'],
  ['DELIVERY', 'Delivery', 'An app that shows riders the route and customers where their parcel is.', ['#ajala', 'See Àjàlá, my transport app']],
  ['CHARITY', 'Charity', 'A clear story, a donation page that works on any phone, and sign-up for volunteers.', ['#record', 'See my charity work']],
  ['YOUR BUSINESS', 'Your business', "This room is empty. Tell me what you do and I'll tell you what I'd put in it.", ['#contact', 'Tell me about it']],
];
(() => {
  const bld = $('#bld'), inn = $('.in', bld), im = $('img', inn), rooms = $('#rooms'), say = $('#gsay'), again = $('#again'), hold = $('#hold'), whole = $('#whole');
  rooms.innerHTML = TRADE.map(t => `<button aria-pressed="false">${t[1]}</button>`).join('');
  say.innerHTML = '<div class="on"><h3>What every business here gets</h3><p>A site or app that works on any phone, an easy way to order, book or pay, and ads to bring people in.</p></div>' + TRADE.map(t => `<div><h3>${t[1]}</h3><p>${t[2]}</p>${t[3] ? `<a href="${t[3][0]}">${t[3][1]}</a>` : ''}</div>`).join('');
  $('#hot').innerHTML = TRADE.map((t, i) => { const [x, y, w, h] = ROOM[t[0]]; return `<button tabindex="-1" aria-hidden="true" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button>`; }).join('');
  const lite = still || (navigator.connection && navigator.connection.saveData); let film, loop, on = false, held = false, state = lite ? 'open' : 'wait', room = -1;
  const nt = () => night() ? '-n' : '', make = (f, o) => { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', src: 'video/' + f }, o); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; inn.append(v); return v; };
  const load = () => { if (film) return; film = make(`mall-build${nt()}.mp4`, { poster: `img/mall-0${nt()}.webp` }); loop = make(`mall-loop${nt()}.mp4`, { loop: true, preload: lite ? 'auto' : 'none' }); film.onplaying = () => loop.preload = 'auto'; film.onended = () => { if (state === 'build') { state = 'open'; run(); } }; film.onerror = loop.onerror = () => { state = 'open'; film.classList.remove('on'); loop.classList.remove('on'); }; if (state !== 'open') film.classList.add('on'); };
  const run = () => { // one place decides what plays
    const zoomed = room >= 0, go = on && !held && !zoomed;
    if (!film) return;
    if (go && state === 'wait') state = 'build';
    film.classList.toggle('on', !zoomed && state !== 'open'); if (go && state === 'build') film.play().catch(() => {}); else film.pause();
    if (go && state === 'open') loop.play().then(() => loop.classList.toggle('on', state === 'open' && room < 0)).catch(() => {}); else loop.pause(); if (zoomed || state !== 'open') loop.classList.remove('on');
    hold.hidden = zoomed; hold.textContent = held ? 'Play' : 'Pause';
  };
  const pick = i => {
    room = i; const z = i >= 0; if (z) state = 'open'; bld.classList.toggle('zoom', z); whole.hidden = !z; again.hidden = z;
    $$('button', rooms).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); [...say.children].forEach((d, k) => d.classList.toggle('on', k === i + 1));
    if (z) { const [x, y, w, h] = ROOM[TRADE[i][0]], s = Math.min(94 / w, 94 / h, 3.6), c = (p, d) => Math.min(0, Math.max(100 - 100 * s, 50 - (p + d / 2) * s)); inn.style.transform = `translate(${c(x, w)}%,${c(y, h)}%) scale(${s})`; } else inn.style.transform = '';
    run();
  };
  $$('button', rooms).forEach((b, i) => b.onclick = () => pick(room === i ? -1 : i)); $('#hot').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
  bld.addEventListener('click', e => { if (room >= 0 && !e.target.closest('#hot')) pick(-1); }); whole.onclick = () => { pick(-1); again.focus({ preventScroll: true }); };
  again.onclick = () => { load(); held = false; state = 'build'; film.currentTime = 0; run(); }; if (lite) again.textContent = 'Watch it being built'; hold.onclick = () => { held = !held; run(); };
  const pic = () => { im.src = `img/mall${nt()}.webp`; }; if (night()) pic();
  addEventListener('mode', () => { pic(); if (!film) return; const at = state === 'build' ? film.currentTime : 0; [film, loop].forEach(v => { v.onended = v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }); film = loop = null; load(); if (at) film.currentTime = at; run(); });
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); if (!lite) { load(); run(); } } }, { rootMargin: '500px' }); near.observe(bld);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; run(); }, { threshold: .35 }).observe(bld);
})();
