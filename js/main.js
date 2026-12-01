/* Общий каркас: шапка, подвал, языки, «открыто сейчас», плавающий WhatsApp. */
(function () {
  const L = window.LINKS;
  const LANGS = ["ru", "kk", "en"];
  const LABEL = { ru: "RU", kk: "KZ", en: "EN" };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = store.get("gb-lang");
  if (!LANGS.includes(lang)) lang = "ru";

  const GB = window.GB = {
    get lang() { return lang; },
    listeners: [],
    t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key; },
    loc(obj) { if (!obj) return ""; if (typeof obj === "string") return obj; return obj[lang] || obj.ru || obj.en || ""; },
    price(n) { return n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₸"; },
    onLang(fn) { this.listeners.push(fn); fn(); },
    esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
    wa(text) { return "https://wa.me/" + L.wa + "?text=" + encodeURIComponent(text); },
    toast(msg) {
      let el = document.querySelector(".toast");
      if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
      el.textContent = msg; el.classList.add("show");
      clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 1800);
    },
    store
  };

  GB.BIRD = '<svg viewBox="0 0 200 160" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M14 98 C48 70 82 66 104 86 C114 58 140 30 186 22 C168 46 152 74 138 96 C124 118 96 128 70 124 C50 121 32 112 14 98 Z"/>' +
    '<path d="M104 86 C96 100 84 108 68 110"/>' +
    '<path d="M138 96 C150 108 158 122 160 140"/><path d="M128 106 C136 120 138 132 136 148"/>' +
    '<path d="M14 98 L2 92"/><circle cx="26" cy="96" r="1.6" fill="currentColor"/></svg>';

  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>';

  const PAGES = [
    ["index.html", "nav.home"], ["menu.html", "nav.menu"], ["bar.html", "nav.bar"], ["lunch.html", "nav.lunch"],
    ["events.html", "nav.events"], ["gallery.html", "nav.gallery"], ["about.html", "nav.about"],
    ["reviews.html", "nav.reviews"], ["contacts.html", "nav.contacts"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html");

  function header() {
    const nav = PAGES.filter(p => p[0] !== "index.html").map(([href, key]) =>
      `<a href="${href}" data-i18n="${key}"${href === here ? ' aria-current="page"' : ""}></a>`).join("");
    return `<div class="wrap">
      <a class="logo" href="index.html" aria-label="Golden Birds">${GB.BIRD}<span>Golden Birds</span></a>
      <nav class="nav" id="nav" aria-label="Main">${nav}</nav>
      <div class="lang" role="group" aria-label="Language">${LANGS.map(l => `<button type="button" data-lang="${l}">${LABEL[l]}</button>`).join("")}</div>
      <a class="btn btn--sm header-book" href="booking.html" data-i18n="cta.book"></a>
      <button class="burger" type="button" aria-controls="nav" aria-expanded="false"><span class="sr-only" data-i18n="menu.open"></span><span></span><span></span><span></span></button>
    </div>`;
  }

  function footer() {
    const links = PAGES.map(([href, key]) => `<li><a href="${href}" data-i18n="${key}"></a></li>`).join("");
    return `<div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="logo" href="index.html">${GB.BIRD}<span>Golden Birds</span></a>
          <p class="muted" data-i18n="footer.tagline" style="margin-top:1rem"></p>
          <span class="open-state" data-open></span>
        </div>
        <div><h3 data-i18n="footer.visit"></h3><ul>
          <li data-i18n="addr" class="muted"></li><li data-i18n="hours" class="muted"></li>
          <li><a href="${L.route}" target="_blank" rel="noopener" data-i18n="cta.route"></a></li></ul></div>
        <div><h3 data-i18n="footer.pages"></h3><ul>${links}</ul></div>
        <div><h3 data-i18n="footer.follow"></h3><ul>
          <li><a href="tel:${L.phone}">${L.phoneText}</a></li>
          <li><a href="https://wa.me/${L.wa}" target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a href="${L.instagram}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="${L.gis}" target="_blank" rel="noopener">2ГИС</a></li></ul></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Golden Birds</span><span data-i18n="footer.dev"></span></div>
    </div>`;
  }

  function applyI18n() {
    document.documentElement.lang = lang === "kk" ? "kk" : lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = GB.t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = GB.t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", GB.t(el.dataset.i18nAria)); });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    updateOpen();
  }

  /* Время Астаны UTC+5, часы работы 09:00–24:00 */
  function updateOpen() {
    const now = new Date();
    const h = (now.getUTCHours() + 5) % 24;
    const open = h >= 9;
    document.querySelectorAll("[data-open]").forEach(el => {
      el.classList.toggle("is-open", open);
      el.textContent = GB.t(open ? "open.now" : "open.closed");
    });
  }

  function init() {
    const h = document.getElementById("site-header");
    if (h) { h.className = "site-header"; h.innerHTML = header(); }
    const f = document.getElementById("site-footer");
    if (f) { f.className = "site-footer"; f.innerHTML = footer(); }

    const wa = document.createElement("a");
    wa.className = "wa-fab"; wa.href = "https://wa.me/" + L.wa; wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("data-i18n-aria", "cta.wa"); wa.innerHTML = WA_ICON;
    document.body.appendChild(wa);

    document.querySelectorAll("[data-bird]").forEach(el => { el.innerHTML = GB.BIRD; });

    document.addEventListener("click", e => {
      const lb = e.target.closest("[data-lang]");
      if (lb) {
        lang = lb.dataset.lang; store.set("gb-lang", lang);
        applyI18n(); GB.listeners.forEach(fn => fn());
      }
      const bg = e.target.closest(".burger");
      if (bg) {
        const nav = document.getElementById("nav");
        const open = nav.classList.toggle("open");
        bg.setAttribute("aria-expanded", open);
      }
    });

    applyI18n();
    setInterval(updateOpen, 60000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
