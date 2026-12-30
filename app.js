/* جمرة — app.js
   كل الأسعار والأطباق في مكان واحد تحت. عدّل من هنا. */

const CATS = [
  { id: 'meat',    label: 'اللحوم',              short: 'اللحوم' },
  { id: 'chicken', label: 'الدجاج والمشويات',     short: 'الدجاج' },
  { id: 'lamma',   label: 'اللمّات',              short: 'اللمّات' },
  { id: 'mezze',   label: 'الشعبيات والإيدام',    short: 'الشعبيات' },
  { id: 'rice',    label: 'الرز والمقبلات',       short: 'المقبلات' },
  { id: 'sweet',   label: 'الحلو والمشروبات',     short: 'الحلو' }
];

/* p = [x,y على الشاشة الكبيرة, x,y على الموبايل] · s = [حجم كبير, حجم موبايل] */
const DISHES = [
  { id:'mandi-lamb', cat:'meat', name:'مندي لحم', img:'36949137',
    desc:'لحم ضاني على الرز البسمتي، مدفون على الطريقة اليمنية.',
    sizes:[['فردي',380],['وسط',720],['عائلي',1390]], p:[22,28,26,24], s:[1.15,1.0] },
  { id:'kabsa', cat:'meat', name:'كبسة لحم بلدي', img:'17650198',
    desc:'كبسة بالبهارات البلدية على عيش طازة، مع السلطة والدقوس.',
    sizes:[['وسط',640],['عائلي',1250]], p:[45,12,62,12], s:[.82,.7] },
  { id:'kebab', cat:'meat', name:'كباب لحم على الفحم', img:'15058850',
    desc:'لحم مفروم بلدي متبل، بيتشوي على الفحم وقت الطلب.',
    sizes:[['ربع',240],['نص',470],['كيلو',890]], p:[11,64,16,58], s:[.88,.78] },
  { id:'ribs', cat:'meat', name:'ريش ضاني', img:'12034465',
    desc:'ريش مشوية بالملح والفلفل، مع الخضار المشوي.',
    sizes:[['نص',430],['كيلو',840]], p:[47,56,80,42], s:[1.0,.72] },
  { id:'kofta', cat:'meat', name:'كفتة مشوية على الفحم', img:'31249587',
    desc:'كفتة لحم بلدي على السيخ، بتقدم مع الطحينة.',
    sizes:[['ربع',200],['نص',380],['كيلو',740]], p:[32,77,58,80], s:[.78,.72] },

  { id:'farah', cat:'chicken', name:'فرخة مشوية', img:'6107762',
    desc:'فرخة بلدي متبلة ليلة كاملة، مشوية على الفحم لحد ما وشها يحمر.',
    sizes:[['نص',210],['كامل',390]], p:[24,32,30,30], s:[1.12,1.05] },
  { id:'wings', cat:'chicken', name:'جوانح مشوية', img:'12365244',
    desc:'جوانح متبلة بالشطة والليمون، مشوية ومقرمشة.',
    sizes:[['طبق',180],['طبق كبير',340]], p:[46,18,72,16], s:[.85,.72] },
  { id:'mixed', cat:'chicken', name:'مشاوي مشكلة', img:'36734922',
    desc:'كباب وكفتة وشيش في طبق واحد، لللي بيحب يدوق من كل حاجة.',
    sizes:[['وسط',420],['كبير',780]], p:[44,66,66,72], s:[.95,.82] },

  { id:'lamma-jamra', cat:'lamma', name:'لمة جمرة', img:'33233599',
    desc:'سفرة كاملة: مشاوي مشكلة، رز، مقبلات، وعيش. بتتكفي ٤ لـ ٦ أفراد.',
    sizes:[['وسط',1150],['كبيرة',2100]], p:[26,30,30,28], s:[1.1,1.05] },
  { id:'mandi-family', cat:'lamma', name:'مندي العيلة', img:'17696654',
    desc:'لحم ودجاج على رز مندي واحد، مع الدقوس والسلطة.',
    sizes:[['وسط',980],['كبيرة',1850]], p:[48,62,70,68], s:[.95,.8] },
  { id:'safra-grill', cat:'lamma', name:'سفرة مشاوي', img:'29358864',
    desc:'كل المشاوي على طربيزة واحدة، مع الرز والمقبلات.',
    sizes:[['وسط',1450],['كبيرة',2600]], p:[14,70,20,70], s:[.8,.72] },

  { id:'hummus', cat:'mezze', name:'حمص بالطحينة', img:'6252676',
    desc:'حمص ناعم بالطحينة والليمون، مع زيت زيتون بلدي.',
    sizes:[['طبق',65]], p:[14,22,20,20], s:[.8,.72] },
  { id:'mezze-plate', cat:'mezze', name:'مقبلات مشكلة', img:'14930656',
    desc:'أربع أطباق صغيرة: حمص، بابا غنوج، طحينة، وسلطة.',
    sizes:[['طبق',140]], p:[38,16,60,14], s:[.8,.7] },
  { id:'fattoush', cat:'mezze', name:'سلطة فتوش', img:'36879177',
    desc:'خضار طازة وعيش محمص ودبس رمان.',
    sizes:[['طبق',70]], p:[24,60,26,58], s:[.95,.85] },
  { id:'warak', cat:'mezze', name:'ورق عنب', img:'31928140',
    desc:'ورق عنب ملفوف بالإيد، بالليمون وزيت الزيتون.',
    sizes:[['طبق',120]], p:[48,50,74,46], s:[.8,.7] },

  { id:'rice', cat:'rice', name:'رز بخاري', img:'10522937',
    desc:'رز بسمتي بالبهارات والزبيب، بيتقدم مع أي مشوي.',
    sizes:[['طبق',95]], p:[24,34,28,30], s:[1.05,.95] },
  { id:'bread', cat:'rice', name:'عيش بلدي طازج', img:'1117862',
    desc:'بيطلع من الفرن قبل السفرة، سلة عيش بلدي سخنة.',
    sizes:[['سلة',20]], p:[46,20,72,18], s:[.8,.7] },
  { id:'soup', cat:'rice', name:'شوربة عدس', img:'2960581',
    desc:'عدس أصفر بالكمون والليمون، سخنة على طول.',
    sizes:[['طبق',55]], p:[40,66,62,70], s:[.85,.75] },

  { id:'kunafa', cat:'sweet', name:'كنافة بالقشطة', img:'36691305',
    desc:'كنافة طازة بالقشطة البلدية، بتتحمر وقت الطلب.',
    sizes:[['قطعة',130],['صينية صغيرة',380]], p:[26,32,30,28], s:[1.1,1.0] },
  { id:'kunafa-pist', cat:'sweet', name:'كنافة بالفستق', img:'37163087',
    desc:'كنافة بالفستق الحلبي والعسل، تقيلة وحلوة.',
    sizes:[['قطعة',160],['صينية صغيرة',450]], p:[48,60,70,64], s:[.9,.78] },
  { id:'tea', cat:'sweet', name:'شاي بالنعناع', img:'39649566',
    desc:'شاي أسود بالنعناع الطازة، في كوباية سخنة.',
    sizes:[['كوباية',25],['براد',60]], p:[16,70,22,74], s:[.72,.68] }
];

