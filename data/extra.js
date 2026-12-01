/* ДЕМО-ДАННЫЕ: бар, бизнес-ланч, галерея, отзывы. Заменить на реальные. */

window.BAR = [
  { group: { ru: "Вино", kk: "Шарап", en: "Wine" }, items: [
    { name: "Riesling, Germany", note: { ru: "белое сухое", en: "dry white" }, price: "3 500 / 17 000" },
    { name: "Sauvignon Blanc, New Zealand", note: { ru: "белое сухое", en: "dry white" }, price: "3 900 / 19 000" },
    { name: "Pinot Noir, France", note: { ru: "красное сухое", en: "dry red" }, price: "4 200 / 21 000" },
    { name: "Prosecco DOC, Italy", note: { ru: "игристое брют", en: "sparkling brut" }, price: "3 200 / 16 000" }
  ]},
  { group: { ru: "Коктейли", kk: "Коктейльдер", en: "Cocktails" }, items: [
    { name: "Golden Bird", note: { ru: "личи, юдзу, игристое", en: "lychee, yuzu, sparkling" }, price: "3 800" },
    { name: "Lemongrass Sour", note: { ru: "лемонграсс, лайм, белок", en: "lemongrass, lime, egg white" }, price: "3 600" },
    { name: "Plum Highball", note: { ru: "сливовое вино, содовая", en: "plum wine, soda" }, price: "3 400" }
  ]},
  { group: { ru: "Чай", kk: "Шай", en: "Tea" }, items: [
    { name: "Да Хун Пао", note: { ru: "улун, чайник", en: "oolong, pot" }, price: "2 400" },
    { name: "Молочный улун", note: { ru: "чайник", en: "pot" }, price: "2 200" },
    { name: "Жасминовый", note: { ru: "зелёный, чайник", en: "green, pot" }, price: "1 900" }
  ]},
  { group: { ru: "Кофе с собой", kk: "Алып кетуге кофе", en: "Coffee to go" }, items: [
    { name: "Американо", note: { ru: "250 мл", en: "250 ml" }, price: "900" },
    { name: "Капучино", note: { ru: "300 мл", en: "300 ml" }, price: "1 200" },
    { name: "Раф с халвой", note: { ru: "300 мл", en: "300 ml" }, price: "1 500" }
  ]}
];

window.LUNCH_SETS = [
  { name: { ru: "Сет «Суп + горячее»", en: "Soup + main" }, price: 3200,
    items: { ru: ["Суп дня", "Горячее дня с рисом", "Чай или морс"], en: ["Soup of the day", "Main with rice", "Tea or berry drink"] } },
  { name: { ru: "Сет «Салат + суп + горячее»", en: "Salad + soup + main" }, price: 3900,
    items: { ru: ["Салат дня", "Суп дня", "Горячее дня", "Чай или морс"], en: ["Salad of the day", "Soup of the day", "Main", "Tea or berry drink"] } }
];

window.LUNCH_WEEK = [
  { ru: ["Мисо-суп", "Курица терияки с рисом", "Салат из капусты"], en: ["Miso soup", "Chicken teriyaki with rice", "Cabbage salad"] },
  { ru: ["Кукси", "Свинина в кисло-сладком соусе", "Битые огурцы"], en: ["Kuksi", "Sweet and sour pork", "Smashed cucumbers"] },
  { ru: ["Фо-бо", "Говядина с брокколи", "Салат чука"], en: ["Pho bo", "Beef with broccoli", "Chuka salad"] },
  { ru: ["Суп с вонтонами", "Удон с курицей", "Корейская морковь"], en: ["Wonton soup", "Chicken udon", "Korean carrot"] },
  { ru: ["Том-кха", "Рыба в соусе чили", "Салат с редисом"], en: ["Tom kha", "Fish in chili sauce", "Radish salad"] }
];

/* Галерея: cat — interior | terrace | food | events; img — путь к фото */
window.GALLERY = [
  { cat: "interior", img: "", alt: { ru: "Зал вечером", en: "Hall in the evening" } },
  { cat: "food", img: "", alt: { ru: "Утка по-пекински", en: "Peking duck" } },
  { cat: "food", img: "", alt: { ru: "Рамен", en: "Ramen" } },
  { cat: "terrace", img: "", alt: { ru: "Летняя терраса", en: "Summer terrace" } },
  { cat: "interior", img: "", alt: { ru: "Бар", en: "Bar" } },
  { cat: "food", img: "", alt: { ru: "Сет роллов", en: "Sushi set" } },
  { cat: "events", img: "", alt: { ru: "Банкетный стол", en: "Banquet table" } },
  { cat: "food", img: "", alt: { ru: "Том-ям", en: "Tom yum" } },
  { cat: "terrace", img: "", alt: { ru: "Терраса днём", en: "Terrace by day" } },
  { cat: "interior", img: "", alt: { ru: "Столы у окна", en: "Window tables" } },
  { cat: "events", img: "", alt: { ru: "День рождения", en: "Birthday party" } },
  { cat: "food", img: "", alt: { ru: "Вок с говядиной", en: "Beef wok" } }
];

/* Отзывы: добавляйте только реальные отзывы гостей (с их согласия), например из 2ГИС.
   Формат: { text: "…", author: "Имя", source: "2ГИС" }. Пока массив пуст — блок цитат скрыт. */
window.REVIEWS = [];

window.LINKS = {
  phone: "+77779452579",
  phoneText: "+7 777 945 25 79",
  wa: "77779452579",
  instagram: "https://instagram.com/golden.birds.astana",
  gis: "https://2gis.kz/astana/firm/70000001101042123",
  gisReviews: "https://2gis.kz/astana/firm/70000001101042123/tab/reviews",
  route: "https://2gis.kz/astana/directions/points/%7C71.424802%2C51.120678%3B70000001101042123",
  lat: 51.120678, lon: 71.424802
};
