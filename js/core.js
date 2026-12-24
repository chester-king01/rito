// Rito: ma'lumot va hisob-kitob. Bu fayl ekranga (DOM) tegmaydi.
(function (root) {
  "use strict";
  const KEY = "rito.v1";
  const LISTS = ["tasks", "habits", "goals", "foods", "meals", "workouts"];
  const R = {};

  R.WD = ["Ya", "Du", "Se", "Cho", "Pa", "Ju", "Sha"];
  R.WDL = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  R.MON = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

  /* ---------- sana va vaqt ---------- */
  const p2 = (n) => String(n).padStart(2, "0");
  R.iso = (d) => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  R.parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  R.today = () => R.iso(new Date());
  R.addDays = (s, n) => { const d = R.parse(s); d.setDate(d.getDate() + n); return R.iso(d); };
  R.weekday = (s) => R.parse(s).getDay();
  R.dateText = (s) => { const d = R.parse(s); return d.getDate() + "-" + R.MON[d.getMonth()]; };
  R.lastDays = (end, n) => Array.from({ length: n }, (_, i) => R.addDays(end, i - n + 1));
  R.mins = (t) => { if (!t) return null; const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  R.hm = (m) => { m = ((m % 1440) + 1440) % 1440; return p2(Math.floor(m / 60)) + ":" + p2(m % 60); };
  R.durText = (m) => {
    const h = Math.floor(m / 60), r = m % 60;
    return [h ? h + " soat" : "", r || !h ? r + " daqiqa" : ""].filter(Boolean).join(" ");
  };
  // Uyqu yarim tundan o'tishi mumkin: 23:00 dan 07:00 gacha = 8 soat
  R.sleepMins = (from, to) => {
    if (!from || !to) return null;
    return (R.mins(to) - R.mins(from) + 1440) % 1440;
  };
  // Kun chegarasi daqiqada. Uxlash vaqti yarim tundan keyin bo'lsa, 1440 qo'shiladi.
  R.dayBounds = (st) => {
    const a = R.mins(st.settings.wake); let b = R.mins(st.settings.sleep);
    if (b <= a) b += 1440;
    return [a, b];
  };

  /* ---------- holat ---------- */
  R.defaults = () => ({
    v: 1,
    settings: { theme: "dark", wake: "07:00", sleep: "23:00", kcal: 2200, water: 8, steps: 8000, sleepHours: 8, remind: -1 },
    tasks: [], habits: [], goals: [], foods: [], meals: [], workouts: [],
    days: {}, deleted: {}
  });

  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
  // Fayldan yoki xotiradan kelgan ma'lumotni tekshiradi. Rito nusxasi bo'lmasa, xato beradi.
  R.normalize = (raw) => {
    if (!isObj(raw) || raw.v !== 1) throw new Error("Bu Rito zaxira nusxasi emas");
    const s = R.defaults();
    if (isObj(raw.settings)) for (const k in s.settings) {
      if (typeof raw.settings[k] === typeof s.settings[k]) s.settings[k] = raw.settings[k];
    }
    if (isObj(raw.settings) && typeof raw.settings.u === "number") s.settings.u = raw.settings.u;
    const time = /^([01]\d|2[0-3]):[0-5]\d$/;
    for (const k of ["wake", "sleep"]) if (!time.test(s.settings[k])) s.settings[k] = R.defaults().settings[k];
    for (const l of LISTS) if (Array.isArray(raw[l])) s[l] = raw[l].filter((x) => isObj(x) && typeof x.id === "string");
    s.habits.forEach((h) => { if (!isObj(h.log)) h.log = {}; if (!Array.isArray(h.days)) h.days = [0, 1, 2, 3, 4, 5, 6]; });
    s.goals.forEach((g) => { if (!Array.isArray(g.steps)) g.steps = []; });
    if (isObj(raw.days)) for (const d in raw.days) if (/^\d{4}-\d\d-\d\d$/.test(d) && isObj(raw.days[d])) s.days[d] = raw.days[d];
    if (isObj(raw.deleted)) s.deleted = raw.deleted;
    return s;
  };
  R.load = () => {
    const t = localStorage.getItem(KEY);
    if (!t) return R.defaults();
    try { return R.normalize(JSON.parse(t)); }
    catch (e) {
      // Buzilgan ma'lumot ustidan yozib yubormaslik uchun nusxasi alohida saqlanadi
      localStorage.setItem(KEY + ".buzilgan", t);
      return R.defaults();
    }
  };
  R.save = (st) => localStorage.setItem(KEY, JSON.stringify(st));
  R.KEY = KEY;

  let seq = 0;
  R.uid = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 7);
  R.put = (st, list, obj) => {
    obj.u = Date.now();
    if (!obj.id) obj.id = R.uid();
    const i = st[list].findIndex((x) => x.id === obj.id);
    if (i < 0) st[list].push(obj); else st[list][i] = Object.assign({}, st[list][i], obj);
    return obj.id;
  };
  R.remove = (st, list, id) => {
    st[list] = st[list].filter((x) => x.id !== id);
    st.deleted[id] = Date.now();
  };
  R.get = (st, list, id) => st[list].find((x) => x.id === id);
  R.day = (st, date) => st.days[date] || {};
  // t: har bir maydon qachon o'zgargani. Bir qurilmada suv, boshqasida uyqu yozilsa, ikkalasi ham saqlanadi.
  R.setDay = (st, date, patch) => {
    const old = st.days[date] || {}, u = Date.now(), t = {};
    for (const k in old) if (k !== "u" && k !== "t") t[k] = fieldTime(old, k);
    for (const k in patch) t[k] = u;
    st.days[date] = Object.assign({}, old, patch, { u, t });
  };
  const fieldTime = (day, k) => +(isObj(day.t) && day.t[k]) || +day.u || 0;

  /* ---------- ikki qurilmani birlashtirish ---------- */
  // Har bir yozuvning yangirog'i qoladi. O'chirilgandan keyin tahrirlangan yozuv saqlanadi.
  R.merge = (first, second) => {
    const copy = (x) => R.normalize(JSON.parse(JSON.stringify(x)));
    const a = copy(first), b = copy(second), out = R.defaults(), ts = (x) => +x.u || 0;
    for (const src of [a, b]) for (const id in src.deleted) out.deleted[id] = Math.max(out.deleted[id] || 0, +src.deleted[id] || 0);
    const join = (x, y, both) => {
      const m = new Map(x.map((i) => [i.id, i]));
      y.forEach((i) => { const o = m.get(i.id); m.set(i.id, o ? both(o, i) : i); });
      return [...m.values()].filter((i) => {
        if (!(i.id in out.deleted)) return true;
        if (out.deleted[i.id] >= ts(i)) return false;
        delete out.deleted[i.id]; return true;
      });
    };
    const newer = (x, y) => ts(y) > ts(x) ? y : x;
    const pair = {
      habits: (x, y) => {
        const log = {}, logU = {}, X = isObj(x.logU) ? x.logU : {}, Y = isObj(y.logU) ? y.logU : {};
        for (const d of [...new Set([x.log, y.log, X, Y].flatMap(Object.keys))].sort()) {
          const p = +X[d] || 0, q = +Y[d] || 0;
          if (p > q ? x.log[d] : q > p ? y.log[d] : x.log[d] || y.log[d]) log[d] = 1;
          if (p || q) logU[d] = Math.max(p, q);
        }
        return Object.assign({}, newer(x, y), { log, logU });
      },
      goals: (x, y) => { const w = newer(x, y), l = w === x ? y : x; return Object.assign({}, w, { steps: join(w.steps, l.steps, newer) }); }
    };
    for (const l of LISTS) out[l] = join(a[l], b[l], pair[l] || newer);
    for (const d of new Set([...Object.keys(a.days), ...Object.keys(b.days)])) {
      const x = a.days[d] || {}, y = b.days[d] || {}, r = { u: Math.max(ts(x), ts(y)), t: {} };
      for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) {
        if (k === "u" || k === "t") continue;
        const w = !(k in x) ? y : !(k in y) ? x : fieldTime(y, k) > fieldTime(x, k) ? y : x;
        r[k] = w[k]; r.t[k] = fieldTime(w, k);
      }
      out.days[d] = r;
    }
    const untouched = !a.settings.u && JSON.stringify(a.settings) === JSON.stringify(out.settings);
    out.settings = ts(b.settings) > ts(a.settings) || untouched ? b.settings : a.settings;
    return out;
  };

  /* ---------- kirish ---------- */
  // Xato bo'lsa [maydon, matn], hammasi joyida bo'lsa null
  R.passError = (p, again) => !p && !again ? null : p.length < 6 ? ["parol", "Parol kamida 6 belgidan iborat bo'lsin."] : p !== again ? ["parol2", "Parollar bir xil emas."] : null;
  R.signupError = (v) => !v.ism ? ["ism", "Ismingizni yozing."] : !["erkak", "ayol"].includes(v.jins) ? ["jins", "Jinsingizni tanlang."] : R.passError(v.parol, v.parol2) || (v.rozi ? null : ["rozi", "Davom etish uchun shartlarga rozilik belgisini qo'ying."]);
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  const stretch = async (p, salt, n) => {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(p), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: n }, k, 256));
  };
  // Parolning o'zi saqlanmaydi, faqat tuz bilan hisoblangan izi
  R.passNew = async (p, n) => { n = n || 600000; const tuz = hex(crypto.getRandomValues(new Uint8Array(16))); return { tuz, n, iz: await stretch(p, tuz, n) }; };
  R.passOk = async (p, o) => !!o && await stretch(p, o.tuz, o.n) === o.iz;

  /* ---------- odatlar ---------- */
  R.habitOn = (h, date) => h.days.includes(R.weekday(date)) && (!h.start || date >= h.start);
  R.toggleHabit = (h, date) => {
    if (h.log[date]) delete h.log[date]; else h.log[date] = 1;
    h.u = Date.now(); h.logU = Object.assign({}, h.logU, { [date]: h.u });
  };
  // Ketma-ket bajarilgan kunlar. Bugun hali bajarilmagan bo'lsa, hisob uzilmaydi.
  R.streak = (h, today) => {
    let n = 0, d = today;
    if (!h.days.length) return 0;
    if (!h.log[d]) d = R.addDays(d, -1);
    for (let i = 0; i < 3660; i++, d = R.addDays(d, -1)) {
      if (h.log[d]) { n++; continue; }
      if (h.days.includes(R.weekday(d))) break;
    }
    return n;
  };

  /* ---------- maqsadlar ---------- */
  R.goalPct = (g) => g.steps.length ? Math.round(g.steps.filter((s) => s.done).length / g.steps.length * 100) : 0;
  R.findStep = (st, stepId) => {
    for (const g of st.goals) { const s = g.steps.find((x) => x.id === stepId); if (s) return { goal: g, step: s }; }
    return null;
  };
  // Ish va unga bog'langan bosqich birga belgilanadi
  R.setTaskDone = (st, id, done) => {
    const t = R.get(st, "tasks", id); if (!t) return;
    t.done = done; t.u = Date.now();
    const f = t.stepId && R.findStep(st, t.stepId);
    if (f) { f.step.done = done; f.step.u = f.goal.u = Date.now(); }
  };
  R.setStepDone = (st, stepId, done) => {
    const f = R.findStep(st, stepId); if (!f) return;
    f.step.done = done; f.step.u = f.goal.u = Date.now();
    st.tasks.forEach((t) => { if (t.stepId === stepId) { t.done = done; t.u = Date.now(); } });
  };

  /* ---------- kun ---------- */
  R.dayItems = (st, date) => {
    const out = [];
    st.tasks.forEach((t) => { if (t.date === date) out.push({ kind: "task", id: t.id, title: t.title, start: R.mins(t.start), dur: t.dur || 0, done: !!t.done, sub: t.cat || "" }); });
    st.habits.forEach((h) => { if (R.habitOn(h, date)) out.push({ kind: h.type === "ish" ? "work" : "habit", id: h.id, title: h.title, start: R.mins(h.time), dur: h.dur || 0, done: !!h.log[date], sub: h.type === "ish" ? "Doimiy ish" : "Odat" }); });
    st.meals.forEach((m) => { if (m.date === date) out.push({ kind: "meal", id: m.id, title: m.name, start: R.mins(m.time), dur: 0, done: true, sub: m.slot + " · " + R.mealKcal(m) + " kkal" }); });
    st.workouts.forEach((w) => { if (w.date === date) out.push({ kind: "sport", id: w.id, title: w.type, start: R.mins(w.time), dur: w.min || 0, done: true, sub: "Mashg'ulot" }); });
    return out.sort((a, b) => (a.start === null) - (b.start === null) || a.start - b.start || b.dur - a.dur);
  };
  // Vaqtli ishlar orasiga bo'sh vaqtlarni qo'yadi. now berilsa, o'tib ketgan bo'sh vaqt ko'rsatilmaydi.
  R.withGaps = (items, from, to, now, min) => {
    min = min || 30;
    const out = []; let end = Math.max(from, now === null || now === undefined ? from : now);
    const gap = (a, b) => { if (b - a >= min) out.push({ kind: "gap", start: a, dur: b - a }); };
    let busy = -1;
    for (const it of items) {
      gap(end, Math.min(it.start, to));
      out.push(Object.assign({}, it, { clash: it.dur > 0 && it.start < busy }));
      if (it.dur > 0) busy = Math.max(busy, it.start + it.dur);
      end = Math.max(end, it.start + it.dur);
    }
    gap(end, to);
    return out;
  };
  // Kun natijasi: faqat reja va odatlar, yozib qo'yilgan ovqat va sport kirmaydi
  R.dayScore = (st, date) => {
    const it = R.dayItems(st, date).filter((x) => x.kind === "task" || x.kind === "habit" || x.kind === "work");
    const done = it.filter((x) => x.done).length;
    return { total: it.length, done, pct: it.length ? Math.round(done / it.length * 100) : null };
  };
  R.overdue = (st, today) => st.tasks.filter((t) => t.date < today && !t.done).sort((a, b) => a.date < b.date ? -1 : 1);

  /* ---------- eslatma ---------- */
  // (from, to] oralig'ida eslatilishi kerak bo'lgan ishlar, vaqtlar millisekundda. lead: necha daqiqa oldin.
  R.due = (st, from, to, lead) => {
    const out = [], L = lead * 60000, end = R.iso(new Date(to + L));
    for (let d = R.iso(new Date(from)); d <= end; d = R.addDays(d, 1)) R.dayItems(st, d).forEach((i) => {
      if (i.done || i.start === null || !["task", "habit", "work"].includes(i.kind)) return;
      const x = R.parse(d); x.setMinutes(i.start);
      const at = x.getTime(); let when = at - L;
      // Ish eslatma vaqti o'tgandan keyin yozilgan bo'lsa, boshlanishida eslatiladi
      if (i.kind === "task" && R.get(st, "tasks", i.id).u > when) when = at;
      if (when > from && when <= to) out.push(Object.assign({ date: d, at }, i));
    });
    return out;
  };

  /* ---------- ovqat ---------- */
  R.mealKcal = (m) => Math.round((+m.kcal || 0) * (+m.qty || 1));
  R.dayKcal = (st, date) => st.meals.filter((m) => m.date === date).reduce((a, m) => a + R.mealKcal(m), 0);
  R.plain = (s) => String(s).toLowerCase().replace(/['`ʻʼ‘’]/g, "");
  R.searchFoods = (all, q) => {
    q = R.plain(q).trim();
    if (!q) return all.slice();
    const a = [], b = [];
    all.forEach((f) => { const n = R.plain(f.name); if (n.startsWith(q)) a.push(f); else if (n.includes(q)) b.push(f); });
    return a.concat(b);
  };

  /* ---------- hisobot ---------- */
  R.series = (st, dates) => ({
    done: dates.map((d) => R.dayScore(st, d).pct),
    kcal: dates.map((d) => R.dayKcal(st, d) || null),
    water: dates.map((d) => R.day(st, d).water || null),
    sleep: dates.map((d) => { const x = R.day(st, d), m = R.sleepMins(x.sleepFrom, x.sleepTo); return m ? Math.round(m / 6) / 10 : null; }),
    steps: dates.map((d) => R.day(st, d).steps || null),
    sport: dates.map((d) => st.workouts.filter((w) => w.date === d).reduce((a, w) => a + (w.min || 0), 0) || null),
    weight: dates.map((d) => R.day(st, d).weight || null)
  });
  // O'rtacha faqat yozilgan kunlar bo'yicha
  R.avg = (a) => { const v = a.filter((x) => x !== null); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : null; };

  root.Rito = R;
})(typeof window === "undefined" ? globalThis : window);
