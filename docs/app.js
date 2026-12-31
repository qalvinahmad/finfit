// Isi program: lib/models/workout_program.dart, ProfessionalPrograms.fourWeekHypertrophy
const T = {
  en: { week: 'Week', rest: 'Rest', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], long: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], n: (n) => `${n} exercises`,
    names: ['Chest and triceps', 'Back and biceps', 'Legs', 'Shoulders and abs', 'Full body'],
    focus: ['Learn the movements. Clean form first, heavy weight later.', 'Add 2 to 5 percent to the bar and keep the form.', 'Add a set to each exercise, with slower, controlled reps.', 'Test your heaviest lifts for three days, then rest for four.'] },
  id: { week: 'Minggu', rest: 'Libur', days: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], long: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], n: (n) => `${n} latihan`,
    names: ['Dada dan trisep', 'Punggung dan bisep', 'Kaki', 'Bahu dan perut', 'Seluruh tubuh'],
    focus: ['Kuasai gerakannya. Bentuk yang benar dulu, beban berat nanti.', 'Tambah beban 2 sampai 5 persen dan jaga bentuk gerakan.', 'Tambah satu set tiap latihan, dengan gerakan lebih pelan dan terkendali.', 'Uji beban terberat selama tiga hari, lalu istirahat empat hari.'] },
};
const DAYS = [
  ['#C2160C', ['Barbell bench press', 'Incline dumbbell press', 'Dumbbell fly', 'Tricep dips', 'Tricep pushdown', 'Overhead tricep extension']],
  ['#0F5FA8', ['Deadlift', 'Pull-up', 'Barbell row', 'Seated cable row', 'Barbell curl', 'Hammer curl']],
  ['#A85400', ['Barbell squat', 'Leg press', 'Lunges', 'Romanian deadlift', 'Leg curl', 'Calf raise']],
  ['#7A1FA0', ['Overhead press', 'Lateral raise', 'Front raise', 'Rear delt fly', 'Face pull', 'Plank', 'Hanging leg raise', 'Russian twist']],
  ['#1E6E33', ['Power clean', 'Renegade row', 'Goblet squat', 'Kettlebell swing', 'Mountain climber', 'Burpees']],
];
const TRAINING = [5, 5, 5, 3];
const $ = (id) => document.getElementById(id);
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
let lang = 'en', week = 0, day = 0;
try { lang = localStorage.getItem('lang') || (/^(id|in)\b/i.test(navigator.language) ? 'id' : 'en'); } catch { /* penyimpanan diblokir */ }

function draw() {
  const t = T[lang], focused = document.activeElement?.dataset?.k;
  $('weeks').replaceChildren(...T.en.focus.map((_, i) => { const b = el('button', { type: 'button', onclick: () => { week = i; if (day >= TRAINING[i]) day = 0; draw(); } }, `${t.week} ${i + 1}`); b.dataset.k = `w${i}`; b.setAttribute('aria-pressed', i === week); return b; }));
  $('barbell').replaceChildren(...t.days.map((d, i) => {
    if (i >= TRAINING[week]) return el('span', { className: 'rest', title: d }, `${d}`, el('br'), t.rest);
    const b = el('button', { type: 'button', className: 'plate', onclick: () => { day = i; draw(); } }, el('b', {}, d), el('span', {}, String(DAYS[i][1].length)));
    b.dataset.k = `d${i}`; b.style.setProperty('--n', DAYS[i][1].length); b.style.setProperty('--c', DAYS[i][0]);
    b.setAttribute('aria-pressed', i === day); b.setAttribute('aria-label', `${t.long[i]}, ${t.names[i]}, ${t.n(DAYS[i][1].length)}`); return b;
  }));
  $('day').replaceChildren(el('div', {}, el('h3', {}, t.names[day]), el('p', {}, t.focus[week])), el('ul', { lang: 'en' }, ...DAYS[day][1].map((x) => el('li', {}, x))));
  if (focused) document.querySelector(`[data-k="${focused}"]`)?.focus();
}
const title = { en: document.title, id: 'FinFit: latihan seminggu, sudah terpasang' };
function setLang(next) {
  lang = next; document.documentElement.lang = lang; document.title = title[lang];
  for (const [attr, key] of [['id', null], ['idLabel', 'aria-label'], ['idAlt', 'alt']]) {
    for (const e of document.querySelectorAll(`[data-${attr.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}]`)) {
      const save = `en${attr}`; e.dataset[save] ??= key ? e.getAttribute(key) : e.textContent;
      const v = lang === 'id' ? e.dataset[attr] : e.dataset[save];
      if (key) e.setAttribute(key, v); else e.textContent = v;
    }
  }
  const b = $('lang'); b.textContent = lang === 'id' ? 'EN' : 'ID'; b.lang = lang === 'id' ? 'en' : 'id'; b.setAttribute('aria-label', lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
  draw();
}
$('lang').onclick = () => { setLang(lang === 'id' ? 'en' : 'id'); try { localStorage.setItem('lang', lang); } catch { /* penyimpanan diblokir */ } };
const wipe = $('wipe'), range = wipe.querySelector('input');
range.oninput = () => wipe.style.setProperty('--x', `calc(24px + (100% - 48px) * ${range.value / 100})`);
setLang(lang);