const money = n => n.toLocaleString('en-US');
const byId = id => DISHES.find(d => d.id === id);
const catOf = id => CATS.find(c => c.id === id);

const state = { cat: 'meat', dish: null, size: 0, view: 'spread', order: [] };
const wide = () => window.matchMedia('(min-width:900px)').matches;

const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

/* ---------- الأقسام ---------- */
function buildCats() {
  const nav = $('#cats'); nav.innerHTML = '';
  const mnav = $('#menuCats'); mnav.innerHTML = '';

  const allBtn = el('button', 'mcat is-on', 'كل المنيو');
  allBtn.type = 'button'; allBtn.dataset.mcat = 'all';
  mnav.appendChild(allBtn);

  CATS.forEach(c => {
    const b = el('button', 'cat' + (c.id === state.cat ? ' is-on' : ''), c.label);
    b.type = 'button'; b.dataset.cat = c.id;
    b.setAttribute('aria-label', c.label);
    if (c.short) {
      b.innerHTML = '<span class="cat-long">' + c.label + '</span><span class="cat-short">' + c.short + '</span>';
    }
    b.addEventListener('click', () => { state.dish = null; state.size = 0; setCat(c.id); });
    nav.appendChild(b);

    const m = el('button', 'mcat', c.label);
    m.type = 'button'; m.dataset.mcat = c.id;
    m.addEventListener('click', () => filterMenu(c.id, m));
    mnav.appendChild(m);
  });
  allBtn.addEventListener('click', () => filterMenu('all', allBtn));
}

