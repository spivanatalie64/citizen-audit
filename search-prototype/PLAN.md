# Citizen Audit Search -- Build Plan

**Site:** audit.nataliespiva.us (currently static, Cloudflare Pages, personal account)
**Prototype:** `search-prototype/index.html` in this folder -- static only, not deployed
**Idea (Natalie, 2026-11-22):** a heavily modified SearXNG + a targeted crawler, with a
custom HTML frontend, so the audit site can search Washington state government sources
itself instead of relying on Google/Bing indexes or agency records desks.

Status: PLAN ONLY. Nothing in this document has been deployed, installed, or run
against a live host. Hosting DECIDED 2026-11-22: US server, real IP hidden --
see §6. Other decisions (stack, exposure model) are still open (§10).

---

## 1. What exists today

- `~/workspace/citizen-audit/site/index.html` -- the live v2 site. Single static page,
  no build step, no backend. Design language:
  - Georgia / "Times New Roman" serif, 1.125rem, line-height 1.65
  - Light: `--bg #faf9f6`, `--text #1a1a1a`, `--muted #4a4a4a`, `--accent #7a1f1f`
    (deep red), `--rule #c9c4b8`, `--card #ffffff`
  - Dark (prefers-color-scheme): `--bg #171410`, `--text #ece7dd`,
    `--muted #b3aa99`, `--accent #e08a8a`, `--rule #4a4438`, `--card #201c16`
  - `.wrap` max-width 52rem, double-rule header/footer borders, `.chip` pill labels,
    card panels with 1px rule border + 4px accent left border
  - Footer promise: "No trackers. No cookies. No analytics. This site collects nothing."
    -- any search design has to keep that promise for the *frontend* (see §8).
  - It already has one search-shaped thing: a client-side filter over the Case 1
    document shelf (`#doc-search`). That filters a list already in the page; it is
    not a search engine.
- Case 1 sources already inventoried in `case1/sources.md`: MACPAC, HHS TAGGS,
  Medicaid.gov (CMS-21), OFM, Caseload Forecast Council, fiscal.wa.gov, leg.wa.gov.
  Those are the seed set for the crawler (§5).

The static site cannot run search by itself. SearXNG, an index, and a crawler are
server programs -- they need a real host (§6). The frontend can stay static on
Cloudflare Pages and call the backend over HTTPS.

---

## 2. The key architectural fact

**SearXNG does not crawl and does not build an index.** It is a metasearch
*federator*: at query time it forwards the query to configured engines, merges the
results, and returns them. (SearXNG documentation, Search API and engine docs --
see Sources.) So "SearXNG + crawler" is really three separate systems:

1. **Live federation (SearXNG -> upstream engines)** -- for sources we have not
   crawled, or for freshness. Restriction to WA-gov is done with `site:` queries
   and an allow-listed engine set (§3).
2. **Local index (crawler -> extractor -> index)** -- for sources we *have*
   crawled, especially agency PDFs that upstream engines index poorly or late.
   SearXNG can query a locally running index as just another "engine" (§4).
3. **Custom frontend** -- a static page in the audit site's design language that
   calls SearXNG's JSON API and renders merged results, labelled by which side
   (live vs local index) and which agency each result came from.

Neither side alone is enough: live federation inherits upstream engines' coverage
gaps (exactly the problem Case 1 documents -- e.g. OFM's uploads directory,
legislative PDFs), and a local crawl is always stale between crawl runs. Together:
the local index is the deep, checkable shelf; live federation is the freshness net.

---

## 3. SearXNG configuration for a WA-gov-only instance

### 3.1 Engine allow-list (not the default ~250 engines)

Use `use_default_settings.engines.keep_only` in `settings.yml` so the engine list
is an actual allow-list. With a bare `use_default_settings: true`, an `engines:`
block is *merged into* the stock engines by name, so unmentioned engines keep
their default state -- a curated-looking config silently runs dozens of extra
engines. (This is a documented gotcha in community configs; verify against the
pinned SearXNG version at build time.)

Candidate keep-only set (to be tested, not assumed):

