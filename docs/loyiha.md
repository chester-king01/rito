# Rito: loyiha

Sana: 2026-12-22

## Maqsad
Ertalabdan kechgacha butun kunni bitta joydan boshqarish. Kun tartibi, maqsad va odatlar, ovqat, sog'lom hayot bir ilovada. Avval bitta kishi uchun, keyin hamma uchun ochiladi.

## Bo'limlar
- **Bugun**: kun yoyi (uyg'onishdan uyqugacha), soatlar bo'yicha reja, bo'sh vaqtlar, vaqtsiz ishlar, o'tib ketgan ishlar.
- **Reja**: maqsadlar (bosqichlari kunga qo'yiladi, foizi hisoblanadi), odatlar (ketma-ket kunlar), doimiy ishlar.
- **Ovqat**: to'rt mahal, taxminiy kaloriya, suv, milliy taomlar ro'yxati, o'z taomini qo'shish.
- **Salomatlik**: uyqu, mashg'ulot, qadam, vazn, kayfiyat.
- **Hisobot**: 7 va 30 kunlik natijalar.
- **Sozlamalar**: kun chegaralari, me'yorlar, ko'rinish, zaxira nusxa.

## Yondashuvlar
1. **Brauzer ilovasi (PWA), tanlangan.** Bitta kod telefon va kompyuterda ishlaydi, do'kon kerak emas, internetsiz ochiladi. Kamchiligi: ilova yopiq paytdagi eslatma uchun server kerak.
2. Alohida telefon va kompyuter ilovasi. Tizimga chuqurroq ulanadi, lekin ish bir necha barobar ko'p va do'kon akkauntlari kerak.
3. Telegram bot yoki mini-ilova. Tez boshlanadi, lekin kun jadvali uchun noqulay va Telegramga bog'liq.

- **Kirish** (2026-12-24): birinchi ochilishda ism va jins (majburiy), ixtiyoriy familiya va parol, oferta roziligi. `rito.egasi` kalitida, zaxira nusxaga kirmaydi. Server yo'q, parol faqat ekranni qulflaydi.

## Bosqichlar
- **1-bosqich:** hamma bo'lim, ma'lumot qurilmaning o'zida, zaxira nusxani yuklab olish va tiklash.
- **2-bosqich:** internetga joylash, akkaunt, qurilmalar orasida bir xil ma'lumot, eslatmalar.
  - Tayyor (2026-12-24): Rito ochiq turgandagi eslatmalar; ikki qurilma yozuvlarini nusxa fayli orqali birlashtirish (`R.merge`).
  - Qoldi: internetga joylash, akkaunt, avtomatik sinxronlash (`R.merge` ustiga quriladi), ilova yopiq paytdagi eslatma (server kerak).

1-bosqichda yo'q: pul hisobi, akkaunt, eslatma, soat va telefondan qadamlarni avtomatik olish.

## Texnik qarorlar
- Oddiy HTML, CSS, JavaScript; yig'ish bosqichi va tashqi kutubxona yo'q.
- `js/core.js`: ma'lumot va hisob-kitob, ekranga bog'liq emas, `tests/index.html` da sinaladi.
- `js/gate.js`: kirish oynasi va qulf. `shartlar.html`: oferta va maxfiylik. Ma'lumot serverga yuboriladigan bo'lsa, ikkalasi ham o'zgarishi shart.
- `js/foods.js`: taomlar. `js/app.js`: ekranlar.
- Har bir yozuvda `id` va o'zgargan vaqt (`u`) bor, o'chirilganlar `deleted` da qayd etiladi: qurilmalarni birlashtirish uchun. Odat belgilari (`logU`), kun maydonlari (`t`) va bosqichlar (`u`) o'z vaqtiga ega, shuning uchun alohida birlashadi.
- Uslub (2026-12-24): zumrad fon, mis (`.metal`), oq (`.paper`) va zumrad (`.emerald`) sirtlar. Ranglar `css/app.css` boshida, bezaklar `js/art.js` da. Asosiysi tungi ko'rinish, yorug'i sozlamada.
- Kaloriyalar taxminiy, tibbiy maslahat emas.
