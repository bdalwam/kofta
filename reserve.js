/* جمرة — reserve.js */
const $ = s => document.querySelector(s);
const form = $('#bookForm');
const err = $('#formErr');

const today = new Date();
const pad2 = n => String(n).padStart(2, '0');
const AR_DAYS = ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const daySel = $('#fDay'), monSel = $('#fMonth'), yearSel = $('#fYear');

for (let d = 1; d <= 31; d++) daySel.add(new Option(pad2(d), d));
AR_MONTHS.forEach((m, i) => monSel.add(new Option(m, i + 1)));
[today.getFullYear(), today.getFullYear() + 1].forEach(y => yearSel.add(new Option(y, y)));

const tmr = new Date(today.getTime() + 86400000);
daySel.value = tmr.getDate();
monSel.value = tmr.getMonth() + 1;
yearSel.value = tmr.getFullYear();

const daysIn = (y, m) => new Date(y, m, 0).getDate();

function syncDate() {
  const max = daysIn(+yearSel.value, +monSel.value);
  if (+daySel.value > max) daySel.value = max;
  [...daySel.options].forEach(o => { o.hidden = +o.value > max; });
  const y = +yearSel.value, m = +monSel.value, d = +daySel.value;
  const dt = new Date(y, m - 1, d, 12);
  $('#dateHint').textContent = AR_DAYS[dt.getDay()] + ' ' + d + ' ' + AR_MONTHS[m - 1] + ' ' + y;
  return pad2(d) + '/' + pad2(m) + '/' + y;
}

[daySel, monSel, yearSel].forEach(el => el.addEventListener('change', syncDate));
syncDate();

const fab = document.querySelector('.wa-fab');
if (fab) {
  const hero = document.querySelector('.reserve');
  const upd = () => fab.classList.toggle('is-away', hero.getBoundingClientRect().bottom < 140);
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value.trim();
  const phone = $('#fPhone').value.trim();
  if (name.length < 2 || phone.replace(/\D/g, '').length < 10) {
    err.hidden = false;
    (!name ? $('#fName') : $('#fPhone')).focus();
    return;
  }
  err.hidden = true;
  const lines = [
    'حجز في جمرة:',
    '• الاسم: ' + name,
    '• الموبايل: ' + phone,
    '• التاريخ: ' + syncDate(),
    '• الميعاد: ' + $('#fTime').value,
    '• عدد الأفراد: ' + $('#fGuests').value
  ];
  const note = $('#fNote').value.trim();
  if (note) lines.push('• ملاحظات: ' + note);
  window.open('https://wa.me/201203974941?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  const btn = form.querySelector('.btn-primary');
  btn.textContent = 'فتحنا واتساب — ابعت الرسالة وهنأكدلك';
});

$('#year').textContent = new Date().getFullYear();
