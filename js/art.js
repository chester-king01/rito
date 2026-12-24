// Rito: bezak rasmlari. Hammasi shu yerda chiziladi, tashqi rasm yo'q. Uslub: mis rangli ingichka chiziq.
(function () {
  "use strict";
  const f = (n) => n.toFixed(1);
  const wrap = (vb, cls, body) => `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const Art = {};

  // Belgi: kun arki va quyosh, ilova ikonkasi bilan bir xil
  Art.mark = () => '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 21v-9a7.500 7.500 0 0 1 15 0v9"/><circle cx="12" cy="13" r="2.800"/></svg>';

  // Chiziqli shoxcha: egri poya bo'ylab juft barglar
  Art.sprig = () => {
    const P = [[104, 126], [92, 62], [34, 14]];
    const at = (t) => [0, 1].map((k) => (1 - t) ** 2 * P[0][k] + 2 * t * (1 - t) * P[1][k] + t * t * P[2][k]);
    const dir = (t) => Math.atan2((1 - t) * (P[1][1] - P[0][1]) + t * (P[2][1] - P[1][1]), (1 - t) * (P[1][0] - P[0][0]) + t * (P[2][0] - P[1][0])) * 180 / Math.PI;
    const leaf = (t, turn, len) => { const [x, y] = at(t); return `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(dir(t) + turn)}) scale(${(len / 20).toFixed(2)})" d="M0 0C5-6 14-6 20 0C14 6 5 6 0 0ZM4 0H13"/>`; };
    let s = `<path d="M${P[0]}Q${P[1]} ${P[2]}"/>`;
    for (let i = 0; i < 5; i++) { const t = .2 + i * .16, len = 32 - i * 3; s += leaf(t, 44, len) + leaf(t, -44, len); }
    return wrap("0 0 120 130", "", s + leaf(1, 0, 20));
  };

  // Markazdan tarqalgan nurlar, uchlarida tugunlar
  Art.rays = () => {
    let s = '<circle cx="60" cy="60" r="17"/><circle cx="60" cy="60" r="7"/>';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), n = Math.sin(a), far = i % 2 ? 38 : 46;
      s += `<path d="M${f(60 + 23 * c)} ${f(60 + 23 * n)}L${f(60 + far * c)} ${f(60 + far * n)}"/><circle cx="${f(60 + (far + 5) * c)}" cy="${f(60 + (far + 5) * n)}" r="5"/>`;
    }
    return wrap("0 0 120 120", "", s);
  };

  // Ark: kun chizig'i chapdan o'ngga yuradi
  const CX = 110, CY = 105, RAD = 92, BASE = 226, LEG = BASE - CY, ARC = Math.PI * RAD, ALL = LEG * 2 + ARC;
  Art.point = (t) => {
    const s = t * ALL;
    if (s < LEG) return [CX - RAD, BASE - s];
    if (s > LEG + ARC) return [CX + RAD, CY + s - LEG - ARC];
    const a = Math.PI - (s - LEG) / RAD;
    return [CX + RAD * Math.cos(a), CY - RAD * Math.sin(a)];
  };
  Art.path = (t0, t1) => {
    const n = Math.max(2, Math.ceil((t1 - t0) * 70)); let s = "";
    for (let i = 0; i <= n; i++) s += (i ? "L" : "M") + Art.point(t0 + (t1 - t0) * i / n).map(f).join(" ");
    return s;
  };
  // Ish boshlangan joydagi ingichka ajratgich
  Art.notch = (t) => {
    const [x, y] = Art.point(t), cy = Math.max(y, CY), l = Math.hypot(CX - x, cy - y) || 1, dx = (CX - x) / l * 7, dy = (cy - y) / l * 7;
    return `M${f(x - dx)} ${f(y - dy)}L${f(x + dx)} ${f(y + dy)}`;
  };
  Art.window = (mode, marks) => {
    const r = RAD - 14, open = `M${CX - r} ${BASE}V${CY}A${r} ${r} 0 0 1 ${CX + r} ${CY}V${BASE}Z`;
    const ray = (a, y, r0, r1) => { const c = Math.cos(a), n = Math.sin(a); return `<path d="M${f(CX + r0 * c)} ${f(y - r0 * n)}L${f(CX + r1 * c)} ${f(y - r1 * n)}"/>`; };
    const rays = (n, from, to, y) => Array.from({ length: n }, (_, i) => ray(from + (to - from) * i / (n - 1), y, 34, i % 2 ? 42 : 48)).join("");
    const land = [[166, 58], [180, 44], [194, 30], [208, 16]].map(([y, w], i) => `<path d="M${CX - w} ${y}H${CX + w}" opacity="${1 - i * .2}"/>`).join("");
    const scene = {
      day: `<circle cx="${CX}" cy="104" r="25"/>` + rays(17, 0, Math.PI * 2, 104),
      evening: `<path d="M${CX - 25} 154a25 25 0 0 1 50 0"/>` + rays(9, .12, Math.PI - .12, 154),
      night: `<path d="M118 74A32 32 0 1 0 142 118A27 27 0 0 1 118 74Z"/>` + [[146, 78, 5], [72, 72, 4], [160, 104, 3], [66, 124, 3]].map(([x, y, q]) => `<path d="M${x} ${y - q}V${y + q}M${x - q} ${y}H${x + q}"/>`).join("")
    }[mode];
    return `<svg class="window" viewBox="4 0 212 234" aria-hidden="true"><defs><linearGradient id="in" x2=".4" y2="1"><stop stop-color="#15614a"/><stop offset="1" stop-color="#04231b"/></linearGradient><linearGradient id="cu" gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="160" y2="200"><stop stop-color="#f3d3b8"/><stop offset="1" stop-color="#bd8662"/></linearGradient></defs><path d="${open}" fill="url(#in)"/><g fill="none" stroke="url(#cu)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${scene}${land}</g>${marks}</svg>`;
  };
  window.RitoArt = Art;
})();
