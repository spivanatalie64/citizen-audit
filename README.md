# Citizen Audit -- audit.nataliespiva.us

An unofficial citizen audit of Washington state government, run by Natalie. The site is the public's alternative records department: it pulls the scattered public record together itself and posts the documents, in the open.

This repository stores ALL of the audit's files:

- `site/` -- the published website. It is deployed to the Cloudflare Pages project `citizen-audit` (audit.nataliespiva.us) by `deploy.py`.
- `case1/` -- Case 1: HCA's CHIP reporting. The evidence shelf the published findings are checked against.
  - `case1/downloads/` -- public copies of every source document (MACPAC exhibits, CMS-21 workbooks, TAGGS award records, Caseload Forecast Council files, and more).
  - `case1/records/` -- what the agencies sent back: acknowledgment letters and portal records for the HCA and OFM requests.
  - `case1/requests/` -- the records requests themselves (HCA PRA, OFM PRA, CMS FOIA, and the Senate request), with an index.
  - `case1/sources.md` -- the source log: every document, where it came from, and what was taken from it.
- `search-prototype/` -- a prototype for searching the document shelf.
- `hidden_files/` -- the standing watch's state file (the watch re-checks the source postings every six hours).
- `deploy.py` -- the Cloudflare Pages direct-upload deploy script. It reads its API key from stdin at deploy time; no credentials are stored in this repository.
- `index.html`, `favicon.svg` -- working copies at the root; the copies in `site/` are the ones served.

Everything in this repository is built from public records.
