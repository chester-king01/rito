// Bir porsiyaning TAXMINIY kaloriyasi. Pishirilishiga qarab farq qiladi.
window.RITO_FOODS = [
  ["Osh (palov)", "1 kosa, 350 g", 650], ["Somsa, go'shtli", "1 dona", 330], ["Somsa, qovoqli", "1 dona", 240],
  ["Manti", "5 dona", 450], ["Chuchvara", "1 kosa", 400], ["Lag'mon", "1 kosa", 480], ["Qovurma lag'mon", "1 porsiya", 560],
  ["Sho'rva", "1 kosa", 320], ["Mastava", "1 kosa", 290], ["Moshxo'rda", "1 kosa", 310], ["Norin", "1 porsiya", 450],
  ["Shashlik", "1 six", 250], ["Qozon kabob", "1 porsiya", 600], ["Dimlama", "1 porsiya", 420], ["Do'lma", "5 dona", 350],
  ["Hasip", "1 porsiya", 380], ["Beshbarmoq", "1 porsiya", 520],
  ["Obi non", "yarimta, 100 g", 265], ["Non", "1 bo'lak, 30 g", 80], ["Patir", "1 bo'lak, 50 g", 180],
  ["Achichuq", "1 porsiya", 60], ["Sabzavotli salat", "1 porsiya", 90], ["Olivye", "200 g", 380],
  ["Tuxum, qaynatilgan", "1 dona", 75], ["Quymoq", "2 ta tuxum", 190], ["Suli bo'tqasi", "1 kosa", 220],
  ["Guruchli shirguruch", "1 kosa", 270], ["Grechka", "200 g", 220], ["Makaron", "200 g", 310],
  ["Kartoshka pyuresi", "200 g", 220], ["Qovurilgan kartoshka", "100 g", 320],
  ["Tovuq ko'kragi", "150 g", 250], ["Mol go'shti, qaynatilgan", "100 g", 250], ["Baliq", "150 g", 210], ["Kotlet", "1 dona", 220],
  ["Lavash", "1 dona", 650], ["Burger", "1 dona", 520], ["Hot-dog", "1 dona", 310], ["Pitsa", "1 bo'lak", 280],
  ["Qatiq", "1 piyola, 200 ml", 120], ["Kefir", "1 stakan", 110], ["Sut", "1 stakan", 120], ["Tvorog", "100 g", 130],
  ["Pishloq", "30 g", 110], ["Qaymoq", "1 osh qoshiq", 60], ["Sariyog'", "10 g", 75],
  ["Olma", "1 dona", 95], ["Banan", "1 dona", 105], ["Uzum", "1 bosh, 150 g", 105], ["Tarvuz", "1 bo'lak, 300 g", 90],
  ["Qovun", "300 g", 100], ["Anor", "1 dona", 235], ["Mandarin", "1 dona", 45], ["Shaftoli", "1 dona", 60],
  ["Turshak", "30 g", 72], ["Mayiz", "30 g", 90], ["Yong'oq", "30 g", 195], ["Bodom", "30 g", 175], ["Pista", "30 g", 170],
  ["Asal", "1 osh qoshiq", 64], ["Shakar", "1 choy qoshiq", 16], ["Halva", "30 g", 155], ["Shokolad", "30 g", 160],
  ["Muzqaymoq", "100 g", 205], ["Pechenye", "2 dona", 140], ["Tort", "1 bo'lak", 350],
  ["Ko'k choy, shakarsiz", "1 piyola", 1], ["Qora choy, shakar bilan", "1 piyola", 35], ["Qahva, sutli", "1 finjon", 60],
  ["Kompot", "1 stakan", 90], ["Sharbat", "1 stakan", 110], ["Gazli shirin ichimlik", "330 ml", 140]
].map(function (f) { return { name: f[0], portion: f[1], kcal: f[2] }; });
