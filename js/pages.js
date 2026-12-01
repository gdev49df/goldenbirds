/* Логика страниц. Страница определяется по <body data-page="…">. */
(function () {
  const GB = window.GB, L = window.LINKS;
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function ph(img, alt) {
    return `<div class="ph">${GB.BIRD}${img ? `<img src="${img}" alt="${GB.esc(alt || "")}" loading="lazy">` : ""}</div>`;
  }
  function tagsHtml(tags) {
    return tags.map(t => `<span class="tag tag--${t}">${GB.t("f." + t)}</span>`).join("");
  }
  function mapFrame(el) {
    if (!el) return;
    const d = 0.006;
    const bbox = [L.lon - d * 1.6, L.lat - d, L.lon + d * 1.6, L.lat + d].join("%2C");
    el.innerHTML = `<iframe class="map" title="Golden Birds — карта" loading="lazy"
      src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${L.lat}%2C${L.lon}"></iframe>`;
  }
  const byId = id => window.MENU.find(m => m.id === id);

  /* ---------- Главная ---------- */
  if (page === "home") {
    GB.onLang(() => {
      $("#hits").innerHTML = window.MENU_HITS.map(byId).map(d => `
        <article class="dish">${ph(d.img, GB.loc(d.name))}
          <div class="dish-top"><h3>${GB.loc(d.name)}</h3><span class="price">${GB.price(d.price)}</span></div>
          <p>${GB.loc(d.desc)}</p>
          <div class="dish-foot"><div class="tags">${tagsHtml(d.tags.filter(t => t !== "hit"))}</div></div>
        </article>`).join("");
    });
    mapFrame($("#map"));
  }

  /* ---------- Меню + корзина ---------- */
  if (page === "menu") {
    let filter = "all", query = "";
    let cart = {};
    try { cart = JSON.parse(GB.store.get("gb-cart") || "{}") || {}; } catch (e) { cart = {}; }
    const save = () => GB.store.set("gb-cart", JSON.stringify(cart));

    function renderCats() {
      $("#cats").innerHTML = window.MENU_CATS.map((c, i) =>
        `<button type="button" data-cat="${c.id}" aria-pressed="${i === 0}">${GB.loc(c.name)}</button>`).join("");
    }
    function renderList() {
      const q = query.trim().toLowerCase();
      const html = window.MENU_CATS.map(c => {
        const items = window.MENU.filter(m => m.cat === c.id)
          .filter(m => filter === "all" || m.tags.includes(filter))
          .filter(m => !q || (GB.loc(m.name) + " " + GB.loc(m.desc) + " " + m.name.ru).toLowerCase().includes(q));
        if (!items.length) return "";
        return `<section class="menu-group" id="cat-${c.id}"><h2>${GB.loc(c.name)}</h2>${items.map(m => `
          <div class="row">${ph(m.img, GB.loc(m.name))}
            <div><h3>${GB.loc(m.name)} <span class="weight">${m.weight}</span></h3><p>${GB.loc(m.desc)}</p><div class="tags">${tagsHtml(m.tags)}</div></div>
            <div class="row-side"><span class="price">${GB.price(m.price)}</span>
              <button class="add" type="button" data-add="${m.id}" aria-label="${GB.t("menu.add")}: ${GB.esc(GB.loc(m.name))}">+</button></div>
          </div>`).join("")}</section>`;
      }).join("");
      $("#list").innerHTML = html || `<p class="empty">${GB.t("menu.nothing")}</p>`;
    }
    function renderCart() {
      const ids = Object.keys(cart).filter(id => byId(id) && cart[id] > 0);
      const count = ids.reduce((s, id) => s + cart[id], 0);
      const total = ids.reduce((s, id) => s + cart[id] * byId(id).price, 0);
      $("#cart-count").textContent = count;
      $("#cart-fab").classList.toggle("show", count > 0);
      $("#cart-body").innerHTML = ids.length ? ids.map(id => {
        const m = byId(id);
        return `<div class="cart-line"><strong>${GB.loc(m.name)}</strong><span class="price">${GB.price(m.price * cart[id])}</span>
          <div class="qty"><button type="button" data-dec="${id}" aria-label="−">−</button><span>${cart[id]}</span><button type="button" data-inc="${id}" aria-label="+">+</button></div></div>`;
      }).join("") : `<p class="muted">${GB.t("cart.empty")}</p>`;
      $("#cart-total").textContent = GB.price(total);
      $("#cart-send").disabled = !ids.length;
    }
    function openCart(open) {
      $("#drawer").classList.toggle("open", open);
      $("#scrim").classList.toggle("show", open);
      $("#drawer").setAttribute("aria-hidden", !open);
      if (open) $("#drawer .close").focus();
    }

    GB.onLang(() => { renderCats(); renderList(); renderCart(); });

    $("#search").addEventListener("input", e => { query = e.target.value; renderList(); });
    $("#filters").addEventListener("click", e => {
      const b = e.target.closest("[data-f]"); if (!b) return;
      filter = b.dataset.f;
      $$("#filters .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
      renderList();
    });
    $("#cats").addEventListener("click", e => {
      const b = e.target.closest("[data-cat]"); if (!b) return;
      $$("#cats button").forEach(c => c.setAttribute("aria-pressed", c === b));
      const sec = document.getElementById("cat-" + b.dataset.cat);
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    });
    document.addEventListener("click", e => {
      const a = e.target.closest("[data-add]");
      if (a) { cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; save(); renderCart(); GB.toast(GB.t("toast.added")); }
      const inc = e.target.closest("[data-inc]");
      if (inc) { cart[inc.dataset.inc]++; save(); renderCart(); }
      const dec = e.target.closest("[data-dec]");
      if (dec) { cart[dec.dataset.dec]--; if (cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec]; save(); renderCart(); }
    });
    $("#cart-fab").addEventListener("click", () => openCart(true));
    $("#scrim").addEventListener("click", () => openCart(false));
    $("#drawer .close").addEventListener("click", () => openCart(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });
    $("#cart-send").addEventListener("click", () => {
      const ids = Object.keys(cart).filter(id => byId(id));
      const total = ids.reduce((s, id) => s + cart[id] * byId(id).price, 0);
      const lines = ids.map(id => `• ${byId(id).name.ru} × ${cart[id]} — ${GB.price(byId(id).price * cart[id])}`);
      const name = $("#cart-name").value.trim(), time = $("#cart-time").value;
      const msg = ["Здравствуйте! Заказ навынос (сайт Golden Birds):", ...lines, `Итого: ${GB.price(total)}`,
        name && `Имя: ${name}`, time && `Заберу в ${time}`].filter(Boolean).join("\n");
      window.open(GB.wa(msg), "_blank", "noopener");
    });
  }

  /* ---------- Бар ---------- */
  if (page === "bar") {
    GB.onLang(() => {
      $("#bar").innerHTML = window.BAR.map(g => `<section class="menu-group"><h2>${GB.loc(g.group)}</h2>${g.items.map(i => `
        <div class="row" style="grid-template-columns:1fr auto"><div><h3>${i.name}</h3><p>${GB.loc(i.note)}</p></div>
        <span class="price">${i.price} ₸</span></div>`).join("")}</section>`).join("");
    });
  }

  /* ---------- Бизнес-ланч ---------- */
  if (page === "lunch") {
    GB.onLang(() => {
      $("#sets").innerHTML = window.LUNCH_SETS.map(s => `<div class="set">
        <h3><span>${GB.loc(s.name)}</span><span class="price">${GB.price(s.price)}</span></h3>
        <ul>${(s.items[GB.lang] || s.items.ru).map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("");
      const today = ((new Date().getUTCDay() + (new Date().getUTCHours() + 5 >= 24 ? 1 : 0)) + 6) % 7; // 0 = пн
      $("#week").innerHTML = window.LUNCH_WEEK.map((d, i) => `<div class="set"${i === today ? ' style="border-color:var(--gold)"' : ""}>
        <h3>${GB.t("day." + (i + 1))}</h3><ul>${(d[GB.lang] || d.ru).map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");
    });
  }

  /* ---------- Формы: бронь и банкет ---------- */
  function setupForm(form, build) {
    const d = form.querySelector('[name="date"]');
    if (d) d.min = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
    form.addEventListener("submit", e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form).entries());
      const err = form.querySelector(".form-error");
      const required = ["name", "phone", "date"].concat(form.querySelector('[name="time"]') ? ["time"] : []);
      if (required.some(k => !String(f[k] || "").trim())) { err.textContent = GB.t("err.required"); return; }
      if (f.time) {
        const when = new Date(`${f.date}T${f.time}:00+05:00`);
        if (when < new Date()) { err.textContent = GB.t("err.past"); return; }
      }
      err.textContent = "";
      window.open(GB.wa(build(f)), "_blank", "noopener");
    });
  }
  const dmy = d => d.split("-").reverse().join(".");
  const zoneRu = { hall: "зал", terrace: "терраса", any: "неважно" };
  if (page === "booking") {
    setupForm($("#book-form"), f => [
      "Здравствуйте! Хочу забронировать стол в Golden Birds.",
      `Дата: ${dmy(f.date)}`, `Время: ${f.time}`, `Гостей: ${f.guests}`, `Где: ${zoneRu[f.zone] || f.zone}`,
      `Имя: ${f.name}`, `Телефон: ${f.phone}`, f.comment && `Пожелания: ${f.comment}`
    ].filter(Boolean).join("\n"));
  }
  if (page === "events") {
    setupForm($("#event-form"), f => [
      "Здравствуйте! Заявка на банкет в Golden Birds.",
      `Формат: ${f.format}`, `Дата: ${dmy(f.date)}`, `Гостей: ${f.guests}`,
      `Имя: ${f.name}`, `Телефон: ${f.phone}`, f.comment && `Комментарий: ${f.comment}`
    ].filter(Boolean).join("\n"));
  }

  /* ---------- Галерея ---------- */
  if (page === "gallery") {
    let cat = "all";
    const lb = $("#lightbox");
    function render() {
      const items = window.GALLERY.map((g, i) => ({ ...g, i })).filter(g => cat === "all" || g.cat === cat);
      $("#grid").innerHTML = items.map(g => `<button type="button" data-open-img="${g.i}" aria-label="${GB.esc(GB.loc(g.alt))}">${ph(g.img, GB.loc(g.alt))}</button>`).join("");
    }
    GB.onLang(render);
    $("#gfilters").addEventListener("click", e => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      cat = b.dataset.g; $$("#gfilters .chip").forEach(c => c.setAttribute("aria-pressed", c === b)); render();
    });
    let last;
    $("#grid").addEventListener("click", e => {
      const b = e.target.closest("[data-open-img]"); if (!b) return;
      last = b; const g = window.GALLERY[b.dataset.openImg];
      $("#lb-img").innerHTML = ph(g.img, GB.loc(g.alt)).replace('class="ph"', 'class="ph" style="width:min(80vw,640px);aspect-ratio:4/5;border-radius:14px"');
      $("#lb-cap").textContent = GB.loc(g.alt);
      lb.classList.add("open"); lb.querySelector(".close").focus();
    });
    const close = () => { lb.classList.remove("open"); if (last) last.focus(); };
    lb.querySelector(".close").addEventListener("click", close);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  /* ---------- Отзывы ---------- */
  if (page === "reviews") {
    const box = $("#quotes-wrap");
    if (!window.REVIEWS.length) box.hidden = true;
    else $("#quotes").innerHTML = window.REVIEWS.map(r => `<blockquote class="quote"><p>${GB.esc(r.text)}</p><footer>${GB.esc(r.author)}${r.source ? ", " + GB.esc(r.source) : ""}</footer></blockquote>`).join("");
  }

  /* ---------- Контакты ---------- */
  if (page === "contacts") mapFrame($("#map"));
})();
