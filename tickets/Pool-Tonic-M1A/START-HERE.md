# Pool Tonic · M1A work order

Start with **Pool-Tonic-M1A-Developer-Implementation.pdf** (review) or the Markdown counterpart (editable, direct GitHub line links).

- **M1A-Ticket-Tracker.csv** — 24 assigned-scope tickets, baseline evidence and proposed implementation status. Assign owner, estimate and PR.
- **M1A-Acceptance-Tests.csv** — 50 specific regression scenarios. Record baseline reproduction separately from fixed-build results. All applicable fixed checks start Not run. Update N/A coverage with a reason if additional layers are needed.
- **Pool-Tonic-M1.0-Developer-Review.zip** — previous audit, M0 blueprint, original evidence, QA form, and read-only baseline probes; kept intact for continuity.

Work against the current developer checkout. Reference baseline commit `e4293e363e127c6b62fba236144f4018b8547964`. Confirm newer fixes if the active branch has changed. Recommended: initial A1 neutral guards first; A2 shared identity boundary; A3 profile and volume, A4 reading capture, A5 case saves; A6 smaller corrections in parallel. Return all evidence in the tracker. Coordinate M1B schema and security checks and M1C billing seams separately.

This package contains specifications and test cases only. It does not contain patches to the Pool Tonic app or native test results.
