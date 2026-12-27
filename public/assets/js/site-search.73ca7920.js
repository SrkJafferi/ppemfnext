/*
 * Client-side site search for the static PPEMF clone.
 * Mirrors WordPress behaviour: search forms submit to /?s=query and the results are
 * rendered in place of the homepage content (reads /search-index.json).
 */
(function () {
  "use strict";
  var params = new URLSearchParams(window.location.search);
  var query = (params.get("s") || "").trim();
  if (!query) return;

  if (window.location.pathname !== "/") {
    window.location.replace("/?s=" + encodeURIComponent(query));
    return;
  }

  var homeContent = document.querySelector(".page-wrapper .elementor-21");
  if (!homeContent) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function excerpt(text, at, len) {
    var start = Math.max(0, at - 70);
    var s = text.slice(start, start + len);
    return (start > 0 ? "…" : "") + s + (start + len < text.length ? "…" : "");
  }

  var section = document.createElement("div");
  section.className = "ppemf-search-page";
  section.innerHTML =
    '<section class="page-header">' +
    '<div class="page-header__bg" style="background-image: url(\'/wp-content/uploads/2025/04/lamps-2178743_1280.webp\');"></div>' +
    '<div class="page-header__shape-1"><img src="/wp-content/themes/oment/assets/images/shapes/page-header-shape-1.png" alt="Awesome Image" /></div>' +
    '<div class="container"><div class="page-header__inner"><h2>Search</h2>' +
    '<div class="thm-breadcrumb__box"><ul class="thm-breadcrumb list-unstyled">' +
    '<li class="breadcrumb-item"><a href="/">Home &nbsp;</a></li><li class="breadcrumb-item">Search Results</li>' +
    "</ul></div></div></div></section>" +
    '<section class="ppemf-search"><div class="container">' +
    '<form class="ppemf-search__form" method="get" action="/" role="search">' +
    '<input id="ppemf-search-input" type="search" name="s" placeholder="Search pages, events and services…" aria-label="Search the site" required />' +
    '<button type="submit" class="thm-btn">Search<span class="icon-right-arrow-2"></span></button>' +
    "</form>" +
    '<p id="ppemf-search-status" class="ppemf-search__status" role="status" aria-live="polite">Searching…</p>' +
    '<div id="ppemf-search-results" class="ppemf-search__results"></div>' +
    "</div></section>";

  homeContent.style.display = "none";
  homeContent.parentNode.insertBefore(section, homeContent);
  var searchTitle = 'Search results for "' + query + '" – PAKISTAN PRINT AND ELECTRONICS MEDIA';
  var applyTitle = function () {
    if (document.title !== searchTitle) document.title = searchTitle;
  };
  var titleEl = document.querySelector("title");
  if (titleEl && window.MutationObserver) {
    new MutationObserver(applyTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
  }
  window.addEventListener("load", function () { setTimeout(applyTitle, 0); });
  setTimeout(applyTitle, 800);

  var inputEl = document.getElementById("ppemf-search-input");
  var statusEl = document.getElementById("ppemf-search-status");
  var resultsEl = document.getElementById("ppemf-search-results");
  if (inputEl) inputEl.value = query;

  fetch("/search-index.json")
    .then(function (r) { return r.json(); })
    .then(function (index) {
      var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      var hits = [];
      index.forEach(function (item) {
        var title = item.t.toLowerCase();
        var text = item.x.toLowerCase();
        var score = 0;
        var firstAt = -1;
        terms.forEach(function (term) {
          if (title.indexOf(term) !== -1) score += 6;
          var idx = text.indexOf(term);
          if (idx !== -1) {
            score += 1;
            if (firstAt === -1 || idx < firstAt) firstAt = idx;
          } else if (title.indexOf(term) === -1) {
            score -= 100;
          }
        });
        if (score > 0) hits.push({ item: item, score: score, at: Math.max(firstAt, 0) });
      });
      hits.sort(function (a, b) { return b.score - a.score; });

      statusEl.textContent = hits.length
        ? hits.length + " result" + (hits.length === 1 ? "" : "s") + ' for "' + query + '"'
        : 'No results found for "' + query + '". Try another keyword.';

      resultsEl.innerHTML = hits
        .slice(0, 24)
        .map(function (h) {
          var it = h.item;
          var snippet = excerpt(it.x, h.at, 180);
          return (
            '<a class="ppemf-result" href="' + it.u + '">' +
            '<span class="ppemf-result__kind">' + esc(it.k) + "</span>" +
            '<h3 class="ppemf-result__title">' + esc(it.t) + "</h3>" +
            '<p class="ppemf-result__text">' + esc(snippet) + "</p>" +
            '<span class="ppemf-result__more">Read More <span class="icon-right-arrow-2"></span></span>' +
            "</a>"
          );
        })
        .join("");
    })
    .catch(function () {
      statusEl.textContent = "Search is temporarily unavailable. Please try again.";
    });
})();
