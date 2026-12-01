# Synchronization strategy — proposed, not implemented

Phase 01 has no offline persistence, queue, service worker or synchronization.
Offline-first also needs a future web app-shell caching/update policy; IndexedDB
alone does not make the website load offline.

## Adapters and local writes

Define a platform-neutral repository, transaction API and sync transport when
implementation starts. Web uses IndexedDB, mobile uses SQLite. Local migrations
must be versioned independently of cloud migrations. In one local transaction,
write the domain change and an outbox mutation containing a stable mutation UUID,
record ID, operation, payload, authenticated owner and base server version.
The UI reads local state immediately. Never enqueue passwords or credentials.

## Push/pull cycle

1. Resume only for the queue's authenticated owner; serialize synchronization per
   account and coordinate web tabs so concurrent workers cannot corrupt state.
2. Push bounded batches. Server validates ownership, RLS, domain invariants and
   base version. Apply the write and store its mutation receipt atomically.
3. On duplicate mutation ID, return the original result. A timeout after a server
   commit must be safe to retry. Apply acknowledgement locally before retiring
   the outbox item, retaining edits made while its request was in flight.
4. Pull changes using a server-generated ordered cursor, stable pagination and
   tombstones. Save fetched changes and cursor atomically. Server timestamps alone
   are insufficient without a tie breaker and a defined consistency strategy.
5. Merge remote changes while preserving pending local edits. Continue until
   caught up, then wait for foreground/network events. Realtime, if introduced,
   signals a pull and does not replace durable catch-up.

## Conflict policy

Use optimistic concurrency with server versions. Do not silently use client-clock
last-write-wins for meaningful progress or running timers. Merge independent
fields only under documented rules; otherwise retain both revisions and ask for
resolution in a future UI. Additive progress events can be idempotently merged by
event ID if that domain design is selected. Absolute goal values need a different
policy. Define a single-running-timer rule and explicit reconciliation for two
devices. Deletion wins over stale updates by default; restoration is a new,
explicit authorized action. These policies require product approval and tests.

## Deletions, retries and recovery

Soft-delete with versioned tombstones and propagate them to every device. Do not
purge until the retention/cursor policy is defined. A device older than retained
history must perform a full resync without losing or resurrecting queued changes.

Use bounded exponential backoff with jitter for network failures, timeouts and
retryable server errors; honor retry-after. Pause for authentication renewal,
stop and surface permanent validation/permission failures, and offer manual retry.
Persist attempt metadata across restarts. Do not discard failed changes silently.
Use bounded queue batches and cancellation on logout. Redact payloads and tokens
from diagnostics. A local storage failure must be visible before reporting saved.

UTC instants describe events; local dates and IANA zones describe daily goals and
recurrences. Inject clocks in tests, cover DST and clock skew, and reconcile timer
timestamps across devices. Never use a setInterval counter as elapsed-time truth.

## Required future validation

Test duplicate delivery, crash before/after commit or acknowledgement, multiple
tabs, concurrent devices, account changes, expired sessions, offline restarts,
partial batches, out-of-order pages, logical duplicates, storage quota errors,
clock changes, DST, deletion conflicts and stale-cursor full recovery against both
local adapters. None of these behaviors is claimed functional in this phase.