/* ---------- السفرة ---------- */
function setCat(id) {
  state.cat = id;
  document.querySelectorAll('.cat').forEach(b => b.classList.toggle('is-on', b.dataset.cat === id));
  drawPlates();
  paintRail();
}

function drawPlates() {
  const wrap = $('#plates');
  wrap.innerHTML = '';
  wrap.classList.toggle('has-focus', !!state.dish);

  DISHES.filter(d => d.cat === state.cat).forEach((d, i) => {
    const w = wide();
    const x = w ? d.p[0] : d.p[2];
    const y = w ? d.p[1] : d.p[3];
    const s = w ? d.s[0] : d.s[1];
    const b = el('button', 'plate');
    b.type = 'button';
    b.dataset.dish = d.id;
    b.style.cssText = `--x:${x}%;--y:${y}%;--s:${s};animation-delay:${i * 55}ms`;
    b.setAttribute('aria-label', `${d.name} — ${money(d.sizes[0][1])} جنيه`);
    b.innerHTML = `<img src="img/plates/${d.img}.jpg" alt="${d.name}" loading="${i < 4 ? 'eager' : 'lazy'}" width="700" height="700">`;
    b.addEventListener('click', () => focusDish(d.id));
    if (state.dish === d.id) b.classList.add('is-focus');
    if (state.dish && state.view === 'single' && state.dish !== d.id) b.classList.add('is-out');
    wrap.appendChild(b);
  });
  positionLight();
}

function markSolo() {
  document.querySelectorAll('.plate').forEach(p => {
    p.classList.toggle('is-solo', state.view === 'single' && p.dataset.dish === state.dish);
  });
}

function positionLight() {
  const l = $('#light');
  if (!state.dish) { document.querySelector('.stage').classList.remove('has-focus'); return; }
  const w = wide();
  const d = byId(state.dish);
  const solo = state.view === 'single';
  l.style.left = (solo ? (w ? 32 : 50) : (w ? d.p[0] : d.p[2])) + '%';
  l.style.top = (solo ? (w ? 47 : 46) : (w ? d.p[1] : d.p[3])) + '%';
  document.querySelector('.stage').classList.add('has-focus');
}

function focusDish(id) {
  state.dish = id; state.size = 0;
  document.querySelectorAll('.plate').forEach(p => {
    p.classList.toggle('is-focus', p.dataset.dish === id);
    p.classList.toggle('is-out', state.view === 'single' && p.dataset.dish !== id);
  });
  $('#plates').classList.add('has-focus');
  paintRail();
  markSolo();
  positionLight();
}

