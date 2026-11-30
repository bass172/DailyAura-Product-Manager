# Offline-first Sync Development Plan

Work is being done on the `offline-first-sync` branch. The live `main` branch and current website deployment are not changed by this work.

## Increment 1 — Offline shell groundwork
- Add a service worker to cache the application shell and same-origin assets.
- Add a web app manifest for installable browser experience.
- Add an IndexedDB storage module for products, categories, brands, pending operations, and metadata.

## Next implementation steps
1. Wire startup to IndexedDB, migrating existing localStorage data without deleting it.
2. Make IndexedDB the primary local source of truth for product/category/brand changes.
3. Add a durable pending-change queue, including delete tombstones.
4. Disable automatic Firebase upload and introduce explicit Sync Now.
5. Add sync status, pending count, last successful sync, and retry feedback.
6. Preserve the private manager catalogue and public website projection; verify cost fields are never published.
7. Build/test offline scenarios before merging or deploying.

No deployment or merge to `main` is part of this branch work unless explicitly approved.
