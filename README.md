# Golden Birds — сайт ресторана

Многостраничный сайт паназиатского ресторана Golden Birds (Астана, ул. Акмешит, 1А). Чистые HTML/CSS/JS, без сборки — работает на GitHub Pages / Cloudflare Pages.

## Страницы
`index` · `menu` (корзина навынос → WhatsApp) · `bar` · `lunch` · `events` (заявка на банкет → WhatsApp) · `booking` (бронь → WhatsApp) · `gallery` · `about` · `reviews` · `contacts` · `404`

## Где что менять
- **Тексты RU/KZ/EN** — `js/i18n.js`
- **Меню и цены** — `data/menu.js` (сейчас ДЕМО-цены, заменить на реальные)
- **Бар, бизнес-ланч, галерея, отзывы, контакты** — `data/extra.js`
- **Фото блюд** — положить в `img/menu/` и указать путь в поле `img`; галерея — `img/gallery/`
- **Отзывы** — только реальные, с согласия гостей, в `window.REVIEWS`
- Домен для canonical/sitemap — `sitemap.xml`, `robots.txt` и `<link rel="canonical">` в страницах

Разработано gDev
