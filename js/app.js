/*
 * Personal site — behaviour
 * 1. Language switching (kk / ru / en), remembered in localStorage.
 * 2. Rendering content lists from DATA (js/data.js).
 * 3. Small extras: copy-email button, fade-in on scroll.
 */
(function () {
  "use strict";

  const LANGS = ["kk", "ru", "en"];
  const STORAGE_KEY = "lang";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = "kk";

  /* ---------- helpers ---------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Pick the current language from a {kk, ru, en} object, or return a plain string.
  const pick = (value) => (value && typeof value === "object" ? value[lang] ?? value.en : value);

  const t = (key) => I18N[lang][key] ?? I18N.en[key] ?? key;

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else node.setAttribute(k, v);
    }
    for (const child of [].concat(children)) {
      if (child) node.append(child);
    }
    return node;
  }

  function savedLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return LANGS.includes(v) ? v : null;
    } catch (e) {
      return null;
    }
  }

  function storeLang(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* storage unavailable: fine */ }
  }

  /* ---------- rendering ---------- */

  function renderStatic() {
    $$("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
    $$("[data-i18n-label]").forEach((node) => { node.setAttribute("aria-label", t(node.dataset.i18nLabel)); });
    document.title = t("meta.title");
    $('meta[name="description"]').setAttribute("content", t("meta.description"));
  }

  function renderAchievements() {
    for (const [id, list] of [["#ach-uni", DATA.achievements.uni], ["#ach-school", DATA.achievements.school]]) {
      $(id).replaceChildren(...list.map((a, i) => {
        // Text becomes a link when the item has a link; desc is a small note under it.
        const title = a.link
          ? el("a", { href: a.link, rel: "noopener", text: pick(a.text) + " ↗" })
          : el("span", { text: pick(a.text) });
        return el("li", { class: "badge" }, [
          el("span", { class: "badge__num", "aria-hidden": "true", text: String(i + 1).padStart(2, "0") }),
          el("span", { class: "badge__body" }, [
            title,
            a.desc ? el("small", { class: "badge__desc", text: pick(a.desc) }) : null
          ])
        ]);
      }));
    }
  }

  // Google Skills: big counter + two rows of course chips that scroll in opposite directions.
  function renderGoogle() {
    const g = DATA.google;
    const half = Math.ceil(g.courses.length / 2);
    const rows = [g.courses.slice(0, half), g.courses.slice(half)];
    const chip = (name, i) => el("li", { class: "chip chip--" + (i % 4), text: name });

    const track = (names, hidden) => el("ul", hidden ? { class: "track", "aria-hidden": "true" } : { class: "track" }, names.map(chip));
    const marquee = (names, reverse) => el("div", { class: "marquee" + (reverse ? " marquee--rev" : "") },
      el("div", { class: "marquee__inner" }, [track(names, false), track(names, true)]));

    $("#gskills").replaceChildren(
      el("div", { class: "gskills__side" }, [
        el("span", { class: "gskills__num", text: String(g.courses.length) }),
        el("span", { class: "gskills__count", text: t("google.count") }),
        el("h3", { text: "Google Skills" }),
        el("p", { class: "gskills__meta", text: pick(g.meta) }),
        el("a", { class: "gskills__link", href: g.url, rel: "noopener", text: t("google.profile") })
      ]),
      el("div", { class: "gskills__rows" }, [marquee(rows[0], false), marquee(rows[1], true)])
    );
  }

  function renderCourses() {
    $("#course-list").replaceChildren(...DATA.courses.map((c) =>
      el("article", { class: "card" }, [
        el("span", { class: "tag-code", text: c.code }),
        el("h3", { text: pick(c.name) }),
        el("p", { class: "muted", text: pick(c.text) }),
        c.link ? el("a", { class: "card__link", href: c.link, rel: "noopener", text: t("courses.github") }) : null
      ])
    ));
  }

  function renderProjects() {
    const card = (p) => {
      const card = el("article", { class: "card card--project" }, [
        el("div", { class: "card__top" }, [
          el("span", {}, [
            el("span", { class: "pill", text: pick(p.type) }),
            p.status ? el("span", { class: "pill pill--wip", text: pick(p.status) }) : null
          ]),
          el("span", { class: "muted small", text: p.date })
        ]),
        el("h3", { class: "card__title", text: pick(p.name) }),
        p.course ? el("p", { class: "muted small", text: t("projects.course") + ": " + pick(p.course) }) : null,
        p.meta ? el("p", { class: "muted small", text: pick(p.meta) }) : null,
        el("p", { text: pick(p.summary) }),
        el("ul", { class: "list" }, pick(p.points).map((x) => el("li", { text: x }))),
        el("ul", { class: "tags" }, p.stack.map((s) => el("li", { text: s })))
      ]);
      if (p.link) {
        card.append(el("a", { class: "card__link", href: p.link, rel: "noopener", text: t("projects.link") }));
      }
      return card;
    };
    for (const [id, group] of [["#project-personal", "personal"], ["#project-school", "school"], ["#project-university", "university"]]) {
      $(id).replaceChildren(...DATA.projects.filter((p) => p.group === group).map(card));
    }
  }

  function renderSkills() {
    $("#skill-list").replaceChildren(...DATA.skills.map((group) =>
      el("div", { class: "card" }, [
        el("h3", { text: pick(group.label) }),
        el("ul", { class: "tags" }, group.items.map((s) => el("li", { text: pick(s) })))
      ])
    ));
  }

  function activityCard(a) {
    const block = el("article", { class: "card" }, [
      el("h3", { text: pick(a.role) }),
      el("p", { class: "accent", text: pick(a.org) })
    ]);
    if (a.date) block.prepend(el("span", { class: "muted small", text: pick(a.date) }));
    if (a.stats) {
      block.append(el("div", { class: "stats" }, a.stats.map((s) =>
        el("div", {}, [
          el("span", { class: "stats__num", text: s.value + s.suffix }),
          el("span", { class: "muted small", text: pick(s.label) })
        ])
      )));
    }
    block.append(el("ul", { class: "list" }, pick(a.points).map((x) => el("li", { text: x }))));
    return block;
  }

  function renderActivity() {
    $("#job-list").replaceChildren(...DATA.activity.filter((a) => a.group === "job").map(activityCard));

    // All extracurriculars share one wide card, one column per activity.
    const subs = DATA.activity.filter((a) => a.group === "extra").map((a) =>
      el("section", { class: "sub" }, [
        a.date ? el("span", { class: "muted small", text: pick(a.date) }) : null,
        el("h3", { text: pick(a.role) }),
        el("p", { class: "accent", text: pick(a.org) }),
        el("ul", { class: "list" }, pick(a.points).map((x) => el("li", { text: x })))
      ])
    );
    $("#extra-list").replaceChildren(el("article", { class: "card card--wide" }, el("div", { class: "subs" }, subs)));
    $("#hobby-list").replaceChildren(...pick(DATA.hobbies).map((h) => el("li", { text: h })));
  }

  function renderPlans() {
    $("#plan-list").replaceChildren(...DATA.plans.map((p) => el("li", { class: "card", text: pick(p) })));
  }

  function setLang(next) {
    lang = LANGS.includes(next) ? next : "kk";
    document.documentElement.lang = lang;
    $$(".lang").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    renderStatic();
    renderAchievements();
    renderGoogle();
    renderCourses();
    renderProjects();
    renderSkills();
    renderActivity();
    renderPlans();
    storeLang(lang);
  }

  /* ---------- fade-in on scroll ---------- */

  function revealOnScroll() {
    const items = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((s) => s.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach((s) => io.observe(s));
  }

  /* ---------- events ---------- */

  $$(".lang").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy");
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = t("ui.copied");
      setTimeout(() => { btn.textContent = t("contact.copy"); }, 1600);
    } catch (err) {
      btn.textContent = btn.dataset.copy;
    }
  });

  /* ---------- start ---------- */

  document.documentElement.classList.add("js");
  const browserLang = (navigator.language || "").slice(0, 2);
  setLang(savedLang() || (LANGS.includes(browserLang) ? browserLang : "kk"));
  revealOnScroll();
})();
