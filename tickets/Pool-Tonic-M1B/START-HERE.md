# Pool Tonic M1B developer package

**Read first:** Pool-Tonic-M1B-Developer-Implementation.pdf (owner/developer review) or the Markdown counterpart (editable detailed instructions).

- M1B-Work-Tracker.csv — 15 work items across 8 batches. Confirm status and assign hours.
- M1B-Access-Matrix.csv — nine observed data relations. Proposed owner/role permissions; no live policy evidence yet.
- M1B-Acceptance-Tests.csv — 83 acceptance scenarios, 36 per-resource role checks. Record real staging/local test results. All applicable new tests start Not run.
- scan_backend.py and backend-source-inventory.json — Python 3.11+ offline scanner and verified source metadata from the audited archive (9 tables, 42 literal references, 4 function files, 1 stale enabled declaration).
- schema_inventory.sql — optional catalog-only SQL for authorized local/staging use. Read-only transaction, no app data, no policy text/function bodies/default expressions, no credentials. SQL execution was not verified in this environment (no PostgreSQL client or server). Inspect schema and real policies privately with actual role-based tests.
- Pool-Tonic-M1A-Developer-Package.zip — prior M1A plan and nested M0/M1.0 handoff intact.

## Developer steps
1. Confirm checkout and backend environment against audited commit e4293e3. Do not use production mutation tests.
2. Run the optional source inventory against the current code using Python 3.11+:
   `python3 scan_backend.py /path/to/PoolPal-main > backend-source-current.json`
3. For approved staging/local only, configure a private PostgreSQL service entry and verify the target. Example:
   `PGSERVICE=pooltonic_staging psql -X --set ON_ERROR_STOP=1 --file schema_inventory.sql > schema-inventory.txt`
4. Return the redacted catalog/schema reconciliation, policy and column grant review, and actual tests. No secret values, real customer rows or private storage object paths in artifacts.
5. Implement reviewed changes in order B1 through B8. Coordinate M1A client changes and verified M1C entitlement seam. Never reset shared or linked database; no deploy during discovery.

This is a work order with evidence tools, not an applied patch or migration. No app file was changed.