function paintRail() {
  const rail = $('#rail');
  const d = state.dish ? byId(state.dish) : null;
  const cat = catOf(state.cat);
  const n = DISHES.filter(x => x.cat === state.cat).length;

  if (!d) {
    rail.classList.add('is-idle');
    $('#railCat').textContent = 'المنيو';
    $('#railName').textContent = cat.label;
    $('#railDesc').textContent = n === 1 ? 'طبق واحد على السفرة. دوس عليه يطلع قدامك.' : `${n} أطباق على السفرة. دوس على اللي يعجبك يطلع قدامك.`;
    $('#priceNum').textContent = '—';
    $('#variants').innerHTML = '';
    return;
  }
  rail.classList.remove('is-idle');
  $('#railCat').textContent = cat.label;
  $('#railName').textContent = d.name;
  $('#railDesc').textContent = d.desc;
  $('#priceNum').textContent = money(d.sizes[state.size][1]);
  const v = $('#variants'); v.innerHTML = '';
  if (d.sizes.length > 1) {
    d.sizes.forEach(([label, price], i) => {
      const c = el('button', 'chip' + (i === state.size ? ' is-on' : ''), `${label} · ${money(price)}`);
      c.type = 'button';
      c.addEventListener('click', () => {
        state.size = i;
        paintRail();
        $('#priceNum').animate?.([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
      });
      v.appendChild(c);
    });
  }
}

/* ---------- الطلب ---------- */
function addToOrder() {
  if (!state.dish) return;
  const d = byId(state.dish), [label, price] = d.sizes[state.size];
  const line = state.order.find(o => o.id === d.id && o.size === label);
  if (line) line.qty++;
  else state.order.push({ id: d.id, name: d.name, img: d.img, size: label, price, qty: 1 });
  paintOrder();
  const btn = $('#addBtn');
  btn.classList.add('is-done');
  btn.querySelector('span').textContent = 'اتضاف للطلب';
  setTimeout(() => { btn.classList.remove('is-done'); btn.querySelector('span').textContent = 'ضيفه للطلب'; }, 1400);
}

const orderCount = () => state.order.reduce((a, o) => a + o.qty, 0);
const orderTotal = () => state.order.reduce((a, o) => a + o.qty * o.price, 0);

function paintOrder() {
  const pill = $('#orderPill');
  const c = orderCount(), t = orderTotal();
  pill.hidden = c === 0;
  $('#opCount').textContent = c;
  $('#opTotal').textContent = money(t) + ' جنيه';
  $('#cartTotal').textContent = money(t) + ' جنيه';
  const list = $('#cartList'); list.innerHTML = '';
  $('#cartEmpty').hidden = c > 0;
  state.order.forEach((o, i) => {
    const li = el('li');
    li.innerHTML = `
      <img src="img/thumbs/${o.img}.jpg" alt="" width="52" height="52">
      <div>
        <p class="ci-name">${o.name}</p>
        <p class="ci-meta">${o.size} · ${money(o.price)} جنيه</p>
        <div class="qty">
          <button type="button" data-act="minus" data-i="${i}" aria-label="قلل">−</button>
          <span>${o.qty}</span>
          <button type="button" data-act="plus" data-i="${i}" aria-label="زود">+</button>
        </div>
      </div>
      <p class="ci-price">${money(o.price * o.qty)}</p>`;
    list.appendChild(li);
  });
  list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    if (b.dataset.act === 'plus') state.order[i].qty++;
    else state.order[i].qty--;
    state.order = state.order.filter(o => o.qty > 0);
    paintOrder();
  }));
  const lines = state.order.map(o => `• ${o.name} (${o.size}) × ${o.qty} — ${money(o.price * o.qty)} جنيه`).join('\n');
  const msg = c ? `طلب من جمرة:\n${lines}\n\nالإجمالي: ${money(t)} جنيه` : 'مساء الخير، عايز أطلب من جمرة.';
  $('#waOrder').href = 'https://wa.me/201203974941?text=' + encodeURIComponent(msg);
}

function openDrawer(open) {
  $('#drawerWrap').hidden = !open;
  document.body.classList.toggle('cart-open', open);
  if (open) { paintOrder(); $('#closeDrawer').focus(); }
}

