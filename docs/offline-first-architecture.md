# EduVault AI Offline-First Architecture

## Core Principles

- Local-first reads: every learning screen should render from the encrypted local store.
- Sync when available: network sync updates the local store, then the UI observes local changes.
- Small device friendly: stream files, index incrementally, prefer paging, and avoid loading full PDFs or videos into memory.
- No data loss: profile, progress, downloads, test attempts, and notes are written locally before sync.

## Suggested Android Layers

- UI: Jetpack Compose screens in `MainActivity.kt`.
- Domain: use cases for auth, library search, notes generation, tests, sync, sharing, and storage optimization.
- Data: Room database with SQLCipher, EncryptedSharedPreferences for auth/session metadata, and file-backed content vault.
- Sync: WorkManager jobs triggered by connectivity, charging, storage, and school Wi-Fi constraints.
- AI: on-device lightweight model behind a tutor repository, with retrieval from local indexed resources.
- Search: local full-text index over PDFs, notes, teacher packs, and video transcripts.
- Sharing: Bluetooth, Wi-Fi Direct, QR pairing, and local hotspot package exchange.

## Local Storage Model

- `Profile`: encrypted learner identity, language, class/year, board, goals.
- `CredentialVault`: salted password verifier, biometric opt-in, offline-login eligibility.
- `ContentItem`: books, videos, notes, assignments, question papers, flashcards.
- `ContentPack`: teacher or knowledge-box bundles with manifest, checksum, and delta version.
- `StudyProgress`: streaks, chapter completion, test attempts, weak topics.
- `SyncState`: last sync, source, version, pending uploads, failed transfers.

## Security Requirements

- Encrypt local database and sensitive preferences.
- Keep downloaded educational files in app-private storage where possible.
- Verify content-pack checksums before import.
- Gate offline login behind first successful online authentication.
- Exclude credentials and private learning data from cloud backup.

## Performance Targets

- Cold launch under 2 seconds after splash.
- Android 8+ support with 2 GB RAM.
- Incremental downloads and deduplication by content hash.
- Video/PDF compression in background jobs.
- Battery-aware sync and transfer scheduling.
