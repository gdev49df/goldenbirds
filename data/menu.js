/* ДЕМО-МЕНЮ. Цены и состав — заглушки, заменить на реальные из меню ресторана.
   img: путь к фото, например "img/menu/duck.jpg" (если пусто — показывается заглушка).
   tags: spicy — острое, veg — без мяса, hit — хит. name/desc: ru обязательно, en и kk по желанию. */
window.MENU_CATS = [
  { id: "duck",   name: { ru: "Утка по-пекински", kk: "Пекин үйрегі", en: "Peking duck" } },
  { id: "sushi",  name: { ru: "Суши и роллы", kk: "Суши мен роллдар", en: "Sushi and rolls" } },
  { id: "soups",  name: { ru: "Супы", kk: "Сорпалар", en: "Soups" } },
  { id: "wok",    name: { ru: "Вок и лапша", kk: "Вок және кеспе", en: "Wok and noodles" } },
  { id: "salads", name: { ru: "Салаты", kk: "Салаттар", en: "Salads" } },
  { id: "hot",    name: { ru: "Горячее", kk: "Ыстық тағамдар", en: "Mains" } },
  { id: "dessert",name: { ru: "Десерты", kk: "Десерттер", en: "Desserts" } }
];

window.MENU = [
  { id: "duck-whole", cat: "duck", price: 18900, weight: "1,8 кг", tags: ["hit"], img: "",
    name: { ru: "Утка по-пекински целиком", en: "Whole Peking duck" },
    desc: { ru: "Разделка у стола, блинчики, огурец, лук-порей, соус хойсин", en: "Carved at the table, pancakes, cucumber, leek, hoisin" } },
  { id: "duck-half", cat: "duck", price: 9900, weight: "900 г", tags: [], img: "",
    name: { ru: "Утка по-пекински, половина", en: "Half Peking duck" },
    desc: { ru: "Блинчики, огурец, лук-порей, соус хойсин", en: "Pancakes, cucumber, leek, hoisin" } },
  { id: "duck-soup", cat: "duck", price: 2900, weight: "350 г", tags: [], img: "",
    name: { ru: "Суп из утиного бульона", en: "Duck broth soup" },
    desc: { ru: "Бульон на костях утки, тофу, зелень", en: "Duck bone broth, tofu, greens" } },

  { id: "phila", cat: "sushi", price: 4900, weight: "8 шт", tags: ["hit"], img: "",
    name: { ru: "Филадельфия", en: "Philadelphia roll" },
    desc: { ru: "Лосось, сливочный сыр, огурец", en: "Salmon, cream cheese, cucumber" } },
  { id: "dragon", cat: "sushi", price: 5400, weight: "8 шт", tags: [], img: "",
    name: { ru: "Ролл «Дракон»", en: "Dragon roll" },
    desc: { ru: "Угорь, авокадо, соус унаги, кунжут", en: "Eel, avocado, unagi sauce, sesame" } },
  { id: "spicy-tuna", cat: "sushi", price: 4600, weight: "8 шт", tags: ["spicy"], img: "",
    name: { ru: "Острый тунец", en: "Spicy tuna roll" },
    desc: { ru: "Тунец, спайси-соус, зелёный лук", en: "Tuna, spicy sauce, spring onion" } },
  { id: "avocado-maki", cat: "sushi", price: 2400, weight: "6 шт", tags: ["veg"], img: "",
    name: { ru: "Маки с авокадо", en: "Avocado maki" },
    desc: { ru: "Авокадо, рис, нори", en: "Avocado, rice, nori" } },
  { id: "set-golden", cat: "sushi", price: 12900, weight: "32 шт", tags: ["hit"], img: "",
    name: { ru: "Сет Golden на компанию", en: "Golden sharing set" },
    desc: { ru: "Филадельфия, Дракон, острый тунец, маки с огурцом", en: "Philadelphia, Dragon, spicy tuna, cucumber maki" } },

  { id: "tomyum", cat: "soups", price: 4500, weight: "450 мл", tags: ["spicy", "hit"], img: "",
    name: { ru: "Том-ям с креветками", en: "Tom yum with prawns" },
    desc: { ru: "Кокосовое молоко, креветки, грибы, лемонграсс, рис", en: "Coconut milk, prawns, mushrooms, lemongrass, rice" } },
  { id: "ramen", cat: "soups", price: 3900, weight: "500 мл", tags: ["hit"], img: "",
    name: { ru: "Рамен с чашу", en: "Chashu ramen" },
    desc: { ru: "Свиной бульон, пшеничная лапша, яйцо ажитама, нори", en: "Pork broth, wheat noodles, ajitama egg, nori" } },
  { id: "pho", cat: "soups", price: 3500, weight: "500 мл", tags: [], img: "",
    name: { ru: "Фо-бо с говядиной", en: "Pho bo" },
    desc: { ru: "Говяжий бульон, рисовая лапша, кинза, лайм", en: "Beef broth, rice noodles, coriander, lime" } },
  { id: "kuksi", cat: "soups", price: 3200, weight: "500 мл", tags: ["spicy"], img: "",
    name: { ru: "Кукси", en: "Kuksi" },
    desc: { ru: "Холодный бульон, пшеничная лапша, говядина, овощи", en: "Cold broth, wheat noodles, beef, vegetables" } },

  { id: "wok-chicken", cat: "wok", price: 3800, weight: "380 г", tags: ["hit"], img: "",
    name: { ru: "Удон с курицей терияки", en: "Chicken teriyaki udon" },
    desc: { ru: "Удон, курица, овощи, соус терияки", en: "Udon, chicken, vegetables, teriyaki" } },
  { id: "wok-beef", cat: "wok", price: 4200, weight: "380 г", tags: ["spicy"], img: "",
    name: { ru: "Гречневая лапша с говядиной", en: "Soba with beef" },
    desc: { ru: "Соба, говядина, перец чили, устричный соус", en: "Soba, beef, chili, oyster sauce" } },
  { id: "padthai", cat: "wok", price: 4400, weight: "350 г", tags: [], img: "",
    name: { ru: "Пад-тай с креветками", en: "Prawn pad thai" },
    desc: { ru: "Рисовая лапша, креветки, арахис, тамаринд", en: "Rice noodles, prawns, peanuts, tamarind" } },
  { id: "wok-veg", cat: "wok", price: 2900, weight: "330 г", tags: ["veg"], img: "",
    name: { ru: "Рис с овощами и тофу", en: "Fried rice with tofu" },
    desc: { ru: "Жареный рис, тофу, овощи, кунжут", en: "Fried rice, tofu, vegetables, sesame" } },

  { id: "chuka", cat: "salads", price: 2600, weight: "180 г", tags: ["veg"], img: "",
    name: { ru: "Чука с ореховым соусом", en: "Chuka with nut sauce" },
    desc: { ru: "Водоросли чука, ореховый соус, кунжут", en: "Chuka seaweed, nut sauce, sesame" } },
  { id: "warm-beef", cat: "salads", price: 3900, weight: "250 г", tags: ["spicy"], img: "",
    name: { ru: "Тёплый салат с говядиной", en: "Warm beef salad" },
    desc: { ru: "Говядина, овощи, соус чили", en: "Beef, vegetables, chili sauce" } },
  { id: "cucumber", cat: "salads", price: 1900, weight: "200 г", tags: ["veg", "spicy"], img: "",
    name: { ru: "Битые огурцы", en: "Smashed cucumbers" },
    desc: { ru: "Огурцы, чеснок, кунжутное масло, чили", en: "Cucumbers, garlic, sesame oil, chili" } },

  { id: "sweet-sour", cat: "hot", price: 4600, weight: "320 г", tags: ["hit"], img: "",
    name: { ru: "Свинина в кисло-сладком соусе", en: "Sweet and sour pork" },
    desc: { ru: "Свинина в кляре, перец, ананас", en: "Battered pork, peppers, pineapple" } },
  { id: "gongbao", cat: "hot", price: 4300, weight: "300 г", tags: ["spicy"], img: "",
    name: { ru: "Курица гунбао", en: "Kung pao chicken" },
    desc: { ru: "Курица, арахис, сычуаньский перец", en: "Chicken, peanuts, Sichuan pepper" } },
  { id: "mapo", cat: "hot", price: 3400, weight: "300 г", tags: ["veg", "spicy"], img: "",
    name: { ru: "Тофу мапо", en: "Mapo tofu" },
    desc: { ru: "Тофу, соус доубаньцзян, рис", en: "Tofu, doubanjiang, rice" } },

  { id: "mochi", cat: "dessert", price: 1900, weight: "3 шт", tags: ["veg"], img: "",
    name: { ru: "Моти", en: "Mochi" },
    desc: { ru: "Манго, клубника, матча", en: "Mango, strawberry, matcha" } },
  { id: "banana", cat: "dessert", price: 2200, weight: "200 г", tags: ["veg"], img: "",
    name: { ru: "Банан в карамели", en: "Caramelised banana" },
    desc: { ru: "С кунжутом и шариком мороженого", en: "With sesame and a scoop of ice cream" } }
];

/* Хиты для главной страницы (id из MENU) */
window.MENU_HITS = ["duck-whole", "tomyum", "ramen", "phila", "wok-chicken", "sweet-sour"];