- General web engines that honour `site:` well: `google`, `bing`, `duckduckgo`,
  `brave`, `startpage` -- note several of these CAPTCHA or block aggregator
  traffic depending on egress IP; the instance must be tested from its real host.
- DuckDuckGo a second time, via its other integration: `duckduckgo_definitions`
  (the free Instant Answer API engine) -- complementary definitions/reference
  source, NOT a web-results engine. See §3.1.1.
- The local index engine (§4) -- `meilisearch` (or `solr` / `elasticsearch`).
- Possibly `bing news` / `google news` for press-release freshness -- optional.

#### 3.1.1 DuckDuckGo, both integrations (Natalie, 2026-11-22)

DuckDuckGo belongs in the allow-list twice, because SearXNG ships two
different DuckDuckGo integrations and they are not interchangeable:

```yaml
engines:
  - name: duckduckgo              # standard engine: full web result lists
    engine: duckduckgo            # (DDG's HTML endpoint)
    disabled: false
  - name: duckduckgo_definitions  # Instant Answer API engine
    engine: duckduckgo_definitions
    disabled: false
```

(Both names must also appear in the `keep_only` list, per the merge gotcha
above.)

- **`duckduckgo`** is the ordinary web engine: it returns full result lists,
  and it is the one the `site:` scoping plus host allow-list filtering in
  §3.2 applies to.
- **`duckduckgo_definitions`** queries the free DuckDuckGo Instant Answer API
  (`https://api.duckduckgo.com/`, `format=json`). SearXNG's engine metadata
  marks it `use_official_api: True` and `require_api_key: False` -- no API
  key, no cost. What it actually returns is *instant answers*, not search
  results: a direct `Answer` where DDG has one, a `Definition`, a short
  `Abstract` with its source URL, infobox attributes, and related topics.
  In SearXNG's JSON this surfaces as answer/infobox material rather than
  ordinary `results[]` web listings, so the §3.2 host filter does not apply
  to it and it must never be presented as a scoped audit result. It is a
  definitions/reference side-channel (orientation on program names, agency
  acronyms, terms) -- an alternative/complement to the HTML engine, never a
  replacement for it, since it cannot return a list of agency documents.
  Two honesty notes from the engine's own source header: DuckDuckGo no
  longer formally documents this API (SearXNG's module is maintained from
  reverse engineering of a still-live service), and it is effectively
  English-only.

Also set, in `settings.yml`:

```yaml
search:
  formats: [html, json]   # json is OFF by default; the frontend needs it.
                          # A request for a disabled format returns 403.
server:
  limiter: true           # rate-limit the public instance; bots will find it
  image_proxy: true
general:
  instance_name: "Audit Them Externally -- Search"
```

Private-engine tokens (`tokens:` per engine) can keep the local index engine
from being queryable by the general public through the SearXNG HTML UI while
still letting our own frontend use it -- SearXNG documents this for exactly the
"do not expose these engines on a public instance" case.

### 3.2 Restricting to WA government sources

There is no server-side "only these domains" switch in SearXNG for upstream
engines. Restriction is layered, weakest to strongest:

1. **Query rewriting in the frontend (what the prototype does):** the scope
   toggle appends a `site:` clause to the user's query before it is sent, e.g.
   `CHIP allotment (site:hca.wa.gov OR site:ofm.wa.gov OR ...)`. SearXNG's own
   Search API docs are explicit about the limit: the query string "is passed to
   external search services... `site:github.com SearXNG` is a valid query for
   Google. However, if... passed to any search engine which does not filter its
   results based on this syntax, you might not get the results you wanted."
   So `site:` is a request to the upstream engine, not a guarantee.
