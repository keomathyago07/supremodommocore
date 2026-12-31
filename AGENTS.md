# Project architecture
- Keep portable daily scheduling and official settlement rules in `supabase/functions/_shared`; frontend adapters import those pure rules so mobile, desktop, and server follow the same criteria.
- External lottery collection runs in Edge Functions, while browser engines read persisted results; this avoids CORS failures and prevents synthetic draws from being shown as real.
- Operational sync uses one private per-user broadcast subscription in the dashboard provider to invalidate queries; it avoids duplicate row subscriptions and keeps account data isolated.

- Lazy-load dashboard pages and browser engines only after the server validates the private administrator session; this keeps mobile sign-in lightweight and avoids pre-login jobs.
- Public self-registration is disabled; server-owned PRIVATE_EMAIL defines the single administrator, never client storage or profile metadata.
