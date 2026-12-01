# Database plan — proposed, not implemented

No SQL schema, migrations, live Supabase project or connection exists in Phase 01.
Review this model against approved product requirements before implementation.

## Proposed records

| Record                  | Purpose and proposed relationships                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| Profile/preferences     | App settings belonging to one Supabase Auth user; IANA timezone and display preferences                         |
| Activity                | User-owned task or measurable goal, unit/target, schedule reference and archival state                          |
| Recurrence rule         | User-owned activity schedule with explicit effective dates and timezone semantics                               |
| Daily progress          | Activity plus local calendar date; completion or measured amount; unique per user/activity/date when aggregated |
| Timer session           | Activity, start instant, pause/resume segments, stopped instant and accumulated duration                        |
| History event           | Auditable user-owned changes needed for history, without duplicating derived analytics                          |
| Sync receipt/change log | Server-managed mutation deduplication and ordered incremental changes                                           |

Prefer deriving streaks, aggregates and monthly views from source records until
measured performance calls for versioned projections. Final columns, indexes,
constraints and retention policy remain undecided.

## Identity and ownership

Generate UUIDs on the client before going offline, through an injected platform
ID provider. Every user-owned record carries `id`, immutable `user_id`, server
version, server-managed timestamps and nullable deletion tombstone. Include
domain-specific local dates and timezone separately from UTC event instants.
Use compound ownership constraints for relationships so a child cannot point to
another user's parent, even with a valid parent UUID.

Use unique constraints for logical identities (for example daily progress) and
mutation IDs; UUIDs alone do not prevent logical duplicates. Prefer transactionally
checked versions for concurrent edits rather than trusting client timestamps.

## Security boundaries

Enable RLS on every exposed user table. SELECT/UPDATE/DELETE policies require
`auth.uid() = user_id`; INSERT and UPDATE also require ownership `WITH CHECK`.
Unauthenticated access is denied. Ownership cannot be transferred by a client.
Review policies, grants, relationship constraints and indexes together. Test
two-user isolation, anonymous denial, ownership changes and parent spoofing before
any production data. Views and functions require explicit privilege review.

Frontend bundles may contain only public Supabase URL/publishable keys. These
are not authorization; Auth and RLS enforce access. Service-role credentials
belong only in trusted server environments and must never use a `VITE_` prefix.
Administrative actions require verified server-controlled roles, scoped functions
and audit logging; hiding controls or changing client metadata grants no access.

Account deletion, export, retention and tombstone compaction need an explicit
policy before release. Local caches must be scoped by authenticated user and
cleared or locked on logout/account switch, including unsynced-data handling.

## Dates and timers

Store instants as PostgreSQL `timestamptz` and day buckets as date plus applicable
IANA timezone. Define travel/timezone changes and recurrence effective dates
without silently moving historical progress. Persist timer start/stop instants
and pause segments; intervals only repaint the UI. Handle clock changes and
multi-device timer conflicts explicitly. See [SYNC_STRATEGY.md](SYNC_STRATEGY.md).