2. **Result filtering in the frontend / a thin proxy:** drop any returned result
   whose URL host is not on the scope's allow-list before rendering. This is the
   only way to *guarantee* the scope, and it is cheap -- results arrive as JSON
   with `url` fields. The prototype filters client-side; a production version
   should do the same filtering in a small proxy so the raw SearXNG instance
   need not be public at all (see §6, note on exposure).
   Stated plainly (Natalie's framing, 2026-11-22): this is what makes a
   non-honouring engine *ignorable*. An engine that ignores `site:` does not
   have to be dropped from the allow-list, and it cannot leak out-of-scope
   results onto the page, because everything it returns off-scope is
   discarded here. Where scope matters -- in what the reader sees -- an
   engine that ignores the restriction is effectively ignored itself.
3. **Categories and bangs:** engines can be grouped into custom categories in
   `settings.yml` (e.g. a `wagov` category containing the local index engine plus
   the general engines), and the frontend can pass `categories=wagov` or prepend
   a bang. Categories route *which engines* answer; they do not restrict domains.
4. **The local index is restricted by construction:** it only contains what the
   crawler fetched from the allow-listed domains (§5). For indexed results,
   scope toggles map to index filters/facets instead of `site:` text (§4.1).

Scope toggles proposed for the frontend (matches the prototype):

| Toggle | Live `site:` set | Local-index filter |
|---|---|---|
| All WA gov | hca.wa.gov, ofm.wa.gov, fiscal.wa.gov, sos.wa.gov, sao.wa.gov, leg.wa.gov, app.leg.wa.gov, wa.gov, governor.wa.gov, cfc.wa.gov, atg.wa.gov, dshs.wa.gov, doh.wa.gov | none (all agencies) |
| HCA | hca.wa.gov | `agency = hca` |
| OFM | ofm.wa.gov, fiscal.wa.gov, abr.ofm.wa.gov, cfc.wa.gov | `agency in (ofm, fiscal, cfc)` |
| Legislature | leg.wa.gov, app.leg.wa.gov, fiscal.wa.gov | `agency in (leg, fiscal)` |
| Federal | medicaid.gov, cms.gov, hhs.gov, macpac.gov, taggs.hhs.gov | `agency in (cms, macpac, taggs)` |

Domain list is a starting set from Case 1's source inventory, not a final list.
`wa.gov` as a bare `site:` term is broad (it matches subdomains on engines that
treat it that way, and misses agencies on their own domains); the explicit list
plus host filtering is the reliable part.

### 3.3 JSON API contract the frontend uses

- `GET /search?q=<query>&format=json&categories=...&engines=...&pageno=<n>`
  (also `language`, `time_range=day|month|year`, `safesearch`).
- Response JSON: `query`, `number_of_results`, `results[]` each with `title`,
  `url`, `content` (snippet), `engine`, `engines[]`, `score`, `publishedDate`
  where available; plus `suggestions`, `answers`, `infoboxes`, and
  **`unresponsive_engines`** -- important: a degraded SearXNG (upstream CAPTCHA /
  bot-block) can return HTTP 200 with silently collapsed results; the frontend
  and any health check must surface `unresponsive_engines`, not treat 200 as
  "all good."
- `GET /config` returns the instance's engines/categories -- useful for a
  build-time check that the deployed config matches this plan.

---

## 4. Local index: what SearXNG supports

Source: SearXNG documentation, "Local Search APIs"
(https://docs.searxng.org/dev/engines/offline/search-indexer-engines.html,
version 2026.11.21+c6ee3e9fd, read 2026-11-22):

> "Administrators might find themselves wanting to integrate locally running
> search engines. The following ones are supported for now: **Elasticsearch,
> Meilisearch, Solr**. Each search engine is powerful, capable of full-text
> search. All of the engines above are added to `settings.yml` just commented
> out, as you have to [set] `base_url` for [all of] them... if you are not using
> HTTPS to access these engines, you have to enable HTTP requests by setting
> `enable_http` to `True`."

Per-engine notes from the same page:

- **Meilisearch** (`engine: meilisearch`, shortcut `mes`, `base_url` default
  port 7700, `index:`, optional `auth_key`): "aimed at individuals and small
  companies... designed for small-scale (less than 10 million documents) data
  collections... great for storing web pages you have visited and searching in
  the contents later. The engine supports faceted search, so you can search in
  a subset of documents of the collection."
- **Elasticsearch** (`engine: elasticsearch`, shortcut `els`, port 9200,
  `index:`, `username`/`password`): query types `match`,
  `simple_query_string`, `term`, `terms`, or `custom` with a raw
  `custom_query_json` payload.
- **Solr** (`engine: solr`, shortcut `slr`, port 8983, `collection:`, `sort:`):
  "a popular search engine based on Lucene, just like Elasticsearch. But
  instead of searching in indices, you can search in collections."

Comparison for this project (INTERPRETATION -- engineering judgement, not a
benchmark; to be confirmed in Phase 2 with the real corpus):

| | Meilisearch | Solr | Elasticsearch / OpenSearch |
|---|---|---|---|
| Fit for WA-gov corpus (likely 10k--500k docs) | Comfortably inside its <10M design range | Comfortable; built for this | Comfortable; most headroom |
| Ops weight | Single binary, smallest footprint, easiest backups | JVM, one service; classic, well-understood | Heaviest: JVM cluster concepts even for one node |
| Facets for agency scope toggles | Native faceted search -- maps directly to `agency` filter | Native faceting | Native aggregations, most powerful, most config |
| PDF pipeline pairing | Needs external crawler + extractor feeding its API | Pairs natively with Apache Nutch + Tika (§5.2) | Nutch also has an OpenSearch/ES indexer; Tika usable standalone |
| Licence note | MIT (core) | Apache-2.0 | Elastic licence / OpenSearch is Apache-2.0 -- prefer OpenSearch if this route is chosen |
| SearXNG engine maturity | Supported, simple config | Supported, simple config | Supported, most query options |

Two coherent stacks fall out of this (do not mix halves casually):

- **Stack A (light):** Scrapy crawler -> pypdf/pdfminer text extraction ->
  Meilisearch -> SearXNG `meilisearch` engine. Fewest moving parts; best fit if
  the corpus stays in the hundreds of thousands of documents.
- **Stack B (classic search-engine stack):** Apache Nutch crawler (Tika parsing
  built in) -> Solr -> SearXNG `solr` engine. More ops weight, but the crawler,
  PDF/Office extraction, dedup, and index are one integrated, battle-tested
  pipeline -- the same shape large document investigations use.

### 4.1 Document schema for the local index (either stack)

Every indexed document, regardless of stack:

```
url            canonical URL (dedupe key)
title          page <title> / PDF metadata title / first heading fallback
content        extracted full text (HTML boilerplate stripped; PDF text layer)
agency         hca | ofm | fiscal | leg | sos | sao | cms | macpac | taggs | ...
host           e.g. hca.wa.gov
doc_type       html | pdf | xlsx | docx | other
published_date from page/PDF metadata when present, else null (never invented)
crawled_at     timestamp of the fetch that produced this version
content_hash   sha256 of extracted text -- change detection between crawls
http_status    status of last fetch (so 404s/retractions are visible, not silent)
```

`agency` + `host` + `doc_type` are the facet/filter fields the scope toggles use.

---

## 5. The crawler (separate component -- SearXNG has none)

### 5.1 Option 1: Scrapy (Python) + extraction pipeline -- Stack A

- Scrapy: open-source (BSD), Python, async. Built in: robots.txt obedience
  (`ROBOTSTXT_OBEY`), `allowed_domains` per spider, AutoThrottle, download
  delays, retries, dedupe. One spider per agency (or one spider, many
  `allowed_domains` + seed lists) keeps per-site quirks isolated.
- HTML text: Scrapy's response + a boilerplate stripper (e.g. trafilatura or
  readability) so navigation menus do not pollute the index.
