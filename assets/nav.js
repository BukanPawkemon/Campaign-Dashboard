// Shared site chrome for the Dalang - Campaign Dashboard user guide.
// Custom elements <site-nav current="key"> and <site-footer> keep nav,
// mobile slide-over drawer, On This Page rail, and pager consistent.
(function () {
  var TOP_LEVEL = [
    { key: "home", href: "index.html", label: "Home" },
    { key: "getting-started", href: "getting-started.html", label: "Getting Started" },
  ];

  var PAGES = [
    { group: "About", items: [
      { key: "philosophy", href: "philosophy.html", label: "Philosophy" },
      { key: "background", href: "background.html", label: "Background" },
      { key: "compare", href: "compare.html", label: "How Dalang Compares" },
      { key: "faq", href: "faq.html", label: "FAQ" },
      { key: "legal", href: "legal.html", label: "Legal & Sources" },
    ] },
    { group: "Preparation", items: [
      { key: "story", href: "story.html", label: "Story" },
      { key: "gameplay", href: "gameplay.html", label: "Gameplay" },
      { key: "campaign-prep", href: "campaign-prep.html", label: "Campaign Prep" },
      { key: "maps", href: "maps.html", label: "Setting Up a Map" },
      { key: "npc", href: "npc.html", label: "NPC" },
      { key: "job-board", href: "job-board.html", label: "Job Board / Quest" },
      { key: "players", href: "players.html", label: "Players" },
    ] },
    { group: "Running a Session", items: [
      { key: "running-a-session", href: "running-a-session.html", label: "Running a Live Session" },
      { key: "player-window", href: "player-window.html", label: "The Player Window" },
      { key: "event-log", href: "event-log.html", label: "Event Log" },
    ] },
    { group: "Reference", items: [
      { key: "compendium", href: "compendium.html", label: "Compendium" },
      { key: "dice-roller", href: "dice-roller.html", label: "Dice Roller" },
    ] },
    { group: "Settings", items: [
      { key: "campaign-settings", href: "campaign-settings.html", label: "Campaign Settings" },
      { key: "player-guide", href: "player-guide.html", label: "Player Guide" },
      { key: "library", href: "library.html", label: "Library" },
    ] },
    { group: "Dalang Web", items: [
      { key: "dalang-web", href: "dalang-web.html", label: "Using Dalang Web" },
    ] },
    { group: "Get the App", items: [
      { key: "download", href: "download.html", label: "Download" },
    ] },
  ];

  var FLAT_PAGES = TOP_LEVEL.slice();
  PAGES.forEach(function (g) {
    g.items.forEach(function (item) { FLAT_PAGES.push(item); });
  });

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildNavListHtml(current) {
    var html = "<ol>";
    TOP_LEVEL.forEach(function (item) {
      var cls = item.key === current ? ' class="active"' : "";
      html += '<li><a href="' + item.href + '"' + cls + ">" + escapeHtml(item.label) + "</a></li>";
    });
    PAGES.forEach(function (group) {
      html += '<li class="group-label">' + escapeHtml(group.group) + "</li>";
      group.items.forEach(function (item) {
        var cls = item.key === current ? ' class="active"' : "";
        html += '<li><a href="' + item.href + '"' + cls + ">" + escapeHtml(item.label) + "</a></li>";
      });
    });
    html += "</ol>";
    return html;
  }

  var SEARCH_SVG =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'
    + '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var MENU_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'
    + '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';
  var CLOSE_SVG =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'
    + '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  var EXT_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M6 3h7v7"/><path d="M13 3L5 11"/></svg>';

  function injectTopbar(current) {
    if (document.querySelector(".site-topbar")) return;
    var shortcut = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
      ? "⌘K"
      : "Ctrl K";

    var bar = document.createElement("header");
    bar.className = "site-topbar";
    bar.innerHTML =
      '<div class="site-topbar-inner">'
      + '<div class="site-topbar-left">'
      + '<button type="button" id="mobile-menu-open" class="mobile-menu-btn" aria-label="Open guide menu" aria-expanded="false">' + MENU_SVG + "</button>"
      + '<a class="site-topbar-brand" href="https://dalang.page/" aria-label="Dalang home">'
      + '<img src="images/dalang-wordmark.svg" alt="Dalang" /></a>'
      + '<span class="site-topbar-badge">User Guide</span>'
      + "</div>"
      + '<div class="site-topbar-search-wrap">'
      + '<button type="button" class="site-topbar-search-pill" data-guide-search aria-label="Search the guide" title="Search the guide (' + escapeHtml(shortcut) + ')">'
      + SEARCH_SVG
      + "<span>Search guide, maps, shortcuts...</span>"
      + "<kbd>" + escapeHtml(shortcut) + "</kbd>"
      + "</button>"
      + "</div>"
      + '<div class="site-topbar-right">'
      + '<nav class="site-topbar-links" aria-label="Guide quick links">'
      + '<a href="index.html#whats-new">What\'s new</a>'
      + '<a href="index.html#guide">Topics</a>'
      + '<a href="faq.html">FAQ</a>'
      + "</nav>"
      + '<span class="site-topbar-divider" aria-hidden="true"></span>'
      + '<div class="site-topbar-actions">'
      + '<button type="button" class="mobile-search-btn" data-guide-search aria-label="Search guide">' + SEARCH_SVG + "</button>"
      + '<a class="site-topbar-ext" href="https://dalang.page/">dalang.page ' + EXT_SVG + "</a>"
      + '<a class="site-topbar-cta" href="https://app.dalang.page/">Open App</a>'
      + "</div>"
      + "</div>"
      + "</div>";
    document.body.prepend(bar);

    injectMobileDrawer(current);
    loadSearch();
  }

  function injectMobileDrawer(current) {
    if (document.getElementById("mobile-drawer")) return;
    var drawer = document.createElement("div");
    drawer.id = "mobile-drawer";
    drawer.className = "mobile-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Guide navigation");
    drawer.hidden = true;
    drawer.innerHTML =
      '<div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>'
      + '<nav class="mobile-drawer-panel" aria-label="Mobile guide index">'
      + '<div class="mobile-drawer-head">'
      + '<span class="mobile-drawer-title">Guide Contents</span>'
      + '<button type="button" class="mobile-drawer-close" id="mobile-menu-close" aria-label="Close guide menu">' + CLOSE_SVG + "</button>"
      + "</div>"
      + '<div class="mobile-drawer-links">' + buildNavListHtml(current) + "</div>"
      + '<div class="mobile-drawer-foot">'
      + '<a class="mobile-drawer-ext" href="https://dalang.page/">dalang.page ' + EXT_SVG + "</a>"
      + "</div>"
      + "</nav>";
    document.body.appendChild(drawer);

    var openBtn = document.getElementById("mobile-menu-open");
    var closeBtn = document.getElementById("mobile-menu-close");
    var backdrop = document.getElementById("mobile-drawer-backdrop");

    function setOpen(open) {
      drawer.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
      if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if (openBtn) openBtn.addEventListener("click", function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) setOpen(false);
    });
  }

  function injectPageRail() {
    var layout = document.querySelector(".layout");
    var main = document.querySelector(".layout main");
    if (!layout || !main || layout.querySelector(".page-rail")) return;

    var headings = [];
    main.querySelectorAll("h2[id], section[id] > h2, h3[id]").forEach(function (h) {
      var id = h.id || (h.parentElement && h.parentElement.id);
      if (!id) return;
      var text = (h.textContent || "").trim();
      if (!text) return;
      headings.push({ id: id, text: text, sub: h.tagName === "H3" });
    });

    var tocCard = "";
    if (headings.length >= 2) {
      tocCard =
        '<div class="rail-card">'
        + '<div class="rail-heading">On This Page</div>'
        + '<ul class="rail-toc">'
        + headings.slice(0, 12).map(function (item) {
            var cls = item.sub ? ' class="is-sub"' : "";
            return '<li><a href="#' + escapeHtml(item.id) + '"' + cls + ">" + escapeHtml(item.text) + "</a></li>";
          }).join("")
        + "</ul>"
        + "</div>";
    }

    var shortcutKey = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
      ? "⌘K"
      : "Ctrl+K";

    var rail = document.createElement("aside");
    rail.className = "page-rail";
    rail.setAttribute("aria-label", "Page outline and shortcuts");
    rail.innerHTML =
      tocCard
      + '<div class="rail-shortcuts-title">Quick Shortcuts</div>'
      + '<div class="rail-shortcut"><span>Search Guide</span><kbd>' + escapeHtml(shortcutKey) + "</kbd></div>"
      + '<div class="rail-shortcut"><span>Quick Search</span><kbd>/</kbd></div>'
      + '<div class="rail-shortcut"><span>Player Fullscreen</span><kbd>F11</kbd></div>';
    layout.appendChild(rail);
  }

  function loadSearch() {
    if (document.querySelector("script[data-guide-search-js]")) return;
    var s = document.createElement("script");
    s.src = "assets/search.js";
    s.defer = true;
    s.setAttribute("data-guide-search-js", "");
    document.head.appendChild(s);
  }

  class SiteNav extends HTMLElement {
    connectedCallback() {
      var current = this.getAttribute("current") || "";
      injectTopbar(current);
      this.setAttribute("aria-label", "Site navigation");
      this.classList.add("toc");
      this.innerHTML = '<div class="toc-label">Guide Index</div>' + buildNavListHtml(current);
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectPageRail);
      } else {
        injectPageRail();
      }
    }
  }

  var DISCORD_ICON = '<svg class="discord-icon" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">'
    + '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.522 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>'
    + "</svg>";

  function buildPagerHtml() {
    var nav = document.querySelector("site-nav");
    var cur = nav ? nav.getAttribute("current") : "";
    if (!cur || cur === "home") return "";
    var idx = -1;
    for (var i = 0; i < FLAT_PAGES.length; i++) {
      if (FLAT_PAGES[i].key === cur) { idx = i; break; }
    }
    if (idx === -1) return "";
    var prev = idx > 0 ? FLAT_PAGES[idx - 1] : null;
    var next = idx < FLAT_PAGES.length - 1 ? FLAT_PAGES[idx + 1] : null;
    if (!prev && !next) return "";
    var html = '<nav class="pager" aria-label="Guide page navigation">';
    if (prev) {
      html += '<a class="pager-prev" href="' + prev.href + '"><span class="pager-kicker">&larr; Previous</span><span class="pager-title">' + escapeHtml(prev.label) + "</span></a>";
    }
    if (next) {
      html += '<a class="pager-next" href="' + next.href + '"><span class="pager-kicker">Next &rarr;</span><span class="pager-title">' + escapeHtml(next.label) + "</span></a>";
    }
    html += "</nav>";
    return html;
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML =
        buildPagerHtml()
        + '<div class="footer-cta">'
        + "<div><strong>Dalang Web</strong> runs all of this from a browser, free during the beta, "
        + "with a live read-only link for your players.</div>"
        + '<a class="footer-cta-btn" href="https://app.dalang.page/">Create a free account</a>'
        + "</div>"
        + '<div class="footer-links">Dalang, Campaign Dashboard User Guide &middot; '
        + '<a href="index.html">Home</a> &middot; '
        + '<a href="https://dalang.page/">dalang.page</a> &middot; '
        + '<a href="download.html">Download</a> &middot; '
        + '<a href="https://github.com/BukanPawkemon/Campaign-Dashboard">GitHub</a> &middot; '
        + '<a href="https://discord.gg/Q7CKz9Sbw" class="discord-link">' + DISCORD_ICON + " Discord</a></div>";
    }
  }

  if (!customElements.get("site-nav")) customElements.define("site-nav", SiteNav);
  if (!customElements.get("site-footer")) customElements.define("site-footer", SiteFooter);
})();
