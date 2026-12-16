(function () {
  "use strict";

  // All entries are invented DEMO DATA. URLs use the reserved example.com domain.
  var DEMO = [
    { t: "How retrieval-augmented LLMs fetch documents", u: "https://example.com/llm/retrieval-basics", s: "Retrieval pipelines embed a query, fetch nearby documents, and pass them to a language model as context.", k: "llm retrieval rag embeddings" },
    { t: "Why LLM answers need citations", u: "https://example.com/llm/citations", s: "Citations let readers check whether a generated answer matches the retrieved source text.", k: "llm retrieval citations answers" },
    { t: "Chunking strategies for retrieval", u: "https://example.com/llm/chunking", s: "Smaller chunks improve precision while larger chunks keep more context for the model.", k: "llm retrieval chunking rag" },
    { t: "COPPA explained for parents", u: "https://example.com/privacy/coppa-parents", s: "COPPA is a US law about collecting personal information from children under 13 online.", k: "coppa children privacy parents law" },
    { t: "COPPA checklist for school software", u: "https://example.com/privacy/coppa-schools", s: "Schools reviewing tools for children can check what data is collected and who controls the settings.", k: "coppa schools children privacy" },
    { t: "Family controls: what parents can switch off", u: "https://example.com/family/controls", s: "Parental control dashboards let a parent disable features on a child's account.", k: "family parents controls children settings" },
    { t: "A short history of search engines", u: "https://example.com/search/history", s: "Search engines moved from directories to link-based ranking to today's mix of ranking and generated answers.", k: "search engines history ranking" },
    { t: "How search ranking works (simplified)", u: "https://example.com/search/ranking", s: "Ranking combines relevance signals such as query terms, page quality and freshness.", k: "search engines ranking relevance" },
    { t: "Classic web search vs AI summaries", u: "https://example.com/search/classic-vs-ai", s: "Classic results list links; AI summaries paraphrase several sources into one block of text.", k: "search ai summaries engines compare" },
    { t: "Homework help: finding reliable sources", u: "https://example.com/homework/reliable-sources", s: "Students can compare several sources and note who wrote each one before relying on it.", k: "homework help students sources" },
    { t: "Homework help: writing in your own words", u: "https://example.com/homework/own-words", s: "Practising your own explanations builds understanding better than copying a generated answer.", k: "homework help students writing ai" },
    { t: "Image search tools and visual lookup", u: "https://example.com/search/visual-lookup", s: "Visual search lets you point a camera at an object and look up matches.", k: "lens image visual search camera" }
  ];

  var FEATURES = { overviews: "AI Overviews", aimode: "AI Mode", lens: "Lens", gemini: "Gemini for children" };
  var state = { ai: true, features: { overviews: true, aimode: true, lens: true, gemini: true } };

  var $ = function (id) { return document.getElementById(id); };
  var toggle = $("ai-toggle"), input = $("q");

  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function match(query) {
    var words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return DEMO.slice();
    var scored = DEMO.map(function (e) {
      var hay = (e.t + " " + e.s + " " + e.k).toLowerCase(), score = 0;
      words.forEach(function (w) { if (hay.indexOf(w) !== -1) score += (e.t.toLowerCase().indexOf(w) !== -1 ? 2 : 1); });
      return { e: e, score: score };
    }).filter(function (x) { return x.score > 0; });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.map(function (x) { return x.e; });
  }

  // Simple local template, no model or network involved.
  function summary(query, hits) {
    if (!hits.length) return "No demo entries matched, so there is nothing to summarise.";
    var top = hits.slice(0, 3);
    var intro = query.trim() ? "For \u201c" + query.trim() + "\u201d" : "Across the demo entries";
    return intro + ", " + hits.length + " demo " + (hits.length === 1 ? "result was" : "results were") +
      " found. " + top.map(function (h) { return h.s; }).join(" ");
  }

  function aiAvailable() { return state.features.overviews || state.features.aimode; }

  function render() {
    var q = input.value, hits = match(q);
    var on = state.ai && aiAvailable();

    toggle.setAttribute("aria-checked", String(on));
    toggle.disabled = !aiAvailable();
    $("ai-state").textContent = on ? "ON" : "OFF";
    $("ai-hint").textContent = aiAvailable()
      ? (on ? "Showing a demo AI summary above results." : "Plain ranked results only.")
      : "Locked off by admin controls below.";

    $("ai-panel").hidden = !on;
    $("ai-off-note").hidden = on;
    if (on) $("ai-text").textContent = summary(q, hits);

    $("count").textContent = hits.length + " demo result" + (hits.length === 1 ? "" : "s") + " (demo data)";
    $("results").innerHTML = hits.map(function (e) {
      return "<li><h3><a href=\"" + esc(e.u) + "\" rel=\"noopener\">" + esc(e.t) + "</a></h3>" +
        "<div class=\"url\">" + esc(e.u) + " \u00b7 demo</div><p>" + esc(e.s) + "</p></li>";
    }).join("");

    var parts = Object.keys(FEATURES).map(function (k) { return FEATURES[k] + ": " + (state.features[k] ? "on" : "off"); });
    $("admin-state").textContent = parts.join(" \u00b7 ");
    $("lens-box").textContent = state.features.lens ? "" : "Lens is off for this account (no visual search in this demo).";
  }

  toggle.addEventListener("click", function () {
    if (toggle.disabled) return;
    state.ai = !state.ai;
    render();
  });
  // <button> handles Space/Enter natively; nothing extra needed for keyboard use.

  document.querySelectorAll("[data-feature]").forEach(function (cb) {
    cb.addEventListener("change", function () {
      state.features[cb.getAttribute("data-feature")] = cb.checked;
      render();
    });
  });

  $("search-form").addEventListener("submit", function (e) { e.preventDefault(); render(); });
  input.addEventListener("input", render);

  render();
})();