- PDFs: download to a file pipeline, extract with **pypdf** first (fast, pure
  Python); fall back to **pdfminer.six** for PDFs where pypdf gets no/garbled
  text; flag scanned-image PDFs (no text layer) for an optional OCR pass
  (Tesseract) -- do NOT OCR silently in v1; log them as a known gap, the same
  way Case 1 logs gaps.
- Spreadsheets: CMS-21-style XLSX workbooks matter to this audit -- extract sheet
  text with openpyxl into the same document record (doc_type=xlsx).
- Output: items -> Meilisearch indexing API (batched), with the §4.1 schema.
- Fit: best when the crawl list is a curated set of domains/sections (which is
  exactly this project). Weaker than Nutch at internet-scale frontier
  management, which this project does not need.

### 5.2 Option 2: Apache Nutch (Java) + Apache Tika -> Solr -- Stack B

- Nutch: open-source (Apache-2.0), the Lucene project's crawler; built for
  recurring batch crawls: inject seeds -> generate fetch lists -> fetch ->
  parse -> update crawl DB -> dedupe -> index. Native URL filters
  (regex urlfilter = the domain allow-list), politeness settings (delay per
  host, max threads per host), robots handling, and a crawl DB that remembers
  fetch history per URL -- good for "what changed since last crawl" reporting,
  which matches the audit's standing-watch model.
