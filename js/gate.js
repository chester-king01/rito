// Rito: kirish oynasi. Birinchi ochilishda ism va rozilik so'raydi, parol qo'yilgan bo'lsa ilovani qulflaydi.
// Parol ekranni begona ko'zdan yopadi, yozuvlarni shifrlamaydi.
(function () {
  "use strict";
  const R = window.Rito, box = document.getElementById("gate"), $ = (s) => box.querySelector(s);
  const KEY = "rito.egasi", TERMS = "2026-12-24", AWAY = 5 * 60000;
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const canLock = !!(window.crypto && crypto.subtle);
  let shut = false;

  const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const write = (o) => localStorage.setItem(KEY, JSON.stringify(o));
  const pass = (n, label, auto) => `<div class="pw"><input type="password" name="${n}" placeholder="${label}" aria-label="${label}" autocomplete="${auto}" maxlength="100"><button type="button" class="icon" data-eye aria-pressed="false" aria-label="Parolni ko'rsatish">${EYE}</button></div>`;
  const logo = `<div class="gate-logo">${window.RitoArt.mark()}Rito</div>`;

  function show(html) {
    box.innerHTML = `<div class="gate-in">${logo}${html}</div>`; shut = true;
    if (!box.open) box.showModal();
    box.scrollTop = 0;
  }
  function open() { shut = false; box.close(); box.innerHTML = ""; document.dispatchEvent(new Event("rito-ochildi")); }

  function signup() {
    show(`<h1 id="gateTitle">Xush kelibsiz</h1><form class="card gate-form" data-gate="signup" novalidate>
      <div><label for="g-ism">Ismingiz</label><input id="g-ism" name="ism" maxlength="60" autocomplete="given-name"></div>
      <div><label for="g-fam">Familiyangiz <span class="soft">(ixtiyoriy)</span></label><input id="g-fam" name="fam" maxlength="60" autocomplete="family-name"></div>
      <div role="radiogroup" aria-labelledby="g-jins"><span class="lab" id="g-jins">Jinsingiz</span><div class="days two"><label><input type="radio" name="jins" value="erkak"><span>Erkak</span></label><label><input type="radio" name="jins" value="ayol"><span>Ayol</span></label></div></div>
      ${canLock ? `<div role="group" aria-labelledby="g-pl"><span class="lab" id="g-pl">Rito paroli <span class="soft">(ixtiyoriy)</span></span><p class="hint">Begona odam ilovani ochib qo'ymasligi uchun. Unutilgan parolni tiklab bo'lmaydi, uni yozib qo'ying.</p>${pass("parol", "Parol (kamida 6 belgi)", "new-password")}${pass("parol2", "Parolni takrorlang", "new-password")}</div>` : ""}
      <label class="agree"><input type="checkbox" name="rozi"><span>Roziman: <a href="shartlar.html" target="_blank" rel="noopener">ommaviy oferta va maxfiylik shartlarini</a> qabul qilaman. Ism-familiyam, jinsim va yozuvlarim (reja, ovqat, uyqu, vazn va boshqalar) faqat shu qurilmada saqlanadi, Rito ularni hech kimga yubormaydi. Ularni «Sozlamalar › Ma'lumotlarimni o'chirish» orqali istalgan payt o'chiraman.</span></label>
      <p class="err" role="alert"></p><button class="btn main">Davom etish</button></form>`);
  }
  function lock() {
    const o = read();
    show(`<h1 id="gateTitle">Salom${o.ism ? ", <span></span>" : ""}</h1><form class="card gate-form" data-gate="unlock" novalidate>
      <div><span class="lab">Rito paroli</span>${pass("parol", "Parol", "current-password")}</div>
      <p class="err" role="alert"></p><button class="btn main">Ochish</button><button type="button" class="btn" data-forgot>Parolni unutdim</button></form>`);
    if (o.ism) $("h1 span").textContent = o.ism;
    $("input").focus();
  }
  function forgot() {
    show(`<h1 id="gateTitle">Parol unutildi</h1><div class="card gate-form"><p>Parolni tiklab bo'lmaydi, chunki u hech qayerga yuborilmagan. Rito'ni faqat qaytadan boshlash mumkin.</p><p><b>Shu qurilmadagi hamma yozuvlar butunlay o'chadi.</b> Zaxira nusxa faylingiz bo'lsa, keyin uni sozlamalardan ochib, yozuvlarni tiklaysiz.</p><button type="button" class="btn main" data-back>Orqaga</button><button type="button" class="btn bad" data-wipe>Hammasini o'chirib, qaytadan boshlash</button></div>`);
  }
  function wipe() { Object.keys(localStorage).filter((k) => k.startsWith("rito.")).forEach((k) => localStorage.removeItem(k)); location.reload(); }

  box.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if ("eye" in b.dataset) { const i = b.previousElementSibling, on = i.type === "password"; i.type = on ? "text" : "password"; b.setAttribute("aria-pressed", on); }
    else if ("forgot" in b.dataset) forgot(); else if ("back" in b.dataset) lock(); else if ("wipe" in b.dataset) wipe();
  });
  box.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, el = f.elements, val = (n) => el[n] ? el[n].value.trim() : "", err = $(".err"), btn = $(".btn.main");
    if (btn.disabled) return;
    err.textContent = ""; btn.disabled = true;
    try {
      if (f.dataset.gate === "unlock") {
        if (await R.passOk(val("parol"), read().parol)) open(); else { err.textContent = "Parol noto'g'ri."; el.parol.select(); }
        return;
      }
      const v = { ism: val("ism"), jins: el.jins.value, parol: val("parol"), parol2: val("parol2"), rozi: el.rozi.checked }, bad = R.signupError(v);
      if (bad) { err.textContent = bad[1]; (bad[0] === "jins" ? el.jins[0] : el[bad[0]]).focus(); return; }
      const o = { ism: v.ism, fam: val("fam"), jins: v.jins, shart: TERMS, vaqt: Date.now() };
      if (v.parol) o.parol = await R.passNew(v.parol);
      write(o); open();
    } catch (x) { err.textContent = "Saqlab bo'lmadi: qurilma xotirasi to'lgan yoki yopiq."; }
    finally { btn.disabled = false; }
  });
  // Esc bilan yopilmaydi
  box.addEventListener("cancel", (e) => e.preventDefault());
  box.addEventListener("close", () => { if (shut) box.showModal(); });
  let left = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) left = Date.now(); else if (!shut && left && Date.now() - left > AWAY && read().parol) lock();
  });

  window.RitoGate = {
    read, wipe, canLock,
    setProfile: (ism, fam, jins) => write(Object.assign(read(), { ism, fam, jins })),
    // Bo'sh yangi parol qulfni olib tashlaydi. Xato bo'lsa matn qaytaradi.
    setPass: async (old, next, again) => {
      const o = read();
      if (o.parol && !await R.passOk(old, o.parol)) return "Hozirgi parol noto'g'ri.";
      const bad = R.passError(next, again); if (bad) return bad[1];
      if (next) o.parol = await R.passNew(next); else delete o.parol;
      write(o);
    }
  };
  const me = read();
  if (!me.shart) signup(); else if (me.parol) lock();
})();
