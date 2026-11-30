import { toJalaali, toGregorian, isValidJalaaliDate } from './jalaali.js';
const out = document.querySelector('#calendar-state');
document.querySelector('#check-date')?.addEventListener('click', () => {
  const y = Number(document.querySelector('#jy').value),
    m = Number(document.querySelector('#jm').value),
    d = Number(document.querySelector('#jd').value);
  if (!isValidJalaaliDate(y, m, d)) {
    out.textContent = 'این تاریخ شمسی معتبر نیست.';
    return;
  }
  const g = toGregorian(y, m, d);
  out.textContent = 'تاریخ میلادی: ' + [g.gy, g.gm, g.gd].join('/');
});
const today = toJalaali(2026, 11, 30);
document.querySelector('#fixed-date').textContent =
  new Intl.NumberFormat('fa-IR', { useGrouping: false }).format(today.jy) +
  '/' +
  today.jm.toLocaleString('fa-IR') +
  '/' +
  today.jd.toLocaleString('fa-IR');
