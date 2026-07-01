/* ============================================================
   The UAP Timeline — application logic
   Renders the timeline, filters, era nav, theme toggle, and the
   detail modal (with live Wikipedia summaries via WikiClient).
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.UAP_DATA;
  var events = DATA.events.slice().sort(function (a, b) { return a.year - b.year; });
  var eventById = {};
  events.forEach(function (ev) { eventById[ev.id] = ev; });

  var activeCategories = new Set(Object.keys(DATA.categories));

  /* ---------------- Theme ---------------- */

  function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem("theme"); } catch (e) { /* private mode */ }
    var prefersDark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored || (prefersDark ? "dark" : "light"));

    document.getElementById("theme-toggle").addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark"
        ? "light" : "dark";
      setTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  /* ---------------- Helpers ---------------- */

  function categoryColor(catId) {
    var cat = DATA.categories[catId];
    return cat ? "var(" + cat.cssVar + ")" : "var(--link)";
  }

  function primaryColor(ev) {
    return categoryColor(ev.categories[0]);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------------- Filters ---------------- */

  function renderFilters() {
    var wrap = document.getElementById("category-filters");
    Object.keys(DATA.categories).forEach(function (catId) {
      var cat = DATA.categories[catId];
      var count = events.filter(function (ev) {
        return ev.categories.indexOf(catId) !== -1;
      }).length;

      var chip = el("button", "filter-chip");
      chip.style.setProperty("--chip-color", "var(" + cat.cssVar + ")");
      chip.setAttribute("aria-pressed", "true");
      chip.dataset.category = catId;

      chip.appendChild(el("span", "swatch"));
      chip.appendChild(el("span", null, cat.label));
      chip.appendChild(el("span", "count", String(count)));

      chip.addEventListener("click", function () {
        if (activeCategories.has(catId)) {
          activeCategories.delete(catId);
          chip.classList.add("inactive");
          chip.setAttribute("aria-pressed", "false");
        } else {
          activeCategories.add(catId);
          chip.classList.remove("inactive");
          chip.setAttribute("aria-pressed", "true");
        }
        applyFilters();
      });

      wrap.appendChild(chip);
    });
  }

  function applyFilters() {
    document.querySelectorAll(".event").forEach(function (node) {
      var cats = node.dataset.categories.split(",");
      var visible = cats.some(function (c) { return activeCategories.has(c); });
      node.classList.toggle("hidden-by-filter", !visible);
    });
  }

  /* ---------------- Timeline rendering ---------------- */

  function renderTimeline() {
    var container = document.getElementById("timeline");
    var side = 0; // alternate left/right

    DATA.eras.forEach(function (era) {
      var eraEvents = events.filter(function (ev) { return ev.era === era.id; });
      if (!eraEvents.length) return;

      var band = el("div", "era-band");
      band.id = "era-" + era.id;
      band.appendChild(el("h2", null, era.label));
      band.appendChild(el("div", "era-range", era.range));
      container.appendChild(band);

      eraEvents.forEach(function (ev) {
        container.appendChild(buildEventNode(ev, side % 2 === 0 ? "left" : "right"));
        side++;
      });
    });
  }

  function buildEventNode(ev, sideClass) {
    var row = el("div", "event " + sideClass);
    row.id = "tl-" + ev.id;
    row.dataset.categories = ev.categories.join(",");
    row.style.setProperty("--event-color", primaryColor(ev));

    var card = el("button", "event-card");
    card.setAttribute("aria-haspopup", "dialog");
    card.appendChild(el("div", "event-date", ev.dateLabel));
    card.appendChild(el("h3", "event-title", ev.title));
    card.appendChild(el("p", "event-summary", ev.summary));

    var cats = el("div", "event-cats");
    ev.categories.forEach(function (catId) {
      cats.appendChild(el("span", "cat-tag", DATA.categories[catId].label));
    });
    card.appendChild(cats);

    card.addEventListener("click", function () { openModal(ev.id); });
    row.appendChild(card);
    return row;
  }

  /* ---------------- Era nav ---------------- */

  function renderEraNav() {
    var nav = document.getElementById("era-nav");
    DATA.eras.forEach(function (era) {
      var link = el("a", null, era.label);
      link.href = "#era-" + era.id;
      nav.appendChild(link);
    });

    // Highlight the era band currently in view
    var links = nav.querySelectorAll("a");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle("active",
            l.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    document.querySelectorAll(".era-band").forEach(function (band) {
      observer.observe(band);
    });
  }

  /* ---------------- Scroll-in animation ---------------- */

  function initScrollAnimation() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(".event").forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ---------------- Modal ---------------- */

  var backdrop = document.getElementById("modal-backdrop");
  var lastFocused = null;

  function openModal(eventId) {
    var ev = eventById[eventId];
    if (!ev) return;

    lastFocused = document.activeElement;

    document.getElementById("modal").style.setProperty("--event-color", primaryColor(ev));
    document.getElementById("modal-date").textContent = ev.dateLabel;
    document.getElementById("modal-title").textContent = ev.title;
    document.getElementById("modal-summary").textContent = ev.summary;
    document.getElementById("modal-significance").textContent = ev.significance;

    var tags = document.getElementById("modal-tags");
    tags.innerHTML = "";
    ev.categories.forEach(function (catId) {
      var tag = el("span", "cat-tag", DATA.categories[catId].label);
      tag.style.borderLeft = "3px solid " + categoryColor(catId);
      tag.style.paddingLeft = "0.5rem";
      tags.appendChild(tag);
    });

    var figures = document.getElementById("modal-figures");
    figures.textContent = (ev.figures && ev.figures.length)
      ? "Key figures: " + ev.figures.join(" · ") : "";

    renderConnections(ev);
    renderReferences(ev);
    renderWikiPanel(ev);

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();

    if (history.replaceState) {
      history.replaceState(null, "", "#" + ev.id);
    }
  }

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (history.replaceState) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function renderConnections(ev) {
    var wrap = document.getElementById("modal-connections-wrap");
    var list = document.getElementById("modal-connections");
    list.innerHTML = "";

    var valid = (ev.connections || []).filter(function (id) { return eventById[id]; });
    wrap.style.display = valid.length ? "" : "none";

    valid.forEach(function (id) {
      var target = eventById[id];
      var btn = el("button", "connection-link");
      btn.style.setProperty("--conn-color", primaryColor(target));
      btn.appendChild(el("span", "conn-date", target.dateLabel));
      btn.appendChild(document.createTextNode(target.title));
      btn.addEventListener("click", function () {
        openModal(id);
        var row = document.getElementById("tl-" + id);
        if (row) row.classList.add("visible");
      });
      list.appendChild(btn);
    });
  }

  function renderReferences(ev) {
    var wrap = document.getElementById("modal-references-wrap");
    var list = document.getElementById("modal-references");
    list.innerHTML = "";

    var refs = ev.references || [];
    wrap.style.display = refs.length ? "" : "none";

    refs.forEach(function (ref) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = ref.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = ref.label;
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function renderWikiPanel(ev) {
    var panel = document.getElementById("wiki-panel");
    var content = document.getElementById("wiki-content");

    if (!ev.wikipedia) {
      panel.style.display = "none";
      return;
    }
    panel.style.display = "";
    content.innerHTML = "";
    content.appendChild(el("p", "wiki-loading", "Loading live summary…"));

    var requestedId = ev.id;
    WikiClient.getSummary(ev.wikipedia).then(function (data) {
      // Ignore if the user has navigated to another event meanwhile
      if (window.location.hash !== "#" + requestedId &&
          document.getElementById("modal-title").textContent !== ev.title) return;

      content.innerHTML = "";
      if (data.thumbnail) {
        var img = document.createElement("img");
        img.src = data.thumbnail;
        img.alt = data.title;
        img.loading = "lazy";
        content.appendChild(img);
      }
      var textWrap = el("div", "wiki-text");
      textWrap.appendChild(el("p", null, data.extract || "No summary available."));
      var link = document.createElement("a");
      link.className = "wiki-link";
      link.href = data.pageUrl;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Read the full article: " + data.title + " →";
      textWrap.appendChild(link);
      content.appendChild(textWrap);
    }).catch(function () {
      content.innerHTML = "";
      content.appendChild(el("p", "wiki-error",
        "Live Wikipedia summary unavailable (offline or article moved). " +
        "The curated content above stands on its own."));
    });
  }

  function initModal() {
    document.getElementById("modal-close").addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !backdrop.hidden) closeModal();
    });
  }

  /* ---------------- Deep links (#event-id) ---------------- */

  function openFromHash() {
    var id = window.location.hash.slice(1);
    if (id && eventById[id]) {
      var row = document.getElementById("tl-" + id);
      if (row) {
        row.classList.add("visible");
        row.scrollIntoView({ block: "center" });
      }
      openModal(id);
    }
  }

  /* ---------------- Boot ---------------- */

  initTheme();
  renderFilters();
  renderTimeline();
  renderEraNav();
  initScrollAnimation();
  initModal();
  openFromHash();
  // Modal navigation updates the hash via replaceState (no hashchange event),
  // so this only fires for genuine user/browser-driven hash changes.
  window.addEventListener("hashchange", openFromHash);
})();
