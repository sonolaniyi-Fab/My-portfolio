// Quote calculator. Shows naira in Nigeria and dollars everywhere else (see prices.js).
(function(){
  /* Prices for the main packages come from prices.js. The rest are here: n = naira, d = US dollars. */
  var P = function(id, more){ return Object.assign({}, BY[id], { np:0 }, more); };
  var G = [
    { id:'web', title:'1. Your website', help:'Choose one, or skip if you do not need a website.', type:'radio', items:[
      { id:'none', name:'No website needed', n:0, what:'Skip this if you only need the services below.' },
      P('one', { np:1, small:1 }),
      P('sales', { np:1, small:1 }),
      { id:'revamp', name:'Website revamp', n:400000, d:425, np:1, what:'A new look for the website you already have. Your pages, photos and place on Google are kept.' },
      P('biz', { np:1 }),
      P('store', { np:1 }),
      P('custom', { np:1 }) ] },
    { id:'build', title:'2. Apps, systems and automation', help:'Pick any that apply.', type:'check', items:[
      { id:'auto', name:'Automation', n:250000, d:250, qty:1, unit:'task', what:'A job you do by hand every day, done by the computer. For example, a customer fills in a form and gets a receipt by email. Priced per task.' },
      { id:'dash', name:'Admin dashboard', n:750000, d:750, np:1, what:'A private page where you and your team see orders and numbers, and update the website yourselves.' },
      P('system', { np:1 }),
      P('app', { np:1 }) ] },
    { id:'design', title:'3. Planning and design', help:'Useful before a bigger build.', type:'check', items:[
      { id:'proto', name:'Clickable prototype', n:350000, d:375, what:'A sample of your website that you can click through before I build the real one. If you go ahead, this money comes off the price.' },
      { id:'audit', name:'Website check-up and growth plan', n:150000, d:150, what:'I check your current website and write down what is missing, what to fix first and ideas to bring in more customers.' } ] },
    { id:'mkt', title:'4. Getting customers', help:'Pick any that apply.', type:'check', items:[
      P('found', { small:1 }),
      P('adsetup', {}),
      P('ads', { monthly:1 }),
      { id:'grants', name:'Google Ad Grants setup', n:200000, d:200, what:'Google gives registered nonprofits free ads on Google Search. I help you apply and set the ads up.' } ] },
    { id:'extras', title:'5. Extras', help:'Add to any package.', type:'check', items:[
      { id:'pages', name:'Extra pages', n:40000, d:40, qty:1, unit:'page', what:'More pages than your package includes.' },
      { id:'copy', name:'Copywriting', n:30000, d:30, qty:1, unit:'page', what:'I write the words on your pages for you.' },
      { id:'pay', name:'Payment or donation setup', n:150000, d:150, what:'So people can pay or donate on your website with Paystack, Stripe, PayPal or Givebutter, and get a receipt.' },
      { id:'news', name:'Email newsletter setup', n:125000, d:125, what:'People leave their email on your website, get a welcome message, and you can send them news and offers.' } ] },
    { id:'care', title:'6. Looking after it, monthly', help:'Optional. Keeps your site safe and up to date.', type:'radio', items:[
      { id:'nocare', name:'No care plan', n:0, what:'You or your team look after the site yourselves.' },
      { id:'ess', name:'Essential care', n:30000, d:30, monthly:1, what:'I back up your website, keep it safe and make up to 1 hour of small changes each month.' },
      { id:'grow', name:'Growth care', n:90000, d:90, monthly:1, what:'Everything in Essential care, with up to 4 hours of changes, a monthly report and checks on how you show up on Google.' },
      { id:'partner', name:'Partner care', n:200000, d:200, monthly:1, what:'Everything in Growth care, with up to 10 hours of changes and help with your automations and ads.' } ] }
  ];
  window.QUOTE_ITEMS = G;
  var state = { sel:{ web:'biz', care:'nocare' }, on:{}, qty:{ auto:1, pages:1, copy:1 } };
  var $ = function(id){ return document.getElementById(id); };
  var fmt = function(v){ return money.fmt(v); };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var d = new Date(), ref = 'Q-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.floor(1000 + Math.random() * 9000);
  $('qRef').textContent = 'Reference ' + ref;

  function drawGroups(){
    $('qGroups').innerHTML = G.map(function(g){
      return '<div class="qg"><h3>' + g.title + '</h3><p class="qh">' + g.help + '</p>' + g.items.map(function(it){
        var checked = g.type === 'radio' ? state.sel[g.id] === it.id : !!state.on[it.id];
        var price = it.n ? fmt(money.of(it)) + (it.monthly ? '<small>a month</small>' : it.qty ? '<small>per ' + it.unit + '</small>' : '') : '<small>free</small>';
        return '<label class="qo' + (checked ? ' on' : '') + '" data-g="' + g.id + '" data-i="' + it.id + '"><input type="' + (g.type === 'radio' ? 'radio' : 'checkbox') + '" name="q-' + g.id + '" ' + (checked ? 'checked' : '') + '><b>' + it.name + '</b><span class="qp">' + price + '</span><span class="qw">' + it.what + '</span>' +
          (it.qty ? '<span class="qty"><button type="button" data-d="-1" aria-label="Fewer">−</button><output>' + state.qty[it.id] + '</output><span>' + it.unit + (state.qty[it.id] === 1 ? '' : 's') + '</span><button type="button" data-d="1" aria-label="More">+</button></span>' : '') + '</label>';
      }).join('') + '</div>';
    }).join('');
    document.querySelectorAll('.qo input').forEach(function(inp){
      inp.addEventListener('change', function(){
        var l = inp.closest('.qo'), g = l.dataset.g, i = l.dataset.i, grp = G.filter(function(x){ return x.id === g; })[0];
        if (grp.type === 'radio') state.sel[g] = i; else state.on[i] = inp.checked;
        drawGroups(); drawQuote();
      });
    });
    document.querySelectorAll('.qty button').forEach(function(b){
      b.addEventListener('click', function(e){
        e.preventDefault(); e.stopPropagation();
        var i = b.closest('.qo').dataset.i; state.qty[i] = Math.max(1, Math.min(50, state.qty[i] + (+b.dataset.d)));
        drawGroups(); drawQuote();
      });
    });
  }

  function chosen(){
    var out = [];
    G.forEach(function(g){ g.items.forEach(function(it){
      var on = g.type === 'radio' ? state.sel[g.id] === it.id : state.on[it.id];
      if (on && it.n) { var q = it.qty ? state.qty[it.id] : 1; out.push({ it:it, q:q, amt:money.of(it) * q, n:it.n * q }); }
    }); });
    return out;
  }

  function quote(){
    var c = chosen(), np = $('qNp').checked, once = 0, mo = 0, disc = 0, n = 0, small = true;
    c.forEach(function(x){ if (x.it.monthly) mo += x.amt; else { once += x.amt; n += x.n; if (!x.it.small) small = false; if (np && x.it.np) disc += x.amt * 0.2; } });
    return { c:c, np:np, once:once, mo:mo, disc:disc, total:once - disc, n:n, small:small };
  }

  function drawQuote(){
    var q = quote();
    $('qLines').innerHTML = q.c.length ? q.c.map(function(x){
      return '<li><span>' + x.it.name + (x.it.qty ? ' × ' + x.q : '') + (x.it.monthly ? ' (monthly)' : '') + '</span><span>' + fmt(x.amt) + '</span></li>';
    }).join('') + (q.disc ? '<li class="disc"><span>Nonprofit rate (20%)</span><span>−' + fmt(q.disc) + '</span></li>' : '') : '<li class="empty"><span>Tick a service to see your quote.</span></li>';
    $('qTotal').textContent = fmt(q.total);
    $('qMonthly').textContent = fmt(q.mo);
    $('qMoRow').style.display = q.mo ? '' : 'none';
    var pay = '';
    if (q.total) {
      pay = q.small ? 'Paid in full (' + fmt(q.total) + ') before work starts.' : q.n >= BY.system.n ? 'Pay 50% (' + fmt(q.total * 0.5) + ') to start, 25% when you approve the design and 25% at launch.' : 'Pay 50% (' + fmt(q.total * 0.5) + ') to start and the rest at launch.';
      if (q.np && !q.small) pay += ' As a nonprofit you can also spread it over 4 months: ' + fmt(q.total / 4) + ' a month.';
    }
    $('qPay').textContent = pay;
    var text = message(q);
    $('qWa').href = 'https://wa.me/2348105464346?text=' + encodeURIComponent(text);
    $('qEm').href = 'mailto:ooadigitals@gmail.com?subject=' + encodeURIComponent('Quote request ' + ref) + '&body=' + encodeURIComponent(text);
  }

  function message(q){
    var name = $('qName').value.trim(), org = $('qOrg').value.trim(), note = $('qNote').value.trim();
    var lines = ['Hi Femi, here is my quote from your website (' + ref + ').', ''];
    if (name) lines.push('Name: ' + name);
    if (org) lines.push('Business: ' + org);
    if (name || org) lines.push('');
    if (!q.c.length) lines.push('I have not picked a service yet. I would like some advice.');
    q.c.forEach(function(x){ lines.push('- ' + x.it.name + (x.it.qty ? ' x ' + x.q : '') + (x.it.monthly ? ' (monthly)' : '') + ': ' + fmt(x.amt)); });
    if (q.disc) lines.push('- Nonprofit rate (20%): -' + fmt(q.disc));
    if (q.c.length) { lines.push(''); lines.push('One-time total: ' + fmt(q.total)); }
    if (q.mo) lines.push('Monthly: ' + fmt(q.mo));
    if (note) { lines.push(''); lines.push('Note: ' + note); }
    return lines.join('\n');
  }

  document.addEventListener('currency', function(){ drawGroups(); drawQuote(); });
  ['qNp', 'qName', 'qOrg', 'qNote'].forEach(function(id){ $(id).addEventListener('input', drawQuote); $(id).addEventListener('change', drawQuote); });
  $('qCp').addEventListener('click', function(){
    var t = message(quote());
    var done = function(){ $('qMsg').textContent = 'Copied. Paste it into any message to me.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function(){ $('qMsg').textContent = 'Copy failed. Please use the WhatsApp or email button.'; });
  });
  drawGroups(); drawQuote(); money.paint();
})();