/* ---------- المنيو ---------- */
function filterMenu(cat, btn) {
  document.querySelectorAll('.mcat').forEach(b => b.classList.toggle('is-on', b === btn));
  const list = cat === 'all' ? DISHES : DISHES.filter(d => d.cat === cat);
  const grid = $('#menuGrid'); grid.innerHTML = '';
  list.forEach(d => {
    const card = el('article', 'card');
    card.innerHTML = `
      <div class="card-img"><img src="img/thumbs/${d.img}.jpg" alt="${d.name}" loading="lazy" width="300" height="300"></div>
      <div class="card-body">
        <h3 class="card-name">${d.name}</h3>
        <p class="card-desc">${d.desc}</p>
        <div class="card-foot">
          <p class="card-price">${money(d.sizes[0][1])}<small>جنيه</small></p>
          <button class="card-add" type="button">ضيفه</button>
        </div>
      </div>`;
    card.querySelector('.card-add').addEventListener('click', e => {
      state.cat = d.cat; state.dish = d.id; state.size = 0;
      document.querySelectorAll('.cat').forEach(b => b.classList.toggle('is-on', b.dataset.cat === d.cat));
      drawPlates(); paintRail();
      addToOrder();
      e.target.textContent = 'اتضاف ✓';
      setTimeout(() => { e.target.textContent = 'ضيفه'; }, 1400);
    });
    grid.appendChild(card);
  });
}

/* ---------- تشغيل ---------- */
buildCats();
drawPlates();
paintRail();
paintOrder();
filterMenu('all', document.querySelector('.mcat'));

$('#addBtn').addEventListener('click', addToOrder);
$('#orderPill').addEventListener('click', () => openDrawer(true));
$('#closeDrawer').addEventListener('click', () => openDrawer(false));
$('#scrim').addEventListener('click', () => openDrawer(false));
$('#clearCart').addEventListener('click', () => { state.order = []; paintOrder(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') openDrawer(false); });

document.querySelectorAll('.pill').forEach(p => p.addEventListener('click', () => {
  state.view = p.dataset.view;
  document.querySelectorAll('.pill').forEach(x => x.classList.toggle('is-on', x === p));
  if (state.view === 'single' && !state.dish) {
    state.dish = DISHES.filter(d => d.cat === state.cat)[0].id;
    paintRail();
  }
  document.querySelectorAll('.plate').forEach(pl => {
    pl.classList.toggle('is-out', state.view === 'single' && pl.dataset.dish !== state.dish);
  });
  markSolo();
  positionLight();
}));

let rt;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { drawPlates(); }, 180);
});

$('#year').textContent = new Date().getFullYear();

/* روابط مباشرة: index.html?d=mandi-lamb&v=1 */
const qs = new URLSearchParams(location.search);
if (qs.get('cat') && catOf(qs.get('cat'))) state.cat = qs.get('cat');
if (qs.get('d') && byId(qs.get('d'))) { state.dish = qs.get('d'); state.cat = byId(qs.get('d')).cat; state.size = +(qs.get('v') || 0); }
if (state.dish) { document.querySelectorAll('.cat').forEach(b => b.classList.toggle('is-on', b.dataset.cat === state.cat)); drawPlates(); paintRail(); }
if (qs.get('order') === '1') {
  ['mandi-lamb', 'fattoush', 'tea'].forEach(id => { const d = byId(id); state.order.push({ id: d.id, name: d.name, img: d.img, size: d.sizes[0][0], price: d.sizes[0][1], qty: 1 }); });
  paintOrder();
}
if (qs.get('cart') === '1') openDrawer(true);

/* زرار واتساب يختفي لما نسيب السفرة (عشان ميتغطّاش على الكروت) */
{
  const fab = document.querySelector('.wa-fab');
  const hero = document.querySelector('.stage');
  if (fab && hero) {
    const upd = () => fab.classList.toggle('is-away', hero.getBoundingClientRect().bottom < 140);
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
  }
}
