// Rito: ekranlar. Hisob-kitob core.js da.
(function () {
  "use strict";
  const R = window.Rito, Art = window.RitoArt, Gate = window.RitoGate, $ = (s, el) => (el || document).querySelector(s);
  let S = R.load();
  // Zumrad va mis uslubi tungi ko'rinishga mo'ljallangan: eski sozlama bir marta tungiga o'tadi
  try { if (!localStorage.getItem("rito.uslub3")) { S.settings.theme = "dark"; if (localStorage.getItem(R.KEY)) R.save(S); localStorage.setItem("rito.uslub3", "1"); } } catch (e) { /* xotira yopiq */ }
  const ui = { tab: "today", date: R.today(), range: 7 };
  const SLOTS = ["Nonushta", "Tushlik", "Kechki ovqat", "Tamaddi"];
  const CATS = ["Ish", "O'qish", "Oila", "Shaxsiy", "Uy ishlari"];
  const SPORTS = ["Yugurish", "Piyoda yurish", "Badantarbiya", "Kuch mashqlari", "Futbol", "Suzish", "Velosiped", "Yoga"];
  const MOODS = ["Yomon", "Past", "O'rtacha", "Yaxshi", "A'lo"];

  const QUOTES = ["Tartib erkinlik beradi.", "Kichik qadamlar, har kuni.", "Bugungi odat, ertangi hayot.", "Shoshilma, lekin to'xtama.", "Kuningni tuzsang, kun seniki.", "Avval muhimi, keyin shoshilinchi.", "Dam olish ham rejaning bir qismi."];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => String(Math.round(n * 10) / 10).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, (m, a, i, str) => str.includes(",") && i > str.indexOf(",") ? "" : "\u00a0");
  const svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    today: svg('<path d="M3 17a9 9 0 0 1 18 0"/><path d="M2 21h20"/><circle cx="12" cy="8" r="2" fill="currentColor"/>'),
    plan: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),
    food: svg('<path d="M3 11h18a9 9 0 0 1-6 8.5V21H9v-1.5A9 9 0 0 1 3 11z"/><path d="M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>'),
    health: svg('<path d="M12 20S3.5 15 3.5 8.8A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.500 15 12 20 12 20z"/>'),
    report: svg('<path d="M5 20v-7M12 20V5M19 20v-10"/>'),
    gear: svg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'),
    check: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    left: svg('<path d="M15 5l-7 7 7 7"/>'), right: svg('<path d="M9 5l7 7-7 7"/>'),
    edit: svg('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'),
    list: svg('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.500" cy="6" r="1"/><circle cx="4.500" cy="12" r="1"/><circle cx="4.500" cy="18" r="1"/>'),
    drop: svg('<path d="M12 3.500s6.500 6.700 6.500 11a6.500 6.500 0 0 1-13 0c0-4.300 6.500-11 6.500-11z"/>'),
    moon: svg('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>'),
    rise: svg('<path d="M7 16a5 5 0 0 1 10 0M3 16h1M20 16h1M12 5v3M5.500 9.500l1.400 1.400M18.500 9.500l-1.400 1.400M4 20h16"/>'),
    cup: svg('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8.500 3v2.500M12.500 3v2.500"/>'),
    sport: svg('<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>'),
    step: svg('<path d="M4 18l5-6 4 3 7-9M15 6h5v5"/>'),
    smile: svg('<circle cx="12" cy="12" r="9"/><path d="M9 9.500v.500M15 9.500v.500M8 14q4 4 8 0"/>'),
    repeat: svg('<path d="M4 11a7 7 0 0 1 12-4l3 3M19 5v5h-5M20 13a7 7 0 0 1-12 4l-3-3M5 19v-5h5"/>'),
    bag: svg('<rect x="3.500" y="8" width="17" height="11.500" rx="2.500"/><path d="M9 8V6.500A1.500 1.500 0 0 1 10.500 5h3A1.500 1.500 0 0 1 15 6.500V8M3.500 13h17"/>'),
    scale: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10a5.500 5.500 0 0 1 8 0l-2.500 2.500h-3zM12 9.500l1-1.500"/>')
  };
  // Karta sarlavhasi: ikonka va nom
  const ttl = (icon, text) => `<h2 class="ttl"><span class="chip">${I[icon]}</span><b>${text}</b></h2>`;
  const TABS = [["today", "Bugun"], ["plan", "Reja"], ["food", "Ovqat"], ["health", "Salomatlik"], ["report", "Hisobot"]];

  /* ---------- saqlash ---------- */
  const save = () => {
    try { R.save(S); return true; }
    catch (e) { toast("Saqlab bo'lmadi: qurilma xotirasi to'lgan yoki yopiq."); return false; }
  };
  const commit = (msg) => { if (save() && msg) toast(msg); render(); };
  let toastT;
  function toast(msg, undo, ms) {
    const t = $("#toast"); t.textContent = "";
    const s = document.createElement("span"); s.textContent = msg; t.append(s);
    if (undo) { const b = document.createElement("button"); b.textContent = "Qaytarish"; b.onclick = () => { undo(); t.className = ""; }; t.append(b); }
    t.className = "on"; clearTimeout(toastT); toastT = setTimeout(() => { t.className = ""; }, ms || (undo ? 7000 : 3000));
  }
  function removeWithUndo(list, id, msg) {
    const old = R.get(S, list, id); if (!old) return;
    R.remove(S, list, id); commit();
    toast(msg, () => { delete S.deleted[id]; R.put(S, list, old); commit(); });
  }
  function theme() {
    const t = S.settings.theme, dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }

  /* ---------- umumiy qismlar ---------- */
  const nowMin = () => { const d = new Date(); let m = d.getHours() * 60 + d.getMinutes(); return m; };
  const dayTitle = (d) => { const t = R.today(); return d === t ? "Bugun" : d === R.addDays(t, -1) ? "Kecha" : d === R.addDays(t, 1) ? "Ertaga" : R.WDL[R.weekday(d)]; };
  const head = (title, sub) => `<div class="head"><div><h1>${esc(title)}</h1>${sub ? `<p class="soft">${esc(sub)}</p>` : ""}</div><button class="icon phone-only" data-act="settings" aria-label="Sozlamalar">${I.gear}</button></div>`;
  const check = (act, id, on, label) => `<button class="check" data-act="${act}" data-id="${esc(id)}" data-k="${act}${esc(id)}" aria-pressed="${!!on}" aria-label="${esc(label)}">${I.check}</button>`;
  function weekStrip() {
    const wd = (R.weekday(ui.date) + 6) % 7, mon = R.addDays(ui.date, -wd), t = R.today();
    let h = `<div class="week"><button class="icon" data-act="shift" data-n="-7" data-k="w-" aria-label="Oldingi hafta">${I.left}</button>`;
    for (let i = 0; i < 7; i++) { const d = R.addDays(mon, i), sc = R.dayScore(S, d); h += `<button class="d num ${d === t ? "now" : ""}" data-act="date" data-d="${d}" data-k="d${i}" aria-pressed="${d === ui.date}" aria-label="${R.WDL[R.weekday(d)]}, ${R.dateText(d)}${d === t ? ", bugun" : ""}${sc.total ? `, ${sc.total} tadan ${sc.done} tasi bajarildi` : ""}">${R.WD[R.weekday(d)]}<b>${R.parse(d).getDate()}</b><i class="${sc.total ? "" : "none"}"><i style="width:${sc.pct || 0}%"></i></i></button>`; }
    return h + `<button class="icon" data-act="shift" data-n="7" data-k="w+" aria-label="Keyingi hafta">${I.right}</button></div>`;
  }

  /* ---------- Bugun ---------- */
  function arc(items) {
    const [a, b] = R.dayBounds(S), today = ui.date === R.today();
    const T = (m) => Math.min(1, Math.max(0, (m - a) / (b - a)));
    let g = `<g fill="none" stroke-width="11"><path d="${Art.path(0, 1)}" stroke="#06251c" stroke-opacity=".2"/>`;
    items.forEach((i) => {
      if (i.start >= b || i.start + i.dur < a) return;
      const t0 = Math.min(T(i.start), .99), t1 = Math.min(1, Math.max(T(i.start + i.dur), t0 + .01));
      g += `<path d="${Art.path(t0, t1)}" stroke="${i.done ? "#07382b" : "#fff4ea"}"/>`;
      if (t0 > 0) g += `<path d="${Art.notch(t0)}" stroke="#c9936d" stroke-width="2"/>`;
    });
    g += "</g>";
    const sc = R.dayScore(S, ui.date);
    let top = "", big = "", mode = "day", rest = items;
    if (today) {
      const c = nowMin(); let n = c; if (n < a && n + 1440 <= b) n += 1440;
      mode = c < 360 || c >= 1200 ? "night" : c >= 1020 ? "evening" : "day";
      const cur = items.filter((i) => !i.done && i.dur && i.start <= n && n < i.start + i.dur).pop();
      const next = items.find((i) => !i.done && i.start > n);
      rest = items.filter((i) => !i.done && i.start > n && (cur || i !== next));
      if (cur) { top = `Hozir, ${R.hm(cur.start + cur.dur)} gacha`; big = cur.title; }
      else if (next) { top = `Keyingisi ${R.hm(next.start)} da`; big = next.title; }
      else if (n >= b || n < a) { top = R.hm(n); big = "Dam olish vaqti"; }
      else { top = `Yana ${R.durText(b - n)}`; big = "Vaqtingiz bo'sh"; }
      if (n >= a && n <= b) { const [x, y] = Art.point(T(n)); g += `<circle cx="${x}" cy="${y}" r="16" fill="#06251c" opacity=".22"/><circle cx="${x}" cy="${y}" r="10" fill="#07382b" stroke="#fff4ea" stroke-width="3"/>`; }
    } else {
      top = R.dateText(ui.date); big = sc.total ? (sc.done === sc.total ? "Hammasi bajarildi" : `${sc.total} ta reja`) : "Reja yo'q";
    }
    rest = rest.slice(0, 3);
    return `<section class="hero metal ${rest.length ? "has-next" : ""}" aria-label="Kun holati"><div><p class="small num">${esc(top)}</p><strong>${esc(big)}</strong>${sc.total ? `<p class="small score">${sc.total} tadan ${sc.done} tasi bajarildi</p><div class="bar"><i style="width:${sc.pct}%"></i></div>` : "<i class=\"dash\"></i>"}<div class="ends num"><span title="Uyg'onish">${I.rise}<span class="sr">Uyg'onish</span><b>${S.settings.wake}</b></span><span title="Uyqu">${I.moon}<span class="sr">Uyqu</span><b>${S.settings.sleep}</b></span></div></div>${rest.length ? `<div class="next"><p class="small">${today ? "Keyin" : "Rejada"}</p>${rest.map((i) => `<p><span class="num">${R.hm(i.start)}</span><b>${esc(i.title)}</b></p>`).join("")}</div>` : ""}${Art.window(mode, g)}</section>`;
  }
  function monthCard() {
    const d = R.parse(ui.date), first = R.iso(new Date(d.getFullYear(), d.getMonth(), 1)), t = R.today();
    const from = R.addDays(first, -((R.weekday(first) + 6) % 7)), days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const cells = Math.ceil(((R.weekday(first) + 6) % 7 + days) / 7) * 7, name = R.MON[d.getMonth()], busy = new Set(S.tasks.map((x) => x.date));
    return `<section class="card desk-only"><div class="head"><h2>${name[0].toUpperCase() + name.slice(1)} ${d.getFullYear()}</h2><div style="display:flex"><button class="icon" data-act="month" data-n="-1" data-k="m-" aria-label="Oldingi oy">${I.left}</button><button class="icon" data-act="month" data-n="1" data-k="m+" aria-label="Keyingi oy">${I.right}</button></div></div><div class="month num">${[1, 2, 3, 4, 5, 6, 0].map((x) => `<span>${R.WD[x]}</span>`).join("")}${Array.from({ length: cells }, (_, i) => { const x = R.addDays(from, i); return `<button data-act="date" data-d="${x}" data-k="c${x}" class="${x === t ? "now" : ""} ${x.slice(0, 7) === ui.date.slice(0, 7) ? "" : "out"}" aria-pressed="${x === ui.date}" aria-label="${R.dateText(x)}">${R.parse(x).getDate()}${busy.has(x) ? "<i></i>" : ""}</button>`; }).join("")}</div></section>`;
  }
  const quoteCard = () => `<section class="card quote emerald"><p>${esc(QUOTES[Math.round(R.parse(ui.date) / 864e5) % QUOTES.length])}</p>${Art.sprig()}</section>`;
  const canCheck = (k) => k === "task" || k === "habit" || k === "work";
  function row(i) {
    const c = canCheck(i.kind);
    return `<div class="row k-${i.kind} ${i.done ? "done" : ""} ${c ? "can" : ""}"><span class="t num">${R.hm(i.start)}</span><i></i>
      <button class="body" data-act="edit" data-kind="${i.kind}" data-id="${esc(i.id)}"><h3>${esc(i.title)}</h3><span>${esc([i.sub, i.dur ? R.durText(i.dur) : ""].filter(Boolean).join(" · "))}</span>${i.clash ? '<span class="warn">Oldingi ish bilan ustma-ust</span>' : ""}</button>
      ${c ? check(i.kind === "task" ? "task" : "habit", i.id, i.done, i.title + " bajarildi") : ""}</div>`;
  }
  function timeline(items) {
    const [a, b] = R.dayBounds(S), today = ui.date === R.today(), past = ui.date < R.today();
    const now = today ? nowMin() : null;
    const list = past ? items : R.withGaps(items, a, b, now);
    let h = "", marked = !today;
    const mark = () => { marked = true; h += `<div class="nowline num">Hozir ${R.hm(now)}</div>`; };
    list.forEach((i) => {
      if (!marked && i.start >= now) mark();
      h += i.kind === "gap" ? `<button class="gap num" data-act="addTask" data-t="${R.hm(i.start)}"><span>${R.hm(i.start)} dan ${R.durText(i.dur)} bo'sh</span><b>${I.plus}<span>Qo'shish</span></b></button>` : row(i);
    });
    if (!marked) mark();
    return h;
  }
  function vToday() {
    const all = R.dayItems(S, ui.date), timed = all.filter((i) => i.start !== null), free = all.filter((i) => i.start === null);
    const od = ui.date === R.today() ? R.overdue(S, ui.date) : [];
    const kcal = R.dayKcal(S, ui.date), D = R.day(S, ui.date);
    const fresh = !S.tasks.length && !S.habits.length && !S.goals.length;
    const me = Gate.read().ism; return head(dayTitle(ui.date), (me ? `Salom, ${me} · ` : "") + R.WDL[R.weekday(ui.date)] + ", " + R.dateText(ui.date)) + weekStrip() + arc(timed) + `<div class="cols"><div>
      ${fresh ? `<section class="card deco">${Art.rays()}<h2>Birinchi kuningizni tuzing</h2><p class="empty">Quyidagi bo'sh vaqtni bosib ish qo'shing yoki uchta tayyor odatdan boshlang: ertalabki badantarbiya, kitob o'qish, ertangi kunni rejalash.</p><button class="btn main" data-act="starter">Tayyor odatlarni qo'shish</button></section>` : ""}
      ${od.length ? `<section class="card"><div class="head"><h2>Bajarilmay qolgan</h2><button class="btn mini" data-act="pullAll">Hammasini bugunga</button></div>${od.slice(0, 5).map((t) => `<div class="line k-task"><button class="grow" data-act="edit" data-kind="task" data-id="${esc(t.id)}">${esc(t.title)}<span>${R.dateText(t.date)}</span></button>${check("task", t.id, false, t.title + " bajarildi")}</div>`).join("")}${od.length > 5 ? `<p class="hint">Yana ${od.length - 5} ta</p>` : ""}</section>` : ""}
      <section class="card">${ttl("clock", "Kun jadvali")}${timeline(timed) || '<p class="empty">Bu kunga vaqtli ish yozilmagan.</p>'}</section></div>
      <div>${monthCard()}<section class="card paper"><div class="head">${ttl("list", "Vaqti belgilanmagan")}<button class="btn mini" data-act="addTask" data-t="">Qo'shish</button></div>
      ${free.map((i) => `<div class="line k-${i.kind} ${i.done ? "done" : ""}"><button class="grow" data-act="edit" data-kind="${i.kind}" data-id="${esc(i.id)}">${esc(i.title)}</button>${canCheck(i.kind) ? check(i.kind === "task" ? "task" : "habit", i.id, i.done, i.title + " bajarildi") : ""}</div>`).join("") || '<p class="empty">Soati muhim bo\'lmagan ishlar shu yerda turadi.</p>'}</section>
      ${waterCard(D)}
      <section class="card k-meal metal"><div class="head">${ttl("food", "Ovqat")}<button class="btn mini" data-act="addMeal">Yozish</button></div>${kcalLine(kcal)}</section>${quoteCard()}</div></div>`;
  }
  const kcalLine = (k) => { const g = S.settings.kcal; return `<p class="big num">${num(k)} <small>/ ${num(g)} kkal</small></p><div class="bar" style="margin-top:12px"><i style="width:${Math.min(100, k / g * 100)}%"></i></div><p class="hint">${k > g ? `Me'yordan ${num(k - g)} kkal ko'p` : `Yana ${num(g - k)} kkal`}</p>`; };
  function waterCard(D) {
    const w = D.water || 0, n = Math.max(S.settings.water, w);
    let h = ""; for (let i = 1; i <= n; i++) h += `<button data-act="water" data-n="${i}" data-k="water${i}" aria-pressed="${i <= w}" aria-label="${i}-stakan"><svg viewBox="0 0 24 28" aria-hidden="true">${i <= w ? '<path class="w" d="M4.700 9.500q3.600-2 7.300 0t7.300 0L17.800 25H6.200z"/>' : ""}<path d="M3.500 3.500h17L18.300 23.300a2.500 2.500 0 0 1-2.500 2.200H8.200a2.500 2.500 0 0 1-2.500-2.200z"/></svg></button>`;
    return `<section class="card k-habit"><div class="head">${ttl("drop", "Suv")}<p class="soft num">${w} / ${S.settings.water} stakan</p></div><div class="glasses">${h}<button data-act="water" data-n="${w + 1}" data-k="water+" data-more="1" aria-label="Yana bir stakan" ${w < n ? "hidden" : ""}>${I.plus}</button></div></section>`;
  }

  /* ---------- Reja ---------- */
  const daysText = (d) => d.length === 7 ? "Har kuni" : [1, 2, 3, 4, 5, 6, 0].filter((x) => d.includes(x)).map((x) => R.WD[x]).join(", ");
  function habitCard(h) {
    const t = R.today(), s = R.streak(h, t), work = h.type === "ish";
    return `<div class="card k-${work ? "work" : "habit"}"><div class="head"><div><h3>${esc(h.title)}</h3><p class="soft small num">${daysText(h.days)}${h.time ? " · " + h.time : ""}${h.dur ? " · " + R.durText(h.dur) : ""}</p></div><button class="icon" data-act="edit" data-kind="habit" data-id="${esc(h.id)}" aria-label="${esc(h.title)}: tahrirlash">${I.edit}</button></div>
      <p class="small"><span class="tag ${s ? "" : "off"}">${s ? `<b class="num">${s}</b> marta ketma-ket` : "Bugundan boshlang"}</span></p>
      <div class="dots">${R.lastDays(t, 7).map((d) => `<button data-act="habit" data-id="${esc(h.id)}" data-d="${d}" data-k="h${esc(h.id)}${d}" aria-pressed="${!!h.log[d]}" ${R.habitOn(h, d) || h.log[d] ? "" : "disabled"} aria-label="${R.dateText(d)}">${d === t ? "<b>" + R.WD[R.weekday(d)] + "</b>" : R.WD[R.weekday(d)]}</button>`).join("")}</div></div>`;
  }
  function goalCard(g) {
    const p = R.goalPct(g), left = g.due ? Math.round((R.parse(g.due) - R.parse(R.today())) / 864e5) : null;
    return `<section class="card"><div class="head"><div class="ring num" style="--p:${p}" role="img" aria-label="${p}% bajarildi"><b>${p}%</b></div><div class="grow"><h3>${esc(g.title)}</h3><p class="soft small num">${g.due ? `${R.dateText(g.due)}${p === 100 ? "" : left < 0 ? ", muddati o'tgan" : left === 0 ? ", bugun oxirgi kun" : `, ${left} kun qoldi`}` : "Muddatsiz"}</p></div><button class="icon" data-act="editGoal" data-id="${esc(g.id)}" aria-label="${esc(g.title)}: tahrirlash">${I.edit}</button></div>
      ${g.why ? `<p class="soft" style="margin-bottom:12px;overflow-wrap:anywhere">${esc(g.why)}</p>` : ""}
      ${g.steps.map((s) => {
        const t = S.tasks.filter((x) => x.stepId === s.id).pop();
        return `<div class="line ${s.done ? "done" : ""}">${check("step", s.id, s.done, s.title + " bajarildi")}<div class="grow">${esc(s.title)}</div>${s.done ? "" : t ? `<button class="btn mini num" data-act="edit" data-kind="task" data-id="${esc(t.id)}">${R.dateText(t.date)}</button>` : `<button class="btn mini" data-act="planStep" data-id="${esc(s.id)}">Kunga qo'yish</button>`}<button class="icon" data-act="delStep" data-id="${esc(s.id)}" aria-label="${esc(s.title)}: o'chirish">${I.x}</button></div>`;
      }).join("")}
      <form class="inline" data-form="step" data-id="${esc(g.id)}"><input name="t" data-k="st${esc(g.id)}" maxlength="120" placeholder="Yangi bosqich" aria-label="Yangi bosqich"><button class="btn">Qo'shish</button></form></section>`;
  }
  function vPlan() {
    const hs = S.habits.filter((h) => h.type !== "ish"), ws = S.habits.filter((h) => h.type === "ish");
    const sec = (t, act, body, empty) => `<div class="head" style="margin-top:24px"><h2>${t}</h2><button class="btn mini" data-act="${act}">Qo'shish</button></div>${body ? `<div class="grid">${body}</div>` : `<p class="empty">${empty}</p>`}`;
    return head("Reja", "Maqsad, odat va doimiy ishlar")
      + (S.goals.length || S.habits.length ? "" : `<section class="card deco metal" style="display:grid;align-items:center">${Art.rays()}<p style="font:600 21px/1.3 var(--display)">Kichik qadamlar katta maqsadga olib boradi.</p></section>`)
      + sec("Maqsadlar", "addGoal", S.goals.map(goalCard).join(""), "Katta maqsadni bosqichlarga bo'ling, har bosqichni aniq kunga qo'ying.")
      + sec("Odatlar", "addHabit", hs.map(habitCard).join(""), "Har kuni yoki tanlangan kunlari takrorlanadigan kichik ish.")
      + sec("Doimiy ishlar", "addWork", ws.map(habitCard).join(""), "Dars, ish vaqti kabi haftada takrorlanadigan ishlar. Jadvalga o'zi tushadi.");
  }

  /* ---------- Ovqat ---------- */
  function vFood() {
    const ms = S.meals.filter((m) => m.date === ui.date), k = R.dayKcal(S, ui.date);
    return head("Ovqat", dayTitle(ui.date) + ", " + R.dateText(ui.date)) + weekStrip() + `<div class="cols"><div>${SLOTS.map((s) => {
      const l = ms.filter((m) => m.slot === s).sort((a, b) => (a.time || "") < (b.time || "") ? -1 : 1), sum = l.reduce((a, m) => a + R.mealKcal(m), 0);
      return `<section class="card k-meal"><div class="head">${ttl(["cup", "sun", "moon", "food"][SLOTS.indexOf(s)], s)}<div class="btns" style="align-items:center">${sum ? `<span class="soft num">${num(sum)} kkal</span>` : ""}<button class="btn mini" data-act="addMeal" data-slot="${s}" aria-label="${s}: qo'shish">Qo'shish</button></div></div>${l.map((m) => `<div class="line"><button class="grow" data-act="edit" data-kind="meal" data-id="${esc(m.id)}">${esc(m.name)}<span class="num">${[m.time, m.qty !== 1 ? num(m.qty) + " porsiya" : ""].filter(Boolean).join(" · ")}</span></button><b class="num">${num(R.mealKcal(m))}</b></div>`).join("") || '<p class="empty slot">Hali yozilmagan.</p>'}</section>`;
    }).join("")}</div><div><section class="card k-meal deco metal">${Art.sprig()}<div style="margin-bottom:12px">${ttl("food", "Kun bo'yicha")}</div>${kcalLine(k)}<p class="hint">Kaloriyalar taxminiy. Me'yorni sozlamalarda o'zingizga moslang.</p></section>${waterCard(R.day(S, ui.date))}</div></div>`;
  }

  /* ---------- Salomatlik ---------- */
  const sleepText = (D) => { const m = R.sleepMins(D.sleepFrom, D.sleepTo); if (!m) return "Yotgan va turgan vaqtingizni kiriting."; const d = m - S.settings.sleepHours * 60; return `${R.durText(m)}. ` + (d >= 0 ? "Me'yor bajarildi." : `Me'yordan ${R.durText(-d)} kam.`); };
  const stepsText = (D) => { const s = D.steps || 0, g = S.settings.steps; return s >= g ? "Me'yor bajarildi." : `Me'yorgacha ${num(g - s)} qadam.`; };
  const sleepPct = (D) => Math.min(100, (R.sleepMins(D.sleepFrom, D.sleepTo) || 0) / (S.settings.sleepHours * .6));
  const stepsPct = (D) => Math.min(100, (D.steps || 0) / S.settings.steps * 100);
  function vHealth() {
    const D = R.day(S, ui.date), ws = S.workouts.filter((w) => w.date === ui.date);
    const face = (i) => svg(`<circle cx="12" cy="12" r="9"/><path d="M9 9.500v.500M15 9.500v.500M8 ${[17, 16, 15, 14.5, 14][i]}Q12 ${[12, 14, 15, 18, 20][i]} 16 ${[17, 16, 15, 14.5, 14][i]}"/>`);
    const inp = (k, l, type, extra) => `<div><label for="i-${k}">${l}</label><input id="i-${k}" data-day="${k}" type="${type}" value="${esc(D[k] || "")}" ${extra || ""}></div>`;
    return head("Salomatlik", dayTitle(ui.date) + ", " + R.dateText(ui.date)) + weekStrip() + `<div class="cols even"><div>
      <section class="card k-sleep">${ttl("moon", "Uyqu")}<p class="soft small" style="margin:6px 0 12px">Shu kun tongida tugagan uyqu</p><div class="pair">${inp("sleepFrom", "Yotdim", "time")}${inp("sleepTo", "Turdim", "time")}</div><div class="bar" style="margin-top:16px"><i id="sleepBar" style="width:${sleepPct(D)}%"></i></div><p class="hint" id="sleepOut" aria-live="polite">${sleepText(D)}</p></section>
      <section class="card k-task"><div style="margin-bottom:12px">${ttl("step", "Tana")}</div><div class="pair">${inp("steps", "Qadamlar", "number", 'inputmode="numeric" min="0" max="200000" step="1"')}${inp("weight", "Vazn, kg", "number", 'inputmode="decimal" min="1" max="500" step="0.1"')}</div><div class="bar" style="margin-top:16px"><i id="stepsBar" style="width:${stepsPct(D)}%"></i></div><p class="hint" id="stepsOut" aria-live="polite">${stepsText(D)}</p></section>
      </div><div>
      <section class="card k-sport"><div class="head">${ttl("sport", "Mashg'ulot")}<button class="btn mini" data-act="addSport">Qo'shish</button></div>${ws.map((w) => `<div class="line"><button class="grow" data-act="edit" data-kind="sport" data-id="${esc(w.id)}">${esc(w.type)}<span class="num">${esc(w.time || "")}</span></button><b class="num">${R.durText(w.min)}</b></div>`).join("") || '<p class="empty">Bu kunda mashg\'ulot yozilmagan. 10 daqiqalik yurish ham hisob.</p>'}</section>
      <section class="card">${ttl("smile", "Kayfiyat")}<div class="moods">${MOODS.map((m, i) => `<button data-act="mood" data-n="${i + 1}" data-k="mood${i}" aria-pressed="${D.mood === i + 1}">${face(i)}${esc(m)}</button>`).join("")}</div></section>
      ${waterCard(D)}</div></div>`;
  }

  /* ---------- Hisobot ---------- */
  function chart(title, vals, dates, o) {
    const v = vals.filter((x) => x !== null), avg = R.avg(vals);
    if (!v.length) return `<section class="card ${o.k}">${ttl(o.i, title)}<p class="empty" style="padding:10px 0 0">Bu davrda yozuv yo'q.</p></section>`;
    let lo = 0, hi = o.max || Math.max(...v, o.goal || 0) * 1.05;
    if (o.dots) { lo = Math.min(...v); hi = Math.max(...v); const pad = Math.max(1, (hi - lo) * .15); lo -= pad; hi += pad; }
    const pos = (x) => (x - lo) / (hi - lo) * 100, last = v[v.length - 1];
    const lab = (d, x) => `${R.dateText(d)}: ${x === null ? "yozuv yo'q" : num(x) + o.unit}`;
    return `<section class="card ${o.k}">${ttl(o.i, title)}<p class="big num" style="margin-top:14px">${num(o.dots ? last : avg >= 100 ? Math.round(avg) : avg)}<small>${o.unit} ${o.dots ? "oxirgi" : "o'rtacha"}${o.goal ? `, me'yor ${num(o.goal)}` : ""}</small></p>
      <div class="chart ${o.dots ? "dotted" : ""}">${o.goal ? `<div class="goal" style="bottom:${pos(o.goal)}%"></div>` : ""}${o.dots ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${vals.map((x, i) => x === null ? "" : `${(i + .5) / vals.length * 100},${100 - pos(x)}`).filter(Boolean).join(" ")}"/></svg>` : ""}${dates.map((d, i) => `<button type="button" data-tip="${esc(lab(d, vals[i]))}" aria-label="${esc(lab(d, vals[i]))}" ${ui.range > 7 ? 'tabindex="-1"' : ""}>${vals[i] === null ? "" : `<i style="${o.dots ? "bottom" : "height"}:${pos(vals[i])}%"></i>`}</button>`).join("")}</div>
      <div class="xs num ${ui.range > 7 ? "ends2" : ""}">${ui.range > 7 ? `<span>${R.dateText(dates[0])}</span><span>${R.dateText(dates[dates.length - 1])}</span>` : dates.map((d) => `<span>${R.WD[R.weekday(d)]}</span>`).join("")}</div></section>`;
  }
  function vReport() {
    const dates = R.lastDays(R.today(), ui.range), x = R.series(S, dates), g = S.settings;
    const cols = [["Reja, %", x.done], ["Kkal", x.kcal], ["Suv", x.water], ["Uyqu, soat", x.sleep], ["Qadam", x.steps], ["Sport, daq.", x.sport], ["Vazn", x.weight]];
    return `<div class="head"><div><h1>Hisobot</h1><p class="soft">O'rtacha faqat yozuv bor kunlardan olinadi</p></div><button class="icon phone-only" data-act="settings" aria-label="Sozlamalar">${I.gear}</button></div>
      <div class="seg" style="margin-bottom:16px">${[7, 30].map((n) => `<button data-act="range" data-n="${n}" data-k="r${n}" aria-pressed="${ui.range === n}">${n} kun</button>`).join("")}</div><div class="grid">`
      + chart("Bajarilgan rejalar", x.done, dates, { unit: "%", max: 100, i: "list", k: "k-task" }) + chart("Uyqu", x.sleep, dates, { unit: " soat", goal: g.sleepHours, i: "moon", k: "k-sleep" })
      + chart("Kaloriya", x.kcal, dates, { unit: " kkal", goal: g.kcal, i: "food", k: "k-meal" }) + chart("Suv", x.water, dates, { unit: " stakan", goal: g.water, i: "drop", k: "k-habit" })
      + chart("Qadamlar", x.steps, dates, { unit: "", goal: g.steps, i: "step", k: "k-task" }) + chart("Mashg'ulot", x.sport, dates, { unit: " daqiqa", i: "sport", k: "k-sport" })
      + chart("Vazn", x.weight, dates, { unit: " kg", dots: true, i: "scale", k: "k-task" })
      + `</div><details class="card"><summary>Jadval ko'rinishi</summary><div class="scroll"><table class="num"><thead><tr><th scope="col">Kun</th>${cols.map((c) => `<th scope="col">${c[0]}</th>`).join("")}</tr></thead><tbody>${dates.slice().reverse().map((d, r) => `<tr><th scope="row">${R.dateText(d)}</th>${cols.map((c) => { const q = c[1][dates.length - 1 - r]; return `<td>${q === null ? "–" : num(q)}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div></details>`;
  }

  /* ---------- chizish ---------- */
  // Sarlavhalarda to'g'ri tutuq belgisi: o‘, g‘ va ma’no. Saqlangan matn o'zgarmaydi.
  const quotes = (el) => el.querySelectorAll("h1, h2, .ttl b, .hero strong, .quote p").forEach((x) => { if (!x.children.length) x.textContent = x.textContent.replace(/([og])'/gi, "$1\u2018").replace(/'/g, "\u2019"); });
  const VIEWS = { today: vToday, plan: vPlan, food: vFood, health: vHealth, report: vReport };
  function render() {
    const a = document.activeElement, k = a && (a.dataset.k || a.id), inMain = a && $("#main").contains(a);
    theme();
    $("#nav").innerHTML = `<div class="logo">${Art.mark()}Rito</div><button class="btn main side-only" data-act="add">${I.plus.replace("<svg", '<svg style="width:20px;height:20px"')}Qo'shish</button>`
      + TABS.map(([t, l]) => `<button class="tab" data-act="tab" data-t="${t}" data-k="tab-${t}" ${ui.tab === t ? 'aria-current="page"' : ""}><span class="tile t-${t}">${I[t]}</span><span>${l}</span></button>`).join("")
      + `<button class="tab side-only end" data-act="settings"><span class="tile t-set">${I.gear}</span><span>Sozlamalar</span></button>`;
    $("#main").innerHTML = VIEWS[ui.tab]();
    quotes($("#main"));
    if (k && !$("#sheet").open) { const n = document.querySelector(`[data-k="${CSS.escape(k)}"]`) || document.getElementById(k); if (n) n.focus({ preventScroll: true }); else if (inMain) $("#main").focus({ preventScroll: true }); }
  }

  /* ---------- oynalar ---------- */
  const sheet = $("#sheet");
  let submit = null;
  function field(f) {
    const id = "f-" + f.n, v = f.v == null ? "" : f.v, at = `id="${id}" name="${f.n}" ${f.req ? "required" : ""} ${f.x || ""}`;
    let c;
    if (f.t === "select") c = `<select ${at}>${f.o.map((o) => { const [val, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}" ${String(val) === String(v) ? "selected" : ""}>${esc(l)}</option>`; }).join("")}</select>`;
    else if (f.t === "area") c = `<textarea ${at}>${esc(v)}</textarea>`;
    else if (f.t === "days") return `<div role="group" aria-labelledby="${id}"><span class="lab" id="${id}">${f.l}</span><div class="days">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<label><input type="checkbox" name="${f.n}" value="${d}" aria-label="${R.WDL[d]}" ${v.includes(d) ? "checked" : ""}><span>${R.WD[d]}</span></label>`).join("")}</div></div>`;
    else c = `<input type="${f.t || "text"}" value="${esc(v)}" ${at} ${f.t ? "" : 'maxlength="120" autocomplete="off"'}>`;
    return `<div class="${f.half ? "half" : ""}"><label for="${id}">${f.l}</label>${c}${f.after || ""}${f.h ? `<p class="hint">${f.h}</p>` : ""}</div>`;
  }
  function openSheet(o) {
    submit = o.save || null;
    sheet.innerHTML = o.html ? `<div class="pad"><div class="head"><h2 id="sheetTitle">${o.title}</h2><button class="icon" data-act="close" aria-label="Yopish">${I.x}</button></div>${o.html}</div>`
      : `<form data-form="sheet"><div class="head"><h2 id="sheetTitle">${o.title}</h2><button type="button" class="icon" data-act="close" aria-label="Yopish">${I.x}</button></div><div class="fields">${o.fields.map(field).join("")}</div><p class="err" role="alert"></p><div class="btns"><button class="btn main" style="flex:1">Saqlash</button>${o.del ? `<button type="button" class="btn bad" data-act="del" data-list="${o.del[0]}" data-id="${esc(o.del[1])}">O'chirish</button>` : ""}</div>${o.foot || ""}</form>`;
    quotes(sheet);
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    const first = $("input:not([type=checkbox])", sheet); if (first && o.focus) first.focus(); 
  }
  const close = () => { if (sheet.open) sheet.close(); };
  const formVals = (f) => { const d = new FormData(f), o = {}; for (const [k, v] of d) if (k !== "days") o[k] = typeof v === "string" ? v.trim() : v; if ($("[name=days]", f)) o.days = d.getAll("days").map(Number); return o; };
  const minutes = (v) => Math.max(0, Math.min(1440, Math.round(+v || 0)));

  function taskForm(t) {
    const isNew = !t.id, steps = [["", "Bog'lanmagan"]];
    S.goals.forEach((g) => g.steps.forEach((s) => { if (!s.done || s.id === t.stepId) steps.push([s.id, g.title + ": " + s.title]); }));
    openSheet({
      title: isNew ? "Yangi ish" : "Ishni tahrirlash", focus: isNew, del: isNew ? null : ["tasks", t.id],
      fields: [{ n: "title", l: "Nima qilasiz?", v: t.title, req: 1 }, { n: "date", l: "Kun", t: "date", v: t.date || ui.date, req: 1, half: 1 }, { n: "start", l: "Boshlanishi", t: "time", v: t.start, half: 1 },
        { n: "dur", l: "Davomi, daqiqa", t: "number", v: t.dur == null ? 30 : t.dur, x: 'min="0" max="1440" inputmode="numeric"', half: 1 }, { n: "cat", l: "Turi", t: "select", o: CATS, v: t.cat || "Ish", half: 1 },
        ...(steps.length > 1 ? [{ n: "stepId", l: "Maqsad bosqichi", t: "select", o: steps, v: t.stepId || "" }] : []), { n: "note", l: "Izoh", t: "area", v: t.note }],
      save: (v) => { v.dur = minutes(v.dur); R.put(S, "tasks", Object.assign({ done: false }, t, v)); if (ui.tab === "today") ui.date = v.date; commit("Saqlandi"); }
    });
  }
  function habitForm(h) {
    const isNew = !h.id;
    openSheet({
      title: isNew ? (h.type === "ish" ? "Yangi doimiy ish" : "Yangi odat") : "Tahrirlash", focus: isNew, del: isNew ? null : ["habits", h.id],
      fields: [{ n: "title", l: "Nomi", v: h.title, req: 1 }, { n: "days", l: "Qaysi kunlari", t: "days", v: h.days || [0, 1, 2, 3, 4, 5, 6] }, { n: "time", l: "Boshlanishi", t: "time", v: h.time, half: 1 },
        { n: "dur", l: "Davomi, daqiqa", t: "number", v: h.dur == null ? (h.type === "ish" ? 60 : 15) : h.dur, x: 'min="0" max="1440" inputmode="numeric"', half: 1 }, { n: "type", l: "Turi", t: "select", o: [["odat", "Odat"], ["ish", "Doimiy ish"]], v: h.type || "odat" }],
      save: (v) => { if (!v.days.length) return "Kamida bitta kunni tanlang."; v.dur = minutes(v.dur); R.put(S, "habits", Object.assign({ log: {}, start: R.today() }, h, v)); commit("Saqlandi"); }
    });
  }
  function goalForm(g) {
    const isNew = !g.id;
    openSheet({
      title: isNew ? "Yangi maqsad" : "Maqsadni tahrirlash", focus: isNew, del: isNew ? null : ["goals", g.id],
      fields: [{ n: "title", l: "Maqsad", v: g.title, req: 1 }, { n: "why", l: "Nega muhim?", t: "area", v: g.why }, { n: "due", l: "Muddat", t: "date", v: g.due },
        ...(isNew ? [{ n: "steps", l: "Bosqichlar", t: "area", h: "Har qatorga bittadan. Keyin ham qo'shish mumkin." }] : [])],
      save: (v) => { if (isNew) v.steps = (v.steps || "").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => ({ id: R.uid(), title: s.slice(0, 120), done: false })); R.put(S, "goals", Object.assign({}, g, v)); ui.tab = "plan"; commit("Saqlandi"); }
    });
  }
  const allFoods = () => S.foods.concat(window.RITO_FOODS.filter((f) => !S.foods.some((m) => R.plain(m.name) === R.plain(f.name))));
  const foodList = (q) => R.searchFoods(allFoods(), q).map((f) => `<button type="button" data-act="pickFood" data-name="${esc(f.name)}" data-kcal="${f.kcal}"><span>${esc(f.name)}<span>${esc(f.portion || "1 porsiya")}</span></span><b class="num">${num(f.kcal)} kkal</b></button>`).join("") || "<p>Ro'yxatda yo'q. Kaloriyasini o'zingiz yozing, keyingi safar shu yerda chiqadi.</p>";
  function guessSlot() { const n = nowMin(); return n < 660 ? SLOTS[0] : n < 960 ? SLOTS[1] : n < 1320 && n >= 1050 ? SLOTS[2] : SLOTS[3]; }
  function mealForm(m) {
    const isNew = !m.id;
    openSheet({
      title: isNew ? "Ovqat yozish" : "Ovqatni tahrirlash", focus: isNew, del: isNew ? null : ["meals", m.id],
      fields: [{ n: "name", l: "Taom", v: m.name, req: 1, after: `<div class="foods" id="foods">${foodList(m.name || "")}</div>` },
        { n: "kcal", l: "1 porsiya, kkal", t: "number", v: m.kcal, req: 1, x: 'min="0" max="10000" step="1" inputmode="numeric"', half: 1 }, { n: "qty", l: "Porsiya soni", t: "number", v: m.qty || 1, req: 1, x: 'min="0.25" max="20" step="0.25" inputmode="decimal"', half: 1 },
        { n: "slot", l: "Qaysi mahal", t: "select", o: SLOTS, v: m.slot || guessSlot(), half: 1 }, { n: "time", l: "Vaqti", t: "time", v: isNew ? (ui.date === R.today() ? R.hm(nowMin()) : "") : m.time, half: 1 }],
      save: (v) => {
        v.kcal = +v.kcal; v.qty = +v.qty;
        const known = allFoods().find((f) => R.plain(f.name) === R.plain(v.name));
        if (!known) R.put(S, "foods", { name: v.name, portion: "1 porsiya", kcal: v.kcal });
        else if (known.id && known.kcal !== v.kcal) R.put(S, "foods", Object.assign({}, known, { kcal: v.kcal }));
        R.put(S, "meals", Object.assign({ date: ui.date }, m, v)); commit("Saqlandi");
      }
    });
  }
  function sportForm(w) {
    const isNew = !w.id;
    openSheet({
      title: isNew ? "Mashg'ulot yozish" : "Mashg'ulotni tahrirlash", del: isNew ? null : ["workouts", w.id],
      fields: [{ n: "type", l: "Turi", v: w.type, req: 1, x: 'list="sports"', after: `<datalist id="sports">${SPORTS.map((s) => `<option value="${esc(s)}">`).join("")}</datalist>` },
        { n: "min", l: "Davomi, daqiqa", t: "number", v: w.min || 30, req: 1, x: 'min="1" max="1440" inputmode="numeric"', half: 1 }, { n: "time", l: "Boshlanishi", t: "time", v: w.time, half: 1 }],
      save: (v) => { v.min = minutes(v.min); R.put(S, "workouts", Object.assign({ date: ui.date }, w, v)); commit("Saqlandi"); }
    });
  }
  function settingsForm() {
    const s = S.settings, n = (k, l, min, max, step) => ({ n: k, l, t: "number", v: s[k], req: 1, half: 1, x: `min="${min}" max="${max}" step="${step || 1}"` });
    openSheet({
      title: "Sozlamalar",
      fields: [{ n: "wake", l: "Uyg'onish", t: "time", v: s.wake, req: 1, half: 1 }, { n: "sleep", l: "Uyqu", t: "time", v: s.sleep, req: 1, half: 1 }, n("kcal", "Kunlik kkal me'yori", 500, 10000), n("water", "Suv, stakan", 1, 30), n("steps", "Qadam", 100, 100000), n("sleepHours", "Uyqu, soat", 1, 16, .5),
        { n: "theme", l: "Ko'rinish", t: "select", o: [["auto", "Qurilmaga qarab"], ["light", "Yorug'"], ["dark", "Tungi"]], v: s.theme },
        { n: "remind", l: "Eslatma", t: "select", o: [[-1, "O'chirilgan"], [0, "Boshlanish vaqtida"], [5, "5 daqiqa oldin"], [10, "10 daqiqa oldin"], [15, "15 daqiqa oldin"], [30, "30 daqiqa oldin"]], v: s.remind, h: "Rito ochiq turganda ishlaydi, boshqa oynada bo'lsangiz ham. Rito yopilsa, eslatma kelmaydi." }],
      foot: `<div class="part"><h3>Profil</h3><p class="hint" id="who">${esc([Gate.read().ism, Gate.read().fam].filter(Boolean).join(" ") + ({ erkak: ", erkak", ayol: ", ayol" }[Gate.read().jins] || ""))}</p><div class="btns"><button type="button" class="btn" data-act="name">Profilni o'zgartirish</button>${Gate.canLock ? `<button type="button" class="btn" data-act="pass">${Gate.read().parol ? "Parolni o'zgartirish" : "Parol qo'yish"}</button>` : ""}</div></div><div class="part"><h3>Zaxira nusxa</h3><p class="hint" style="margin-bottom:12px">Hamma yozuvlar faqat shu qurilmada turadi. Brauzer ma'lumotlari tozalansa, ular ham o'chadi. Vaqti-vaqti bilan nusxa oling. Ikki qurilmada ishlatsangiz, birining nusxasini ikkinchisida ochib birlashtiring.</p><div class="btns"><button type="button" class="btn" data-act="export">Nusxani yuklab olish</button><button type="button" class="btn" data-act="import">Nusxani ochish</button></div></div><div class="part"><h3>Shartlar va ma'lumotlar</h3><div class="btns" style="margin-top:12px"><a class="btn" href="shartlar.html" target="_blank" rel="noopener">Oferta va maxfiylik</a><button type="button" class="btn bad" data-act="wipe">Ma'lumotlarimni o'chirish</button></div></div>`,
      save: (v) => { if (v.wake === v.sleep) return "Uyg'onish va uyqu vaqti har xil bo'lishi kerak."; ["kcal", "water", "steps", "sleepHours", "remind"].forEach((k) => { v[k] = +v[k]; }); S.settings = Object.assign({}, s, v, { u: Date.now() }); commit("Saqlandi"); if (v.remind >= 0) askNotify(); }
    });
  }
  function nameForm() {
    const o = Gate.read();
    openSheet({ title: "Profilni o'zgartirish", fields: [{ n: "ism", l: "Ismingiz", v: o.ism, req: 1, x: 'maxlength="60"' }, { n: "fam", l: "Familiyangiz (ixtiyoriy)", v: o.fam, x: 'maxlength="60"' }, { n: "jins", l: "Jinsingiz", t: "select", o: [["erkak", "Erkak"], ["ayol", "Ayol"]], v: o.jins }],
      save: (v) => { if (!v.ism) return "Ismingizni yozing."; Gate.setProfile(v.ism, v.fam, v.jins); render(); toast("Saqlandi"); } });
  }
  function passForm() {
    const has = !!Gate.read().parol, p = (n, l, a) => ({ n, l, t: "password", x: `maxlength="100" autocomplete="${a}"` });
    openSheet({ title: has ? "Parolni o'zgartirish" : "Parol qo'yish",
      fields: [...(has ? [p("old", "Hozirgi parol", "current-password")] : []), p("next", "Yangi parol (kamida 6 belgi)", "new-password"), Object.assign(p("again", "Yangi parolni takrorlang", "new-password"), { h: (has ? "Yangi parolni bo'sh qoldirsangiz, qulf olib tashlanadi. " : "") + "Parol ilova ochilganda va 5 daqiqadan ko'p yopiq tursa so'raladi. Unutilsa, tiklab bo'lmaydi: avval zaxira nusxa oling." })],
      save: async (v) => { if (!has && !v.next) return "Parolni yozing."; const bad = await Gate.setPass(v.old || "", v.next, v.again); if (bad) return bad; toast(v.next ? "Parol saqlandi" : "Parol olib tashlandi"); } });
  }
  const wipeForm = () => openSheet({ title: "Hammasini o'chirasizmi?", html: `<p>Profilingiz, parol va hamma yozuvlar shu qurilmadan butunlay o'chadi. Buni qaytarib bo'lmaydi.</p><div class="btns"><button class="btn main" data-act="close">Bekor qilish</button><button class="btn" data-act="export">Avval nusxa olish</button><button class="btn bad" data-act="wipeNow">Butunlay o'chirish</button></div>` });
  function importFile() {
    const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json";
    i.onchange = async () => {
      const err = $(".err", sheet);
      try {
        const next = R.normalize(JSON.parse(await i.files[0].text()));
        openSheet({ title: "Nusxa bilan nima qilamiz?", html: `<p>Faylda ${next.tasks.length} ta ish, ${next.habits.length} ta odat va doimiy ish, ${next.goals.length} ta maqsad, ${next.meals.length} ta ovqat bor.</p><p class="hint" style="margin:12px 0"><b>Birlashtirish</b>: ikkala tomondagi yozuvlar qoladi, bir xil yozuvning yangirog'i olinadi.<br><b>Almashtirish</b>: shu qurilmadagi yozuvlar o'rniga fayldagilar qo'yiladi.</p><div class="btns"><button class="btn main" id="doMerge">Birlashtirish</button><button class="btn" id="doImport">Almashtirish</button><button class="btn" data-act="close">Bekor qilish</button></div>` });
        const apply = (state, msg) => { const old = S; S = state; close(); commit(); toast(msg, () => { S = old; commit(); }); };
        $("#doMerge").onclick = () => apply(R.merge(S, next), "Yozuvlar birlashtirildi");
        $("#doImport").onclick = () => apply(next, "Nusxadan tiklandi");
      } catch (e) { if (err) err.textContent = "Bu faylni o'qib bo'lmadi. Rito'dan yuklab olingan nusxani tanlang."; }
    };
    i.click();
  }

  /* ---------- amallar ---------- */
  const kinds = { task: ["tasks", taskForm], habit: ["habits", habitForm], work: ["habits", habitForm], meal: ["meals", mealForm], sport: ["workouts", sportForm] };
  const A = {
    tab: (d) => { ui.tab = d.t; if (ui.date !== R.today() && d.t === "today") ui.date = R.today(); render(); scrollTo(0, 0); const m = $("#main"); m.classList.remove("enter"); void m.offsetWidth; m.classList.add("enter"); setTimeout(() => m.classList.remove("enter"), 700); },
    date: (d) => { ui.date = d.d; render(); }, shift: (d) => { ui.date = R.addDays(ui.date, +d.n); render(); }, range: (d) => { ui.range = +d.n; render(); },
    month: (d) => { const x = R.parse(ui.date), m = new Date(x.getFullYear(), x.getMonth() + +d.n, 1), last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); m.setDate(Math.min(x.getDate(), last)); ui.date = R.iso(m); render(); },
    close, settings: settingsForm,
    add: () => openSheet({ title: "Nima qo'shamiz?", html: `<div class="choose">${[["addTask", "list", "Ish", "Bir martalik reja"], ["addHabit", "repeat", "Odat", "Har kungi kichik ish"], ["addWork", "bag", "Doimiy ish", "Dars, ish vaqti"], ["addGoal", "plan", "Maqsad", "Bosqichlarga bo'linadi"], ["addMeal", "food", "Ovqat", "Yegan narsangiz"], ["addSport", "sport", "Mashg'ulot", "Bajarilgan sport"]].map((x) => `<button data-act="${x[0]}"><span class="chip">${I[x[1]]}</span><b>${x[2]}</b><span>${x[3]}</span></button>`).join("")}</div>` }),
    addTask: (d) => taskForm({ start: d.t || "" }), addHabit: () => habitForm({}), addWork: () => habitForm({ type: "ish", days: [1, 2, 3, 4, 5] }), addGoal: () => goalForm({}), addMeal: (d) => mealForm({ slot: d.slot }), addSport: () => sportForm({}),
    edit: (d) => { const [l, f] = kinds[d.kind], o = R.get(S, l, d.id); if (o) f(o); },
    editGoal: (d) => { const g = R.get(S, "goals", d.id); if (g) goalForm(g); },
    del: (d) => { close(); removeWithUndo(d.list, d.id, "O'chirildi"); },
    task: (d) => { const t = R.get(S, "tasks", d.id); R.setTaskDone(S, d.id, !t.done); commit(); },
    habit: (d) => { R.toggleHabit(R.get(S, "habits", d.id), d.d || ui.date); commit(); },
    step: (d) => { R.setStepDone(S, d.id, !R.findStep(S, d.id).step.done); commit(); },
    planStep: (d) => { const f = R.findStep(S, d.id); taskForm({ title: f.step.title, stepId: d.id, date: R.today() }); },
    delStep: (d) => { const g = R.findStep(S, d.id).goal, old = g.steps.slice(); g.steps = g.steps.filter((s) => s.id !== d.id); g.u = S.deleted[d.id] = Date.now(); commit(); toast("Bosqich o'chirildi", () => { const x = R.get(S, "goals", g.id); if (x) { delete S.deleted[d.id]; x.steps = old; x.u = Date.now(); old.find((s) => s.id === d.id).u = x.u; commit(); } }); },
    water: (d) => { const w = R.day(S, ui.date).water || 0, n = +d.n; R.setDay(S, ui.date, { water: n === w ? n - 1 : n }); commit(); },
    mood: (d) => { R.setDay(S, ui.date, { mood: R.day(S, ui.date).mood === +d.n ? 0 : +d.n }); commit(); },
    pullAll: () => { const t = R.today(), od = R.overdue(S, t), was = od.map((x) => [x.id, x.date]); od.forEach((x) => { x.date = t; x.u = Date.now(); }); commit(); toast(`${was.length} ta ish bugunga ko'chirildi`, () => { was.forEach(([id, dt]) => { const x = R.get(S, "tasks", id); if (x) { x.date = dt; x.u = Date.now(); } }); commit(); }); },
    starter: () => {
      const [a, b] = R.dayBounds(S), every = [0, 1, 2, 3, 4, 5, 6], start = R.today();
      [["Ertalabki badantarbiya", a + 15, 15], ["Kitob o'qish", b - 60, 30], ["Ertangi kunni rejalash", b - 20, 10]].forEach(([title, t, dur]) => R.put(S, "habits", { title, days: every, time: R.hm(t), dur, type: "odat", log: {}, start }));
      commit("Uchta odat qo'shildi");
    },
    pickFood: (d) => { $("#f-name").value = d.name; $("#f-kcal").value = d.kcal; $("#foods").innerHTML = foodList(d.name); $("#f-qty").focus(); $("#f-qty").select(); },
    export: () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.href = u; a.download = `rito-nusxa-${R.today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); toast("Nusxa yuklab olindi"); },
    import: importFile, name: nameForm, pass: passForm, wipe: wipeForm, wipeNow: Gate.wipe
  };
  document.addEventListener("click", (e) => {
    if (e.target === sheet) { const r = sheet.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) close(); return; }
    const b = e.target.closest("[data-act]"); if (b && A[b.dataset.act]) A[b.dataset.act](b.dataset);
  });
  document.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target; if (f.dataset.gate) return;
    if (f.dataset.form === "step") {
      const t = f.elements.t.value.trim(), g = R.get(S, "goals", f.dataset.id); if (!t || !g) return;
      f.elements.t.focus(); g.steps.push({ id: R.uid(), title: t, done: false }); g.u = Date.now(); commit(); return;
    }
    const v = formVals(f);
    if ("title" in v && !v.title || "name" in v && !v.name) { $(".err", sheet).textContent = "Nomini yozing."; return; }
    const fn = submit; let err;
    try { err = fn && fn(v); if (err instanceof Promise) err = await err; } catch (x) { err = "Saqlab bo'lmadi: qurilma xotirasi to'lgan yoki yopiq."; }
    if (fn !== submit) return;
    if (typeof err === "string") $(".err", sheet).textContent = err; else close();
  });
  document.addEventListener("input", (e) => { if (e.target.id === "f-name" && $("#foods")) $("#foods").innerHTML = foodList(e.target.value); });
  // Salomatlik maydonlari: ekran qayta chizilmaydi, shunda yozish uzilmaydi
  document.addEventListener("change", (e) => {
    const k = e.target.dataset.day; if (!k) return;
    if (!e.target.checkValidity()) { e.target.reportValidity(); return; }
    R.setDay(S, ui.date, { [k]: e.target.type === "number" ? (+e.target.value || 0) : e.target.value }); save();
    const D = R.day(S, ui.date); if ($("#sleepOut")) $("#sleepOut").textContent = sleepText(D); if ($("#stepsOut")) { $("#stepsOut").textContent = stepsText(D); $("#stepsBar").style.width = stepsPct(D) + "%"; $("#sleepBar").style.width = sleepPct(D) + "%"; }
  });
  const tip = $("#tip");
  const showTip = (e) => {
    const b = e.target.closest && e.target.closest("[data-tip]"); if (!b) { tip.style.opacity = 0; return; }
    tip.textContent = b.dataset.tip; const r = b.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = Math.max(8, r.top - 34) + "px"; tip.style.opacity = 1;
  };
  document.addEventListener("pointerover", showTip); document.addEventListener("focusin", showTip); addEventListener("scroll", () => { tip.style.opacity = 0; }, { passive: true });

  /* ---------- eslatma ---------- */
  function askNotify() {
    const no = () => toast("Brauzer bildirishnomaga ruxsat bermagan. Eslatma faqat Rito ekranida ko'rinadi.", null, 7000);
    if (!("Notification" in window) || Notification.permission === "denied") return no();
    if (Notification.permission === "default") Promise.resolve(Notification.requestPermission()).then((p) => { if (p !== "granted") no(); }).catch(no);
  }
  async function notify(i) {
    const left = Math.round((i.at - Date.now()) / 60000), body = left > 0 ? `${R.hm(i.start)} da, ${R.durText(left)} qoldi` : `Boshlanishi ${R.hm(i.start)}`;
    if (!document.hidden) toast(`${i.title}. ${body}`, null, 10000);
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const o = { body, icon: "icons/icon-192.png", tag: i.id + i.date };
    try {
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg && reg.active) await reg.showNotification(i.title, o); else new Notification(i.title, o);
    } catch (e) { /* bildirishnoma chiqmasa, ekrandagi xabar yetarli */ }
  }
  let checked = Date.now();
  function remind() {
    // Kompyuter uxlab turgan bo'lsa, 10 daqiqadan eski eslatmalar chiqarilmaydi
    const now = Date.now(), from = Math.max(checked, now - 600000); checked = now;
    if (S.settings.remind >= 0) R.due(S, from, now, S.settings.remind).forEach(notify);
  }
  setInterval(remind, 15000);

  // Pastga aylantirilganda "+" yashirinadi, shunda belgilash doirachalarini to'smaydi
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = Math.max(0, scrollY), end = innerHeight + y >= document.documentElement.scrollHeight - 40;
    if (end || y < 40 || y < lastY - 4) $("#fab").classList.remove("away"); else if (y > lastY + 4) $("#fab").classList.add("away");
    lastY = y;
  }, { passive: true });

  // Boshqa oynada o'zgarsa, shu yerda ham yangilanadi
  addEventListener("storage", (e) => { if (e.key === R.KEY) { S = R.load(); close(); render(); } });
  let day = R.today();
  const tick = () => {
    const t = R.today(), typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (t !== day) { if (ui.date === day) ui.date = t; day = t; if (!sheet.open && !typing) render(); }
    else if (ui.tab === "today" && !sheet.open && !typing) render();
  };
  setInterval(tick, 60000); document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", theme);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
  document.addEventListener("rito-ochildi", render);
  render();
})();
