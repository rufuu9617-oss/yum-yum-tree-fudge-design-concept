/* Preview behaviour (dizayn1). In a Shopify theme the rendering moves to Liquid. */
(() => {
  const S = window.SHOP, P = S.products, BD = S.build, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const by = id => P.find(p => p.id === id), I = 'assets/images/', MAX = S.ask ? 300 : 12, page = document.body.dataset.page, qs = new URLSearchParams(location.search), BAG = S.ask ? 'request' : 'bag';
  const gbp = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`), amt = n => S.ask ? '' : ' - ' + gbp(n);
  const TYPES = S.types, TAGS = S.tags || {}, PRICES = S.prices || {}, url = p => 'product.html?id=' + p.id, vs = p => p.v || [['', p.p]];
  const cost = p => { if (S.ask) return ''; const a = vs(p).map(v => v[1]), m = Math.min(...a); return (a.some(x => x !== m) ? 'From ' : '') + gbp(m); };
  const im = (f, w = 640, h = w, alt = '', lazy = ' loading="lazy"') => `<img src="${I + f}" alt="${esc(alt)}" width="${w}" height="${h}"${lazy}>`, pic = (p, w, lazy) => im(p.i[0], w, w, '', lazy);
  const ic = { bag: '<path d="M5 8h14l1 13H4zM8.500 8V7a3.500 3.500 0 0 1 7 0v1"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', f: '<path d="M3 7h18M6 12h12M10 17h4"/>' };
  const svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`, btn = (a, c = '') => `<a class="btn ${c}" href="${a[1]}">${esc(a[0])}</a>`;

  /* builder. A build is {s: size, f: [fillings], p: {step: choice}, m: message} */
  const ST = BD ? BD.steps : [], step = k => ST.find(s => s.k === k), size = b => step('size') ? step('size').opts[b.s] : ['', BD.base || 0, BD.n || 0], slots = b => size(b)?.[2] || 0, picks = ST.filter(s => s.k === 'pick'), each = step('fill') ? Math.min(...step('fill').opts.map(o => o[2] || 0)) : 0;
  const xt = (o, b) => { const x = o?.[2]; return (Array.isArray(x) ? x[Math.max(0, b.s)] : x) || 0; };
  const total = b => (size(b)?.[1] || 0) + picks.reduce((a, s) => a + xt(s.opts[b.p[s.id]], b), 0) + (step('fill') ? b.f.reduce((a, i) => a + (step('fill').opts[i][2] || 0), 0) : 0);
  const face = o => o[1][0] === '#' ? `<span class="ball" style="--k:${o[1]}"></span>` : `<img src="${I + o[1]}" alt="" width="200" height="200">`;
  const cols = n => BD.cols?.[n] || (n <= 3 ? n : n <= 8 ? Math.ceil(n / 2) : n <= 12 ? 4 : n <= 16 ? 4 : n <= 25 ? 6 : 8);
  const look = b => { const o = Object.fromEntries(picks.map(s => [s.id, s.opts[b.p[s.id]]])), n = slots(b), F = step('fill')?.opts, note = b.m && BD.view === 'jar' ? `<div class="lbl${b.m.length > 12 || Math.max(...b.m.split(' ').map(w => w.length)) > 8 ? ' long' : ''}">${esc(b.m)}</div>` : b.m && BD.view !== 'plaque' ? `<div class="note${b.m.length > 34 ? ' long' : ''}">${esc(b.m)}</div>` : '';
    const st = (o.box ? `--box:${o.box[3] || o.box[1]};` : '') + (o.ribbon ? `--rib:${o.ribbon[3] || o.ribbon[1]};` : '') + (o.choc ? `--choc:${o.choc[3] || o.choc[1]};--pipe:${o.choc[4] || '#f6ead2'};` : '');
    if (BD.view === 'photo') { const q = (BD.main && o[BD.main]) || size(b), t = (q && typeof q[3] === 'object' && q[3]) || BD.at, f = (q && /\.(jpg|png)$/.test(q[1]) && q[1]) || (q && q[4]) || BD.img; const w = Math.max(5, ...b.m.split(/\s+/).map(x => x.length)), L = b.m.length; return `<div class="hw"><div class="phv"><img src="${I + f}" alt="" width="900" height="900">${!b.m ? '' : t && t.q ? `<svg class="arc" viewBox="0 0 100 100" aria-hidden="true"><path id="arc" fill="none" d="M${t.q[0]} ${t.q[1]}Q${t.q[2]} ${t.q[3]} ${t.q[4]} ${t.q[5]}"/><text fill="${(o.ink && o.ink[1]) || t.c || '#fff'}" font-size="${Math.min(t.s || 6, Math.hypot(t.q[4] - t.q[0], t.q[5] - t.q[1]) * 2.05 / Math.max(6, L)).toFixed(2)}"><textPath dy=".32em" href="#arc" startOffset="50%" text-anchor="middle">${esc(b.m)}</textPath></text></svg>` : t ? `<div class="pipe" style="left:${t.x}%;top:${t.y}%;width:${t.w}%;color:${(o.ink && o.ink[1]) || t.c || '#fff'};font-size:${Math.min(t.s || 15, t.w * 1.9 / w, t.w * 2.2 / Math.sqrt(L * 2.6)).toFixed(1)}cqw;rotate:${t.r || 0}deg">${esc(b.m)}</div>` : `<div class="note${L > 34 ? ' long' : ''}">${esc(b.m)}</div>`}</div></div>`; }
    if (BD.view === 'stack') { const br = o[BD.main]; if (!br) return ''; const L = [br[3].top, ...picks.slice(1).reverse().map(x => o[x.id]?.[3]?.l).filter(Boolean), br[3].base]; return `<div class="hw"><div class="sand">${L.map((l, i) => `<img src="${I + l[0]}" alt="" style="width:${l[1]}%;z-index:${9 - i};margin-top:${i ? -(L[i - 1][2] || (l[3] ? 1.4 : 2.9)) : 0}cqw">`).join('')}${note}</div></div>`; }
    if (BD.view === 'plaque') { const t = o.shape?.[3] || ''; return `<div class="hw"><div class="plq ${t}" style="${st}"><div class="${b.m.length > 24 ? 'long' : ''}">${esc(b.m) || '&nbsp;'}</div></div></div>`; }
    return `<div class="hw"><div class="tray ${BD.view}${o.ribbon ? ' rib' : ''}" style="${st}--n:${n};--c:${cols(n)}">${Array.from({ length: n }, (_, i) => !F && o.mix ? `<span class="cup">${face(['', o.mix[3][i % o.mix[3].length]])}</span>` : b.f[i] === undefined ? '<span class="cup no"></span>' : `<span class="cup">${face(F[b.f[i]])}</span>`).join('')}${note}</div></div>`; };
  const tally = b => { const c = {}; b.f.forEach(i => { c[i] = (c[i] || 0) + 1; }); return Object.entries(c).map(([i, n]) => (n > 1 ? n + ' × ' : '') + step('fill').opts[i][0]).join(', '); };
  const parts = b => [...(step('size') ? [['Size', size(b)[0]]] : []), ...picks.map(s => [s.label, s.opts[b.p[s.id]][0]]), ...(b.f.length ? [[step('fill').label || 'Inside', tally(b)]] : []), ...(b.m ? [['Message', b.m]] : [])];
  const boxed = b => `<div class="bx" role="img" aria-label="${esc(BD.item + ': ' + parts(b).map(x => x[1]).join(', '))}">${look(b)}</div>`;

  /* bag lines: {id, v, msg, n} or {b: build, n} */
  let cart = [], undo = null; const KEY = S.key + '-bag', okB = b => { try { return BD && size(b) && b.f.length === (step('fill') ? slots(b) : 0) && b.f.every(i => step('fill').opts[i]) && picks.every(s => s.opts[b.p[s.id]]); } catch { return false; } };
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => l.b ? okB(l.b) : by(l.id) && vs(by(l.id))[l.v]); } catch { cart = []; }
  const unit = l => l.b ? total(l.b) : vs(by(l.id))[l.v][1];
  const count = () => { const n = cart.reduce((a, l) => a + l.n, 0); $('.bag b').textContent = n || ''; $('.bag').setAttribute('aria-label', `Your ${BAG}, ${n} item${n === 1 ? '' : 's'}`); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} count(); };

  /* frame */
  const logo = S.logo ? `<img src="${I + S.logo[0]}" width="${S.logo[1]}" height="${S.logo[2]}" alt="${esc(S.name)}, home">` : `<span class="word">${esc(S.name)}</span>`, here = location.pathname.split('/').pop() || 'index.html';
  const li = (o, k) => Object.entries(o).map(([a, b]) => `<li><a href="shop.html?${k}=${a}">${esc(Array.isArray(b) ? b[0] : b)}</a></li>`).join(''), cat = (h, f, t) => `<a class="cat" href="${h}">${im(f, 480, 360)}<span>${esc(t)}</span></a>`;
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a><div class="concept" role="note">Design concept. This isn’t the live ${esc(S.short)} ${/shop$/i.test(S.short) ? '' : 'shop '}and no orders are taken.</div>
  <div class="usp pad">${S.usp.map(t => `<span>${t}</span>`).join('')}</div>
  <header class="top pad"><button class="burger" aria-label="Menu" aria-expanded="false">${svg('menu')}</button><a class="logo" href="index.html">${logo}</a>
  <nav aria-label="Main"><button aria-expanded="false" aria-controls="mega">Shop</button><div class="mega pad" id="mega" hidden><div><h3>By type</h3><ul><li><a href="shop.html">Everything</a></li>${li(TYPES, 'type')}</ul></div><div>${Object.keys({ ...TAGS, ...PRICES }).length ? `<h3>${S.tagh || 'Find a gift'}</h3><ul>${li(TAGS, 'tag')}${li(PRICES, 'price')}</ul>` : ''}</div><div class="two">${S.mega.map(a => cat(...a)).join('')}</div></div>${S.nav.map(a => `<a href="${a[1]}"${a[1] === here ? ' aria-current="page"' : ''}>${esc(a[0])}</a>`).join('')}</nav><a class="bag" href="bag.html">${svg('bag')}<b class="num"></b></a></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="foot"><div class="g pad"><div><a class="logo" href="index.html">${logo}</a><p>${S.foot}</p></div><div><h3>Shop</h3><ul>${li(TYPES, 'type')}</ul></div><div><h3>More</h3><ul>${S.nav.map(a => `<li><a href="${a[1]}">${esc(a[0])}</a></li>`).join('')}</ul></div><div><h3>Contact</h3><p>${S.contact}</p></div></div><div class="end pad"><span>Design concept, not the live shop</span><span>Name, logo and photos belong to their owners</span></div></footer>
  <dialog class="side" id="bagd" aria-labelledby="bh"><div class="in"><div class="hd"><div><h2 id="bh">Your ${BAG}</h2><button class="round" data-close aria-label="Close">${svg('x')}</button></div></div><div class="body" data-lines></div><div class="ft" data-sum></div></div></dialog><div class="vh" aria-live="polite" id="live"></div>`);
  count();
  const bagd = $('#bagd'), say = t => { $('#live').textContent = t; }, mega = $('#mega'), shopBtn = $('nav>button');
  const setMega = o => { mega.hidden = !o; shopBtn.setAttribute('aria-expanded', o); }, setMenu = o => { document.body.classList.toggle('menu', o); $('.burger').setAttribute('aria-expanded', o); $('.burger').innerHTML = svg(o ? 'x' : 'menu'); if (!o) setMega(false); };
  shopBtn.onclick = () => setMega(mega.hidden); $('.burger').onclick = () => setMenu(!document.body.classList.contains('menu'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('dialog[open]')) { const o = !mega.hidden; setMenu(false); if (o && shopBtn.offsetParent) shopBtn.focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('nav a')) setMenu(false); else if (!e.target.closest('header')) setMega(false); });

  function drawBag() {
    const lines = (undo ? '<div class="undo"><span>Removed</span><button class="txt" data-undo>Undo</button></div>' : '') + (cart.length ? cart.map((l, i) => { const p = l.b ? null : by(l.id), nm = p ? p.n : BD.item;
      return `<div class="li">${p ? pic(p, 88, '') : `<div class="mini">${look({ ...l.b, m: BD.view === 'plaque' ? l.b.m : '' })}</div>`}${p ? `<a class="nm" href="${url(p)}">${esc(nm)}</a>` : `<span class="nm">${esc(nm)}</span>`}<b class="num">${S.ask ? '' : gbp(unit(l) * l.n)}</b><div class="v">${p ? esc(vs(p)[l.v][0]) : parts(l.b).map(([a, b]) => `<div>${a}: ${esc(b)}</div>`).join('')}${l.msg ? `<div>Message: ${esc(l.msg)}</div>` : ''}</div><div class="q"><div class="qty"><button data-c="-1" data-i="${i}" aria-label="One fewer ${esc(nm)}"${l.n < 2 ? ' disabled' : ''}>−</button><output class="num">${l.n}</output><button data-c="1" data-i="${i}" aria-label="One more ${esc(nm)}"${l.n >= MAX ? ' disabled' : ''}>+</button></div><button class="txt" data-rm="${i}" aria-label="Remove ${esc(nm)}">Remove</button></div></div>`; }).join('') : `<p style="padding-top:16px">Your ${BAG} is empty.</p><a class="btn" href="shop.html">Shop everything</a>`);
    const t = cart.reduce((a, l) => a + unit(l) * l.n, 0), sum = cart.length ? `${S.ask ? '' : `<div class="tot"><span>Total</span><span class="num">${gbp(t)}</span></div>`}<button class="btn buy full num" data-pay>${S.ask ? 'Send my request' : 'Checkout' + amt(t)}</button><p role="status">${S.bagnote}</p>` : '';
    $$('[data-lines]').forEach(e => { e.innerHTML = lines; }); $$('[data-sum]').forEach(e => { e.innerHTML = sum; e.hidden = !sum; });
  }
  const openBag = () => { drawBag(); if (page !== 'bag' && !bagd.open) bagd.showModal(); };
  const put = line => { const k = l => JSON.stringify(l.b || [l.id, l.v, l.msg || '']), f = cart.find(l => k(l) === k(line)); if (f) f.n = Math.min(MAX, f.n + line.n); else cart.push(line); undo = null; save(); say(`Added to your ${BAG}`); openBag(); };
  document.addEventListener('click', e => {
    const t = e.target, g = s => t.closest(s), root = g('.in,.bagpage') || document;
    if (g('.bag') && page !== 'bag' && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); undo = null; openBag(); }
    if (g('[data-close]')) g('dialog').close(); if (t.matches('dialog') && e.clientX < t.getBoundingClientRect().left) t.close();
    if (g('[data-add]')) { const b = g('[data-add]'), m = b.dataset.main; put({ id: b.dataset.add, v: m ? +$('[name=v]:checked').value : 0, msg: m ? ($('#msg')?.value || '').trim() : '', n: m ? +$('#q').value : 1 }); }
    if (g('[data-c]')) { const { c, i } = g('[data-c]').dataset; cart[i].n = Math.max(1, Math.min(MAX, cart[i].n + +c)); undo = null; save(); drawBag(); const n = $(`[data-c="${c}"][data-i="${i}"]`, root); (n.disabled ? $(`[data-c="${-c}"][data-i="${i}"]`, root) : n).focus(); }
    if (g('[data-rm]')) { undo = JSON.stringify(cart); cart.splice(g('[data-rm]').dataset.rm, 1); save(); drawBag(); say('Removed'); $('[data-undo]', root).focus(); }
    if (g('[data-undo]')) { cart = JSON.parse(undo); undo = null; save(); drawBag(); $('[data-rm]', root).focus(); }
    if (g('[data-pay]')) g('[data-pay]').nextElementSibling.textContent = 'This is a design preview, so nothing has been sent or ordered.';
    if (g('[data-q]')) $('#q').value = Math.max(1, Math.min(MAX, +$('#q').value + +g('[data-q]').dataset.q));
    if (g('[data-go]')) { const r = $('#' + g('[data-go]').dataset.rail); r.scrollBy({ left: g('[data-go]').dataset.go * r.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  if (page === 'bag') drawBag();

  const card = p => `<article class="card"><div class="im"><a class="ph" href="${url(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>${p.st ? `<span class="st">${esc(p.st)}</span>` : ''}${p.v || p.m || p.ext ? '' : `<button class="round" data-add="${p.id}" aria-label="Add ${esc(p.n)} to ${BAG}">${svg('bag')}</button>`}</div><h3><a href="${url(p)}">${esc(p.n)}</a></h3>${p.sub || p.v ? `<div class="meta">${esc(p.sub || p.v.length + ' choices')}</div>` : ''}<div class="price num">${cost(p)}</div></article>`;
  const arrows = id => `<div class="arrows"><button class="round" data-go="-1" data-rail="${id}" aria-label="Scroll back">${svg('l')}</button><button class="round" data-go="1" data-rail="${id}" aria-label="Scroll on">${svg('r')}</button></div>`;
  const rail = (id, h, l, all) => `<section class="sec" id="s-${id}"><div class="railhd pad"><h2>${esc(h)}</h2>${all ? `<a class="all" href="${all}">View all</a>` : arrows(id)}</div><div class="rail" id="${id}" tabindex="0" role="region" aria-label="${esc(h)}">${l.map(card).join('')}</div></section>`;

  /* sections, used by the home page and the extra pages */
  const id = s => s.id ? ` id="${s.id}"` : '', ps = p => [].concat(p || []).map(t => `<p>${t}</p>`).join(''), act = s => s.a ? `<div class="acts">${s.a.map((a, i) => btn(a, i ? 'line' : '')).join('')}</div>` : '', side = s => s.build ? `<div class="stage">${boxed(BD.sample)}</div>` : im(s.img, 1000, 1000, s.alt, '');
  const SEC = {
    hero: s => `<section class="hero ${s.v || ''}"${id(s)}><div class="tx"><h1>${esc(s.h)}</h1>${ps(s.p)}${act(s)}</div>${s.v === 'mosaic' ? `<div class="mos">${s.ids.map(x => { const p = by(x); return `<a href="${url(p)}" aria-label="${esc(p.n)}">${pic(p, 640, '')}</a>`; }).join('')}</div>` : side(s)}</section>`,
    rail: (s, i) => rail('r' + i, s.h, s.ids ? s.ids.map(by).filter(Boolean) : P.filter(p => s.type ? p.t === s.type : p.g?.includes(s.tag)).slice(0, 12), s.all),
    cats: s => `<section class="sec pad"${id(s)}><h2>${esc(s.h)}</h2><div class="cats n${s.items.length}">${s.items.map(a => cat(...a)).join('')}</div></section>`,
    split: s => `<section class="split ${s.flip ? 'flip' : ''}"${id(s)}><div class="tx"><h2>${esc(s.h)}</h2>${ps(s.p)}${act(s)}</div>${side(s)}</section>`,
    story: s => `<section class="us sec pad"${id(s)}>${im(s.img, 1000, 1000, s.alt)}<div><h2>${esc(s.h)}</h2>${ps(s.p)}${act(s)}</div></section>`,
    text: s => `<section class="sec pad textb"${id(s)}><h2>${esc(s.h)}</h2><div>${ps(s.p)}${act(s)}</div></section>`,
    facts: s => `<section class="facts pad"${id(s)}>${s.items.map(a => `<div><b>${esc(a[0])}</b><span>${a[1]}</span></div>`).join('')}</section>`,
    list: s => `<section class="sec pad"${id(s)}><h2>${esc(s.h)}</h2>${ps(s.p)}<ul class="rows ${s.c || ''}">${s.rows.map(r => `<li><b>${esc(r[0])}</b><span>${r[1]}</span><i class="num">${r[2] || ''}</i></li>`).join('')}</ul>${s.note ? `<p class="small">${s.note}</p>` : ''}${act(s)}</section>`,
    band: s => `<section class="band pad"${id(s)}><div><h2>${esc(s.h)}</h2>${ps(s.p)}</div>${s.a ? btn(s.a[0]) : ''}</section>`,
    pics: s => `<section class="sec pad"${id(s)}><h2>${esc(s.h)}</h2><div class="pics">${s.items.map(a => `<figure>${im(a[0], 640, 640, a[1])}<figcaption>${esc(a[2] || '')}</figcaption></figure>`).join('')}</div></section>`
  };
  if (page === 'home' || page === 'extra') $('#main').innerHTML = (page === 'home' ? S.home : S.pages[document.body.dataset.key].s).map((s, i) => SEC[s.s](s, i)).join('');

  if (page === 'shop') {
    const ty = (qs.get('type') || '').split(',').filter(t => TYPES[t]), tg = (qs.get('tag') || '').split(',').filter(t => TAGS[t]), price = PRICES[qs.get('price')] ? qs.get('price') : '', sort = ['low', 'high'].includes(qs.get('sort')) ? qs.get('sort') : '';
    const go = (t, d, p, s) => { const q = new URLSearchParams(); if (t.length) q.set('type', t.join()); if (d.length) q.set('tag', d.join()); if (p) q.set('price', p); if (s) q.set('sort', s); location.href = 'shop.html' + (q.size ? '?' + q : ''); };
    const low = p => Math.min(...vs(p).map(v => v[1])), l = P.filter(p => (!ty.length || ty.includes(p.t)) && tg.every(d => p.g?.includes(d)) && (!price || low(p) >= PRICES[price][1] && low(p) < PRICES[price][2])); if (sort) l.sort((a, b) => (sort === 'low' ? 1 : -1) * (low(a) - low(b)));
    const one = ty.length === 1 ? ty[0] : '', tone = !ty.length && tg.length === 1 ? tg[0] : ''; $('h1').textContent = one ? TYPES[one] : tone ? TAGS[tone] : !ty.length && !tg.length && price ? PRICES[price][0] : S.allh || 'The whole shop';
    $('#intro').textContent = S.intro?.[one || tone || 'all'] || ''; $('.hero img').src = I + (S.shopimg?.[one || tone || 'all'] || l[0]?.i[0] || P[0].i[0]);
    $('.shelf').innerHTML = l.length ? l.map(card).join('') : '<p>Nothing matches those filters. <a href="shop.html">Show everything</a></p>'; $('#n').textContent = `${l.length} product${l.length === 1 ? '' : 's'}`;
    if (S.ask) $('#sort').parentElement.hidden = true; $('#sort').value = sort; $('#sort').onchange = e => go(ty, tg, price, e.target.value);
    const ck = (o, n, on) => Object.entries(o).map(([k, v]) => `<label><input type="checkbox" name="${n}" value="${k}"${on.includes(k) ? ' checked' : ''}>${esc(v)}</label>`).join('');
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="filt" aria-labelledby="fh"><form class="in"><div class="hd"><div><h2 id="fh">Filter by</h2><button type="button" class="round" data-close aria-label="Close filters">${svg('x')}</button></div></div><div class="body"><fieldset><legend>Type</legend>${ck(TYPES, 't', ty)}</fieldset>${Object.keys(TAGS).length ? `<fieldset><legend>${S.tagh || 'Find a gift'}</legend>${ck(TAGS, 'd', tg)}</fieldset>` : ''}${Object.keys(PRICES).length ? `<fieldset><legend>Price</legend><label><input type="radio" name="p" value=""${price ? '' : ' checked'}>Any price</label>${Object.entries(PRICES).map(([k, v]) => `<label><input type="radio" name="p" value="${k}"${price === k ? ' checked' : ''}>${v[0]}</label>`).join('')}</fieldset>` : ''}</div><div class="ft"><button class="btn full">Show products</button></div></form></dialog>`);
    $('#fopen').insertAdjacentHTML('afterbegin', svg('f')); $('#fopen').onclick = () => $('#filt').showModal(); $('#filt form').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); go(f.getAll('t'), f.getAll('d'), f.get('p') || '', sort); };
  }

  const acs = (p = {}) => [...(p.al ? [['In this product', esc(p.al)]] : []), ...S.info].map(a => `<details class="ac"><summary>${esc(a[0])}</summary><p>${a[1]}</p></details>`).join('');
  const field = (id, n, label, v = '') => `<label class="lab" for="${id}">${esc(label)}</label><div class="field"><textarea id="${id}" maxlength="${n}">${esc(v)}</textarea><span class="num cnt">${v.length}/${n}</span></div>`;
  if (page === 'product') {
    const p = by(qs.get('id')) || P[0], V = vs(p), same = V.every(v => v[1] === V[0][1]); document.title = `Design concept: ${p.n} | ${S.name}`;
    $('.pdp').innerHTML = `<div>${im(p.i[0], 640, 640, p.n, '').replace('<img', '<img class="main"')}${p.i.length > 1 ? `<div class="th">${p.i.map((f, i) => `<button aria-pressed="${!i}" aria-label="Show photo ${i + 1}" data-f="${f}">${im(f, 76)}</button>`).join('')}</div>` : ''}</div><div class="info"><nav class="crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a> / <a href="shop.html?type=${p.t}">${esc(TYPES[p.t])}</a></nav><h1>${esc(p.n)}</h1><div class="price num"></div>${p.d ? `<p>${esc(p.d)}</p>` : ''}<div class="vars" role="radiogroup" aria-label="Choose"${V.length < 2 ? ' hidden' : ''}>${V.map((v, i) => `<label><input type="radio" name="v" value="${i}"${i ? '' : ' checked'}><span>${esc(v[0])}${same ? '' : `<small class="num">${gbp(v[1])}</small>`}</span></label>`).join('')}</div>${p.m ? `<div>${field('msg', p.m[1], p.m[0])}</div>` : ''}<div class="buyrow"><div class="qty"><button data-q="-1" aria-label="One fewer">−</button><output id="q" class="num">1</output><button data-q="1" aria-label="One more">+</button></div><button class="btn buy num" data-add="${p.id}" data-main="1"></button></div>${S.pnote ? `<p>${S.pnote}</p>` : ''}${BD && BD.link?.includes(p.t) ? `<p><a href="build.html"><b>${esc(BD.cta)}</b></a></p>` : ''}<div>${acs(p)}</div></div>`;
    const pr = () => { const v = V[+$('[name=v]:checked').value]; $('.info .price').textContent = S.ask ? '' : gbp(v[1]); $('[data-main]').textContent = `Add to ${BAG}` + amt(v[1] * +$('#q').value); }; pr();
    $('.vars').onchange = pr; $('.info').addEventListener('input', e => { if (e.target.id === 'msg') $('.cnt').textContent = `${e.target.value.length}/${p.m[1]}`; }); document.addEventListener('click', e => { if (e.target.closest('[data-q]')) pr(); });
    $('.pdp').addEventListener('click', e => { const t = e.target.closest('[data-f]'); if (t) { $('.main').src = I + t.dataset.f; $$('.th button').forEach(b => b.setAttribute('aria-pressed', b === t)); } });
    const s = P.filter(x => x.t === p.t && x !== p), k = s.findIndex(x => P.indexOf(x) > P.indexOf(p)); $('#more').outerHTML = rail('more', 'You may also like', [...s.slice(Math.max(k, 0)), ...s.slice(0, Math.max(k, 0)), ...P.filter(x => x.t !== p.t)].slice(0, 8));
  }

  if (page === 'build') {
    const blank = () => ({ s: step('size') ? -1 : 0, f: [], p: {}, m: '' }); let b = blank(), at = 0, done = false;
    $('h1').textContent = BD.name; $('#bi').textContent = BD.intro; document.title = `Design concept: ${BD.name} | ${S.name}`;
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="build" aria-labelledby="gh"><div class="in"><div class="hd"><div><h2 id="gh">${esc(BD.name)}</h2><button class="round" data-close aria-label="Close">${svg('x')}</button></div><span id="st"></span><div class="dots" aria-hidden="true">${'<i></i>'.repeat(ST.length)}</div><div id="tr"></div></div><div class="body"></div><div class="ft"><p class="hint" role="status"></p><div class="nav"><button class="btn line" id="back">Back</button><button class="btn buy num" id="next"></button></div></div></div></dialog>`);
    const d = $('#build'), B = $('.body', d), main = $('#main-btn'), cur = () => ST[at], any = () => b.f.length || b.m || Object.keys(b.p).length;
    const why = () => { const s = cur(); return s.k === 'size' ? (b.s < 0 ? 'Choose a size to carry on.' : '') : s.k === 'pick' ? (b.p[s.id] === undefined ? `Choose one to carry on.` : '') : s.k === 'fill' ? (b.f.length < slots(b) ? `Pick ${slots(b) - b.f.length} more to carry on.` : '') : s.need && !b.m.trim() ? 'Write a message to carry on.' : ''; };
    const foot = t => { const s = cur(); $('#next').setAttribute('aria-disabled', !!why()); $('#next').textContent = (at === ST.length - 1 ? 'Done' : 'Next') + (b.s < 0 || !total(b) ? '' : amt(total(b))); $('#back').hidden = !at; $('.hint', d).textContent = t || (s.k === 'fill' ? `${b.f.length} of ${slots(b)} picked` : ''); };
    const show = () => { $('#tr').innerHTML = BD.view === 'plaque' || BD.view === 'photo' || BD.view === 'stack' || (at || !step('size')) && slots(b) ? look(b) : ''; }, live = t => { show(); foot(t); paint(); };
    const tiles = () => { $$('[data-n]', B).forEach(e => { const n = b.f.filter(i => i === +e.dataset.n).length; e.hidden = !n; $('output', e).textContent = n; e.previousElementSibling.classList.toggle('on', !!n); }); };
    const draw = () => {
      const s = cur(); $('#st').textContent = `Step ${at + 1} of ${ST.length}`; $$('.dots i', d).forEach((e, i) => { e.className = i < at ? 'was' : i === at ? 'now' : ''; });
      B.innerHTML = `<h3 tabindex="-1">${esc(s.title)}</h3>${s.help ? `<p>${esc(s.help)}</p>` : ''}` + (s.k === 'size' ? `<div class="tiles big">${s.opts.map((o, i) => `<button class="tile" data-s="${i}" aria-pressed="${b.s === i}"><span class="dg" style="--c:${cols(o[2])}" aria-hidden="true">${'<i></i>'.repeat(o[2])}</span><b>${esc(o[0])}</b>${o[3] ? `<small>${esc(o[3])}</small>` : ''}${S.ask ? '' : `<small class="num">${each ? 'From ' : ''}${gbp(o[1] + each * o[2])}</small>`}</button>`).join('')}</div>`
        : s.k === 'pick' ? `<div class="tiles">${s.opts.map((o, i) => `<button class="fl" data-p="${i}" aria-pressed="${b.p[s.id] === i}">${face(o)}${esc(o[0])}${xt(o, b) ? `<small class="num">${BD.base || Array.isArray(o[2]) ? '+' : ''}${gbp(xt(o, b))}</small>` : ''}</button>`).join('')}</div>`
        : s.k === 'fill' ? `<div class="ktools"><button class="tab" data-mix>${b.f.length ? 'Fill the rest for me' : 'Fill it for me'}</button><button class="tab" data-clear>Empty it</button></div>${s.groups ? `<div class="ktools gr" role="group" aria-label="Show">${['All', ...Object.keys(s.groups)].map(g => `<button class="tab" data-gr="${esc(g)}" aria-pressed="${(b.g || 'All') === g}">${esc(g)}</button>`).join('')}</div>` : ''}<div class="tiles ${BD.view}">${s.opts.map((o, i) => `<div class="flw"${s.groups && s.groups[b.g] && !s.groups[b.g].includes(i) ? ' hidden' : ''}><button class="fl" data-f="${i}" aria-label="Add ${esc(o[0])}">${face(o)}${esc(o[0])}${o[2] ? `<small class="num">${gbp(o[2])}</small>` : ''}</button><div class="mq" data-n="${i}" hidden><button data-less="${i}" aria-label="One fewer ${esc(o[0])}">−</button><output class="num"></output></div></div>`).join('')}</div>`
        : `${field('bm', s.max, s.label || 'Message', b.m)}<div class="ktools">${s.ideas.map(t => `<button class="tab" data-idea="${esc(t)}">${esc(t)}</button>`).join('')}</div>${s.note ? `<p>${esc(s.note)}</p>` : ''}`);
      B.scrollTop = 0; live(); if (s.k === 'fill') tiles(); $('h3', B).focus({ preventScroll: true });
    };
    const note = v => { b.m = v.replace(/\n{2,}/g, '\n').slice(0, cur().max); $('.cnt', d).textContent = `${b.m.length}/${cur().max}`; done = false; live(); };
    d.addEventListener('input', e => { if (e.target.id === 'bm') note(e.target.value); });
    d.addEventListener('click', e => {
      const g = s => e.target.closest(s), n = slots(b), L = step('fill')?.opts;
      if (g('[data-s]')) { b.s = +g('[data-s]').dataset.s; b.f = b.f.slice(0, slots(b)); done = false; $$('[data-s]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.s === b.s)); live(); }
      if (g('[data-p]')) { b.p[cur().id] = +g('[data-p]').dataset.p; done = false; $$('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === g('[data-p]'))); live(); }
      if (g('[data-idea]')) { $('#bm').value = g('[data-idea]').dataset.idea; note($('#bm').value); }
      if (g('[data-f]')) { if (b.f.length >= n) return foot('It’s full. Take one out to swap it.'); b.f.push(+g('[data-f]').dataset.f); done = false; live(); tiles(); }
      if (g('[data-gr]')) { b.g = g('[data-gr]').dataset.gr; const L = step('fill').groups[b.g]; B.querySelectorAll('[data-gr]').forEach(x => x.setAttribute('aria-pressed', x.dataset.gr === b.g)); B.querySelectorAll('.flw').forEach((x, i) => { x.hidden = !!L && !L.includes(i); }); }
      if (g('[data-less]')) { const i = +g('[data-less]').dataset.less; b.f.splice(b.f.lastIndexOf(i), 1); done = false; live(); tiles(); if (!b.f.includes(i)) $(`[data-f="${i}"]`, B).focus(); }
      if (g('[data-mix]')) { const P = step('fill').groups?.[b.g] || L.map((_, i) => i), k = P.length > 20 && P.length % 7 ? 7 : 1; for (let i = 0; b.f.length < n; i++) b.f.push(P[i * k % P.length]); done = false; live(); tiles(); }
      if (g('[data-clear]')) { b.f = []; done = false; live(); tiles(); }
    });
    $('#next').onclick = () => { const w = why(); if (w) { $('.hint', d).textContent = w; return; } if (at < ST.length - 1) { at++; draw(); } else { b.m = b.m.trim(); done = true; paint(); d.close(); } };
    $('#back').onclick = () => { at--; draw(); };
    const start = () => { if (done) at = 0; d.showModal(); draw(); };
    const paint = () => {
      const own = any() && (b.s >= 0); $('#stage').innerHTML = boxed(own && picks.every(s => b.p[s.id] !== undefined) || done ? b : BD.sample); $('#cap').textContent = done ? 'Yours' : own ? '' : 'An example';
      const least = step('size') ? Math.min(...step('size').opts.map(o => o[1] + each * o[2])) : (BD.base || 0) + picks.reduce((a, s) => a + Math.min(...s.opts.map(o => o[2] || 0)), 0); $('.info .price').textContent = S.ask ? '' : done ? gbp(total(b)) : 'From ' + gbp(least + (step('fill') && !BD.base && !step('size') ? (BD.n || 0) * Math.min(...step('fill').opts.map(o => o[2] || 0)) : 0));
      main.textContent = done ? `Add to ${BAG}${amt(total(b))}` : own ? 'Carry on' : BD.start;
      const pl = $('.pills'); pl.hidden = !done; pl.innerHTML = done ? `${parts(b).map(x => `<span>${esc(x[1])}</span>`).join('')}<button id="edit">Edit</button>` : ''; if (done) $('#edit').onclick = start;
    };
    d.addEventListener('close', paint); main.onclick = () => { if (!done) return start(); put({ b, n: 1 }); b = blank(); at = 0; done = false; paint(); };
    $('#acs').innerHTML = acs(); paint();
  }
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
})();