- Parsing: Nutch's `parse-tika` plugin uses **Apache Tika** to extract text and
  metadata from PDFs, Office documents, and hundreds of other formats -- the
  PDF problem is solved inside the pipeline rather than bolted on.
- Indexing: Nutch ships an indexer for Solr (`indexer-solr`); SearXNG then
  queries that Solr collection via its `solr` engine.
- Fit: best if the corpus grows toward millions of pages or the crawl expands
  to all of wa.gov. Costs: JVM/Hadoop-ecosystem weight (it can run standalone
  without a cluster, but the tooling assumes that world), steeper learning
  curve, slower iteration than Scrapy.

### 5.3 Also considered

- **Heritrix** (Internet Archive's crawler): archival-fidelity crawling, WARC
  output. Right tool for building a permanent web archive; heavier than needed
  just to feed a search index. Revisit only if the audit decides it wants a
  WARC archive as evidence preservation in its own right.
- **SearXNG alone with `site:`** (no crawler): zero new infrastructure beyond
  SearXNG, but inherits every upstream coverage gap -- the gaps are the reason
  for this project, so this is a Phase 1 stepping stone, not the end state.

### 5.4 Crawl scope and politeness (applies to either option)

Scope:

- **Allow-list only.** Seeds + link-following restricted to the §3.2 domain
  list (plus explicit additions as cases open). The crawler never follows
  links off the allow-list.
- Seed from what the audit already knows: agency homepages, publications /
  reports index pages, uploads directories, sitemap.xml files where offered,
  and the Case 1 source URLs in `case1/sources.md`.
- Depth/breadth caps per host for the first crawls (e.g. depth 4 from seeds,
  per-host page caps), raised deliberately per agency after reviewing yield --
  not open-ended wandering.
- Respect `noindex`/canonical signals as *hints for the index* (a page can be
  fetched for link discovery but flagged), and record exclusions in the crawl
  log so "not indexed" is a visible decision, matching the audit's
  gaps-are-public method.

Politeness (hard requirements, not tuning):

- **Obey robots.txt** on every host (Scrapy `ROBOTSTXT_OBEY=True`; Nutch
  `fetcher.queue.mode` + robots handling on). If robots.txt blocks a document
  the audit needs, that becomes a records-request item -- the audit's existing
  loop -- not a reason to bypass robots.
- **Rate limit:** start at max 1 request / 2 seconds per host, concurrency 1
  per host, AutoThrottle (Scrapy) / Nutch fetcher delays on; crawl in
  off-peak Pacific hours for the big passes. These are small agency sites;
  the audit's credibility depends on never being a load problem.
- **Identify honestly:** a User-Agent naming the project and a contact URL,
  e.g. `AuditThemExternallyBot/0.1 (+https://audit.nataliespiva.us/)`.
  No browser-UA spoofing.
- Honour `Retry-After` / back off on 429/503; stop a host's crawl on repeated
  5xx and log it.
- Cache aggressively between runs: conditional requests (ETag/Last-Modified)
  where supported, content-hash comparison (§4.1) so unchanged documents are
  not re-indexed and changed ones produce a diff-able event for the watch.

---

## 6. Hosting decision (2026-11-22) -- US server, IP hidden

**Decision (Natalie, 2026-11-22): the backend -- SearXNG, crawler, and local
index -- will be hosted on the US server (acreetion-us-server), and the
server's real IP must be hidden.**

How the IP stays hidden on the public side:

- **Cloudflare Tunnel (cloudflared)** runs on the server and makes an
  *outbound-only* connection to Cloudflare. There is **no public DNS A/AAAA
  record pointing at the server's real IP** for the search backend, and **no
  open inbound ports** on the server for it -- nothing to scan, nothing to
  connect to directly.
- The static frontend on Cloudflare Pages calls the tunnel hostname --
  proposed: `search.audit.nataliespiva.us` (**proposed hostname, not
  final**). Readers' browsers talk to Cloudflare; Cloudflare talks down the
  tunnel; the server's address never appears in DNS, certificates, or
  response headers.

Why: Natalie's standing rule for the audit operation -- "They shouldn't know
my stuff exists yet." The audit site stays unlinked and unannounced, and the
audit backend must not be traceable to the AcreetionOS US server, which also
hosts GitLab. A DNS record or open port tying `*.nataliespiva.us` to that
box would link the two operations for anyone who looks.

**The honest caveat, stated plainly:** Cloudflare Tunnel hides the IP on the
public / inbound side only. It does nothing for outbound traffic. The
crawler's fetches and SearXNG's live engine queries still originate from the
server's real IP, so agency web logs and upstream search engines will see
that IP as the fetcher -- and anyone correlating those logs with the server
could still make the link. Options for that layer, left as an **OPEN choice
for Natalie -- not decided here**:

- *Leave egress as-is:* the crawler already identifies honestly (§5.4's
  User-Agent names the audit site), and the standing watch already fetches
  agency sites from infrastructure IPs. Simplest, most transparent, weakest
  separation.
- *Route crawler/SearXNG egress through a proxy or VPN:* separates the
  fetching IP from the server IP, at the cost of another service in the path
  (and, for a commercial VPN/proxy, a third party seeing the traffic and
  possibly worse CAPTCHA treatment of the live engines).

### 6.1 The options as originally weighed -- SUPERSEDED by the decision above

The frontend stays where it is (static, Cloudflare Pages). Everything else --
SearXNG, index, crawler, and (recommended) a thin filtering proxy -- needs a
host with Docker or equivalent, persistent disk for the index, and a public
HTTPS endpoint the static page can call (e.g. `search.audit.nataliespiva.us`
proxied to the backend; the SearXNG instance itself should not be a wide-open
public metasearch instance -- lock it to the frontend's use with the limiter,
engine tokens, and/or proxy-side filtering from §3.2). Option A below is the
host Natalie chose; options B and C are kept for the record and are
**superseded**.

| | A. Her US server (existing) | B. Her PC (natalie-inspiron5490aio) | C. Small VPS (new) |
|---|---|---|---|
| Cost | $0 new | $0 new | ~$5--15/mo new spend -- real money on her budget; must be weighed openly |
| Already runs | GitLab, the molasses pit, mirrors infra; Linux server, always on | Docker-capable Windows/Linux environment per her breach-monitoring plan; Tailscale-reachable from the VM | Nothing -- clean slate |
| Fit for SearXNG + index | Good CPU/disk headroom assumed -- VERIFY before relying: GitLab is heavy; check RAM/disk alongside it | Index + crawl jobs are bursty; PC is also her daily machine and sleeps/offlines with her life | Sized exactly for this (2--4 GB RAM covers SearXNG + Meilisearch for Stack A) |
| Crawl egress reputation | Server IP already fetches agency sites for the standing watch; upstream search engines may CAPTCHA datacenter IPs (SearXNG live federation risk) | Residential IP -- upstream engines often treat it better; but crawl traffic from a home connection, and uptime follows the PC | Datacenter IP, same CAPTCHA caveat as A |
| Availability | Best uptime of the three | Worst: reboots, sleep, outages take search down | Good, independent of home |
| Risk / blast radius | Search outage or abuse lands on the same box as GitLab and the audit's other infra | Her personal machine carries a public-facing service -- needs the proxy/Tailscale-funnel question answered carefully | Isolated: if the search box is abused or dies, nothing else is touched |
| Privacy posture | Backend logs stay on her infra | Logs stay home, literally | Logs on a third-party host (provider sees metadata) |

Notes:

- A hybrid is possible (e.g. crawler+index on one host, SearXNG on another)
  but adds moving parts; only split if a single host proves a bad fit.
- Cloudflare cannot host this backend: Pages/Workers cannot run SearXNG, a
  JVM/Python crawler, or a persistent search index. Publishing is via
  Cloudflare Tunnel from the US server, per the §6 decision -- no inbound
  ports, no DNS record at the real IP.
- Whichever host: the audit site's "collects nothing" promise means the
  *public frontend* must not add analytics/cookies; backend query logs (needed
  for abuse control) should be short-retention, and that fact stated on the
  search page itself.

---

## 7. Data flow

```
                         LIVE SIDE (freshness)
   User query
       |
       v
 [Static frontend] --scope toggle--> query + site: clause(s)
       |                                    |
       |  GET /search?format=json           v
       +----------------------------> [SearXNG] ----> Google / Bing / DDG / Brave ...
       |                                    |              (site:-filtered by engine,
       |                                    |               honouring varies -- see 3.2)
       |                                    |
       |                             LOCAL SIDE (depth)
       |                                    |
       |                              [Local index engine]
       |                              Meilisearch / Solr / ES
       |                                    ^
       |                                    | indexing API / Nutch indexer
       |                              [Extractor]
       |                         HTML strip / pypdf / pdfminer.six
       |                              / Tika (Nutch) / openpyxl
       |                                    ^
       |                              [Crawler]
       |                     Scrapy spiders  OR  Apache Nutch
       |                     allow-listed WA-gov + federal domains,
       |                     robots.txt obeyed, 1 req / 2s / host
       |                                    ^
       |                              seed lists + sitemaps
       |                         (case files, case1/sources.md)
       v
 [Frontend merges nothing itself: SearXNG merges engines,
  frontend FILTERS results to scope hosts, labels each result
  by engine + agency, shows unresponsive_engines honestly]
       |
       v
   Reader clicks through to the agency's own document --
   the copy on the agency site is the record; the index is a finder.
```

Standing-watch integration (later phase): the crawler's change events
(new URL, changed `content_hash`, vanished URL) feed the same 6-hour watch
the site already describes, so "a document the audit is waiting on appeared"
can be detected from the crawl as well as from manual re-checks.

---

## 8. Honesty / method constraints inherited from the audit site

- Results are a *finder*, not evidence: every result links to the agency's
  original document. Nothing about SearXNG ranking should be presented as
  the audit vouching for a document.
- Show engine health (`unresponsive_engines`) and crawl date on indexed
  results ("indexed copy crawled 2026-11-20") so staleness is visible.
- Keep the frontend tracker-free; if the backend logs queries for abuse
  control, say so on the page, with the retention period.
- Licence note: SearXNG is AGPL-3.0. Running a modified instance as a public
  service carries AGPL source-availability obligations for the modifications
  -- plan to publish the fork/config repo from the start (fits the audit's
  publish-everything method anyway).

---

## 9. Phased build steps

**Phase 0 -- Decisions (no code).**
Host: DECIDED 2026-11-22 -- US server behind Cloudflare Tunnel (§6). Still
to pick: a stack (A: Scrapy+Meilisearch, or B: Nutch+Solr), the egress-IP
treatment (§6 caveat), the initial domain allow-list, and the public
exposure model (open SearXNG vs proxy-only). Record the decisions in this
file.

**Phase 1 -- SearXNG live federation only.**
Stand up SearXNG (Docker) on the chosen host with the §3 config: keep-only
engine allow-list, `json` format on, limiter on, private token on the (not yet
existing) local engine slot. Point the prototype frontend at it; verify
`site:` behaviour per engine from the host's real IP, and the frontend's
host filtering. Deliverable: scoped live search working end to end. This alone
is useful and is the fallback if later phases stall.

**Phase 2 -- Index pilot on one agency.**
Build the §4.1 schema in the chosen index. Crawl ONE agency end to end
(suggestion: HCA -- Case 1's agency; bounded publications/reports sections
first, not the whole domain). Measure: pages/PDFs found, extraction failure
rate, scanned-PDF count, index size. Add the index as a SearXNG engine;
verify scope toggles filter it by `agency`. Go/no-go on extraction quality
before crawling more.

**Phase 3 -- Full allow-list crawl + schedule.**
Extend spiders/Nutch jobs to the full §3.2 list, agency by agency, reviewing
yield per agency. Put crawls on a schedule aligned with the standing watch
(full pass weekly, high-value sections every 6 hours--daily as load allows),
with change-event output (new/changed/vanished) written to a crawl log the
watch can consume.

**Phase 4 -- Production frontend.**
Promote the prototype into the live site as its own page (e.g.
`/search.html`), same design language, with: scope toggles, live-vs-indexed
labelling, crawl-date display, unresponsive-engine notice, the logging
disclosure (§8), and a no-JavaScript fallback note (the frontend needs JS for
the JSON API; say so plainly rather than failing silently).

**Phase 5 -- Hardening and abuse control.**
Rate limits verified from outside, SearXNG not directly public (or token/
category locked), index admin ports never public, backups of index + crawl
DB, and a kill switch that takes search offline without touching the static
site. Add the search backend to the audit's existing site-health checks.

---

## 10. Open questions for Natalie

1. Stack A (lighter, Python) or Stack B (heavier, classic Nutch/Solr)?
2. ~~Host: US server, her PC, or a small VPS (§6)?~~ **ANSWERED 2026-11-22:
   US server, real IP hidden via Cloudflare Tunnel (§6).** No new monthly
   spend. One sub-question from that decision remains open: the egress-IP
   treatment for crawler/SearXNG outbound traffic (§6 caveat).
3. Should the SearXNG instance be usable by the public directly, or only
   through the audit site's frontend (proxy-only)?
4. First crawl pilot: HCA only, or HCA + OFM together?
5. Are scanned-image PDFs in scope for OCR in v1, or logged-as-gap only?
6. Does the crawl Change Log become part of the public site (the audit's
   method says publish everything -- but it will also publish a map of what
   the audit is watching, which the "don't announce yet" rule may cut
   against)?

---

## Sources

- SearXNG Documentation -- Local Search APIs (Elasticsearch / Meilisearch /
  Solr engines, example `settings.yml` entries, `enable_http`, private-engine
  tokens): https://docs.searxng.org/dev/engines/offline/search-indexer-engines.html
  (version 2026.11.21+c6ee3e9fd, read 2026-11-22)
- SearXNG Documentation -- Search API (`/search` GET/POST, `q` passed through
  to engines incl. `site:` caveat, `format=json|csv|rss` must be enabled in
  settings): https://docs.searxng.org/dev/search_api.html
- SearXNG Documentation -- Settings: engines (`categories`, `disabled`,
  `inactive`, `tokens`, categories as tabs / bangs):
  https://docs.searxng.org/admin/settings/settings_engines.html
- SearXNG source -- `searx.engines.duckduckgo_definitions` (DuckDuckGo
  Instant Answer API at api.duckduckgo.com, `use_official_api: True`,
  `require_api_key: False`; returns Answer / Definition / Abstract /
  infobox / related topics -- not web result lists; API no longer formally
  documented by DDG, English-focused):
  https://docs.searxng.org/_modules/searx/engines/duckduckgo_definitions.html
  (read 2026-11-22)
- Scrapy documentation / project site (robots.txt obedience, AutoThrottle,
  `allowed_domains`): https://docs.scrapy.org/
- Apache Nutch (crawl lifecycle, urlfilter-regex, indexer-solr) and Apache
  Tika (parse-tika plugin; PDF/Office text + metadata extraction):
  https://nutch.apache.org/ , https://tika.apache.org/
- Meilisearch (faceted search, <10M-document positioning -- via SearXNG docs
  above): https://www.meilisearch.com/
- Existing site and case inventory (design language, seed sources):
  `~/workspace/citizen-audit/site/index.html`, `~/workspace/citizen-audit/case1/sources.md`

*Claims labelled INTERPRETATION in §4's comparison table are engineering
judgement for discussion, not measured benchmarks.*
