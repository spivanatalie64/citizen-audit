/* Topics + Agencies pages -- populated live from the citizen audit
   archive catalog and search endpoints. Nothing here is hand-listed:
   a topic or agency that appears in the catalog appears on these
   pages with no site edits. */
(function () {
  "use strict";
  var API = "https://track.acreetionos.org/archive";
  var page = document.body.getAttribute("data-archive-page");
  if (!page) { return; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bold(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }
  function getJSON(url) {
    var ctl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 25000) : null;
    return fetch(url, ctl ? { signal: ctl.signal } : undefined)
      .then(function (r) { return r.json(); })
      .then(function (j) { if (timer) { clearTimeout(timer); } return j; },
            function (e) { if (timer) { clearTimeout(timer); } throw e; });
  }
  function tagsOf(r) {
    return (r.tags || "").split(",").map(function (t) { return t.trim(); }).filter(Boolean);
  }
  function card(r) {
    return "<article class='result-card2'>" +
      "<p class='result-meta2'><span class='doc-number'>" + esc(r.number) + "</span> " +
      esc(r.agency || "") + (r.year ? " &middot; " + esc(r.year) : "") +
      (r.native_id ? " &middot; " + esc(r.native_id) : "") + "</p>" +
      "<h3><a href='" + esc(r.url) + "'>" + esc(r.title) + "</a></h3>" +
      (r.snippet_html ? "<p class='result-snippet2'>" + r.snippet_html + "</p>" : "") +
      "<p><a href='" + esc(r.url) + "'>Open the document</a></p></article>";
  }

  /* A bounded discovery scan: a handful of broad searches whose union
     surfaces the archive's indexed documents, so topic tags can be
     counted from the live endpoints even where the catalog does not
     yet aggregate them. Sequential, to stay well inside the archive's
     rate limits. */
  var scanPromise = null;
  function scanArchive() {
    if (scanPromise) { return scanPromise; }
    var terms = ["a", "e", "the", "chip", "washington", "state", "report", "forecast", "2024", "2025"];
    var docs = {};
    var chain = Promise.resolve();
    terms.forEach(function (t) {
      chain = chain.then(function () {
        return getJSON(API + "/search?q=" + encodeURIComponent(t) + "&limit=25")
          .then(function (d) {
            (d.results || []).forEach(function (r) { docs[r.number] = r; });
          })
          .catch(function () { /* keep what we have */ });
      });
    });
    scanPromise = chain.then(function () { return docs; });
    return scanPromise;
  }

  function catalogTopics(c) {
    var raw = c.topics || c.by_topic || c.by_tags || c.tag_counts || null;
    if (!raw) { return null; }
    var out = [];
    if (Array.isArray(raw)) {
      raw.forEach(function (it) {
        var name = it.topic || it.tag || it.name;
        var count = it.count != null ? it.count : it.documents;
        if (name) { out.push({ name: name, count: count }); }
      });
    } else if (typeof raw === "object") {
      Object.keys(raw).forEach(function (k) { out.push({ name: k, count: raw[k] }); });
    }
    return out.length ? out : null;
  }

  /* ---------------- Topics index ---------------- */
  function renderTopics() {
    var el = document.getElementById("topics-list");
    var note = document.getElementById("topics-note");
    getJSON(API + "/catalog").then(function (c) {
      var topics = catalogTopics(c);
      if (topics) {
        topics.sort(function (a, b) { return (b.count || 0) - (a.count || 0); });
        el.innerHTML = topics.map(function (t) {
          return "<div class='index-card'><h3><a href='/topic.html?topic=" +
            encodeURIComponent(t.name) + "'>" + esc(t.name) + "</a></h3>" +
            "<p class='index-meta'>" + esc(t.count) + " document" + (t.count === 1 ? "" : "s") + "</p></div>";
        }).join("");
        if (note) { note.textContent = "Built from the live archive catalog. A new topic appears here the hour it is cataloged."; }
        return;
      }
      return scanArchive().then(function (docs) {
        var counts = {};
        Object.keys(docs).forEach(function (n) {
          tagsOf(docs[n]).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
        });
        var names = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
        if (!names.length) {
          el.innerHTML = "<p class='archive-note2'>No topics are cataloged yet. The archive grows source by source.</p>";
          return;
        }
        el.innerHTML = names.map(function (t) {
          return "<div class='index-card'><h3><a href='/topic.html?topic=" +
            encodeURIComponent(t) + "'>" + esc(t) + "</a></h3>" +
            "<p class='index-meta'>" + counts[t] + " document" + (counts[t] === 1 ? "" : "s") + " in the full-text index</p></div>";
        }).join("");
        if (note) { note.textContent = "Built live from the archive's full-text index. A new topic appears here as its documents are cataloged and indexed."; }
      });
    }).catch(function () {
      el.innerHTML = "<p class='archive-note2'>The archive catalog did not answer. Try again in a moment.</p>";
    });
  }

  /* ---------------- One topic ---------------- */
  function renderTopic() {
    var topic = param("topic") || "";
    var titleEl = document.getElementById("topic-title");
    var out = document.getElementById("topic-docs");
    if (titleEl) { titleEl.textContent = topic || "Topic"; }
    document.title = (topic || "Topic") + " -- Topics -- Audit Them Externally";
    if (!topic) {
      out.innerHTML = "<p class='archive-note2'>No topic was named. <a href='/topics.html'>See all topics</a>.</p>";
      return;
    }
    out.innerHTML = "<p class='archive-note2'>Reading the archive...</p>";
    scanArchive().then(function (docs) {
      var tagged = Object.keys(docs).map(function (n) { return docs[n]; })
        .filter(function (r) { return tagsOf(r).indexOf(topic) !== -1; })
        .sort(function (a, b) { return String(a.number).localeCompare(String(b.number)); });
      if (tagged.length) {
        out.innerHTML = "<p class='archive-note2'>" + tagged.length + " document" +
          (tagged.length === 1 ? "" : "s") + " cataloged under this topic.</p>" +
          tagged.map(card).join("");
        return;
      }
      return getJSON(API + "/search?q=" + encodeURIComponent(topic) + "&limit=25").then(function (d) {
        if (!d.results || !d.results.length) {
          out.innerHTML = "<p class='archive-note2'>No documents under this topic yet. The archive grows source by source.</p>";
          return;
        }
        out.innerHTML = "<p class='archive-note2'>" + d.count + " document" +
          (d.count === 1 ? "" : "s") + " matching this topic in the full text.</p>" +
          d.results.map(card).join("");
      });
    }).catch(function () {
      out.innerHTML = "<p class='archive-note2'>The archive did not answer. Try again in a moment.</p>";
    });
  }

  /* ---------------- Agencies index ---------------- */
  function renderAgencies() {
    var el = document.getElementById("agencies-list");
    getJSON(API + "/catalog").then(function (c) {
      var list = c.by_agency || [];
      if (!list.length) {
        el.innerHTML = "<p class='archive-note2'>No agencies are cataloged yet. The archive grows source by source.</p>";
        return;
      }
      el.innerHTML = list.map(function (a) {
        var yrs = a.years && a.years.min != null
          ? a.years.min + (a.years.max && a.years.max !== a.years.min ? " to " + a.years.max : "")
          : "";
        return "<div class='index-card'><h3><a href='/agency.html?agency=" +
          encodeURIComponent(a.agency) + "'>" + esc(a.agency) + "</a></h3>" +
          "<p class='index-meta'>" + esc(a.count) + " document" + (a.count === 1 ? "" : "s") +
          (yrs ? " &middot; " + esc(yrs) : "") +
          (a.text_indexed != null ? " &middot; " + esc(a.text_indexed) + " full-text indexed" : "") +
          "</p></div>";
      }).join("");
    }).catch(function () {
      el.innerHTML = "<p class='archive-note2'>The archive catalog did not answer. Try again in a moment.</p>";
    });
  }

  /* ---------------- One agency ---------------- */
  function renderAgency() {
    var agency = param("agency") || "";
    var titleEl = document.getElementById("agency-title");
    var statsEl = document.getElementById("agency-stats");
    var out = document.getElementById("agency-docs");
    if (titleEl) { titleEl.textContent = agency || "Agency"; }
    document.title = (agency || "Agency") + " -- Agencies -- Audit Them Externally";
    if (!agency) {
      if (statsEl) { statsEl.textContent = ""; }
      out.innerHTML = "<p class='archive-note2'>No agency was named. <a href='/agencies.html'>See all agencies</a>.</p>";
      return;
    }

    getJSON(API + "/catalog").then(function (c) {
      var entry = (c.by_agency || []).filter(function (a) {
        return a.agency.toLowerCase() === agency.toLowerCase();
      })[0];
      if (statsEl) {
        if (entry) {
          var yrs = entry.years && entry.years.min != null
            ? ", catalog years " + entry.years.min +
              (entry.years.max && entry.years.max !== entry.years.min ? " to " + entry.years.max : "")
            : "";
          statsEl.textContent = "The archive holds " + entry.count + " document" +
            (entry.count === 1 ? "" : "s") + " from this agency" + yrs +
            (entry.text_indexed != null ? ", " + entry.text_indexed + " of them full-text indexed." : ".");
        } else {
          statsEl.textContent = "This agency is not in the catalog yet. Its page will appear here when its first document is cataloged.";
        }
      }
    }).catch(function () { /* stats are a bonus; the documents below are the page */ });

    // The agency's documents, from scoped searches over broad terms.
    var terms = ["a", "e", "the", "chip", "washington", "report", "award", "forecast", "expenditures"];
    var docs = {};
    var chain = Promise.resolve();
    terms.forEach(function (t) {
      chain = chain.then(function () {
        return getJSON(API + "/search?q=" + encodeURIComponent(t) + "&limit=25&agency=" +
          encodeURIComponent(agency))
          .then(function (d) {
            (d.results || []).forEach(function (r) {
              if (r.agency && r.agency.toLowerCase() === agency.toLowerCase()) { docs[r.number] = r; }
            });
          })
          .catch(function () { /* keep what we have */ });
      });
    });
    out.innerHTML = "<p class='archive-note2'>Reading the archive...</p>";
    chain.then(function () {
      var list = Object.keys(docs).map(function (n) { return docs[n]; })
        .sort(function (a, b) { return String(a.number).localeCompare(String(b.number)); });
      if (!list.length) {
        out.innerHTML = "<p class='archive-note2'>No full-text indexed documents from this agency yet. Cataloged documents that are not text-indexed still appear in the archive's counts above.</p>";
        return;
      }
      out.innerHTML = "<p class='archive-note2'>" + list.length + " document" +
        (list.length === 1 ? "" : "s") + " found in this agency's full-text index.</p>" +
        list.map(card).join("");
    });

    // Scoped search: only this agency's documents.
    var sForm = document.getElementById("agency-search-form");
    var sOut = document.getElementById("agency-search-results");
    if (sForm) {
      sForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = document.getElementById("agency-search-q").value.trim();
        if (!q) { return; }
        sOut.innerHTML = "<p class='archive-note2'>Searching this agency's documents...</p>";
        getJSON(API + "/search?q=" + encodeURIComponent(q) + "&limit=25&agency=" +
          encodeURIComponent(agency))
          .then(function (d) {
            var results = (d.results || []).filter(function (r) {
              return r.agency && r.agency.toLowerCase() === agency.toLowerCase();
            });
            if (!results.length) {
              sOut.innerHTML = "<p class='archive-note2'>No documents from this agency match that search yet.</p>";
              return;
            }
            sOut.innerHTML = "<p class='archive-note2'>" + results.length + " document" +
              (results.length === 1 ? "" : "s") + " found in this agency's documents.</p>" +
              results.map(card).join("");
          })
          .catch(function () {
            sOut.innerHTML = "<p class='archive-note2'>The archive search did not answer. Try again in a moment.</p>";
          });
      });
    }

    // Scoped ask: answers only from this agency's documents.
    var aForm = document.getElementById("agency-ask-form");
    var aOut = document.getElementById("agency-ask-answer");
    if (aForm) {
      aForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = document.getElementById("agency-ask-q").value.trim();
        if (!q) { return; }
        aOut.innerHTML = "<p class='archive-note2'>Reading this agency's documents and checking the answer twice -- this can take a minute.</p>";
        fetch(API + "/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, agency: agency })
        })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            var html = "";
            (d.text || "").split(/\n{2,}/).forEach(function (para) {
              html += "<p>" + bold(para).replace(/\n/g, "<br>") + "</p>";
            });
            if (d.verified && d.sources && d.sources.length) {
              html += "<div class='ask-sources'><p class='ask-sources-head'>From the documents:</p>";
              d.sources.forEach(function (s) {
                html += "<blockquote class='ask-quote2'>&ldquo;" + esc(s.quote) + "&rdquo;" +
                  "<cite>-- " + esc(s.number) + ", " + esc(s.title || "") +
                  " &middot; <a href='" + esc(s.url) + "'>Read the document</a></cite></blockquote>";
              });
              html += "</div><p class='verified-line'>Verified against the documents -- two checks passed.</p>";
            } else if (d.verified) {
              html += "<p class='verified-line'>Checked against the documents -- two checks passed.</p>";
            }
            aOut.innerHTML = html;
          })
          .catch(function () {
            aOut.innerHTML = "<p class='archive-note2'>The ask tool did not answer. Try again in a moment.</p>";
          });
      });
    }
  }

  if (page === "topics") { renderTopics(); }
  else if (page === "topic") { renderTopic(); }
  else if (page === "agencies") { renderAgencies(); }
  else if (page === "agency") { renderAgency(); }
})();
