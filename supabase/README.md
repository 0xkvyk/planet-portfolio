# Planet Portfolio Database

The shared wildlife ecosystem uses Supabase PostgreSQL
as its authoritative data source.

## Ecosystem rules

- One globally shared, persistent planet.
- Maximum 20 active animals.
- 27 supported animal types.
- One contribution per anonymous visitor identity.
- First In, First Out (FIFO) population replacement.
- Permanent contribution history.
- No direct population modification by ordinary visitors.
- Server-side habitat placement.

## Database tables

| Table | Responsibility |
|---|---|
| animal_catalogue | Supported animal types and habitats |
| planet_residents | Current global wildlife population |
| visitor_contributions | Permanent contribution history |

## Database migrations

Apply the migrations in numerical order when provisioning
a new Supabase database.

| Migration | Responsibility |
|---|---|
| 001_wildlife_schema.sql | Tables, constraints and animal catalogue |
| 002_contribution_functions.sql | Contribution processing and statistics |
| 003_database_security.sql | RLS and access permissions |
| 004_realtime_population.sql | Shared population synchronization |
| 005_habitat_enforcement.sql | Server-side arrival coordinates |

The existing production database was configured manually
before these baseline migrations were recorded.

Do not execute these baseline migrations against an
already initialized production database.

Migration replay requires verification in a separate
environment.

## Contribution lifecycle

1. The visitor selects an animal.
2. The visitor confirms the selection.
3. Cloudflare Turnstile verifies new anonymous visitors.
4. Supabase establishes or restores the visitor identity.
5. PostgreSQL checks contribution eligibility.
6. A transaction lock serializes population changes.
7. The contribution is permanently recorded.
8. The oldest resident is replaced if capacity is reached.
9. The database assigns valid habitat coordinates.
10. The updated population is synchronized with visitors.

## Security architecture

- Row Level Security on all three wildlife tables.
- Read-only public access to the animal catalogue.
- Read-only public access to active residents.
- Private visitor contribution history.
- Restricted database function execution.
- Unique visitor identity constraint.
- Unique population slots between 1 and 20.
- Transaction-level advisory locking.
- Server-side animal and habitat validation.
- Cloudflare Turnstile protection.

Anonymous authentication enforces one contribution per
persistent visitor identity. It does not guarantee one
contribution per human across different browsers, devices
or cleared browser storage.

## Realtime synchronization

Only the planet_residents table is published through
Supabase Realtime.

The frontend retrieves the authoritative population after
receiving database change notifications.

A periodic refresh provides fallback synchronization.

Private contribution history is not published.

## Authentication configuration

The following settings must be configured separately
through the Supabase and Cloudflare dashboards:

- Enable anonymous authentication.
- Configure Cloudflare Turnstile CAPTCHA protection.
- Register production and development hostnames.
- Store the Turnstile secret key in Supabase.

## Frontend environment variables

The frontend requires:

- VITE_SUPABASE_URL
- VITE_SUPABASE_PUBLISHABLE_KEY
- VITE_TURNSTILE_SITE_KEY

These values are intended for public frontend use.

Database passwords, Supabase privileged keys and
Turnstile secret keys must never be committed.

## Verification results

Recorded development verification includes:

- 31 successful habitat configuration checks.
- 15 successful database security audit checks.
- Sequential testing of the rolling population mechanism.
- Duplicate contribution prevention.
- Historical contribution preservation.
- Advisory lock acquisition and release testing.
- Concurrent rollback contribution testing.
- Successful Turnstile and anonymous authentication.
- Successful permanent animal contribution.
- Returning visitor recognition.
- Independent browser population retrieval.
- Population persistence after refreshing.

Concurrent committed contributions at full capacity and
fresh database migration replay remain unverified.

## Data ownership

PostgreSQL remains the authoritative source for active
residents and historical contributions.

Client-side arrival and departure animations do not
modify the database.

Production resident records, visitor identities and
authentication sessions are excluded from version control.

## Visitor experience

> Leave a little life behind.
>
> Choose one creature to become part of this shared world.

Every successful contribution becomes part of the
globally shared planet.
