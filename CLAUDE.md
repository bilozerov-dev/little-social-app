# little-social-app

A learning playground for backend and system design: users, follows, posts, likes/reactions, feed, chat. It should be fun and creative, and it should prepare for "design Instagram"-style interviews. The app's theme is **The Sims 4**.

## Working agreement

- **Don't write or edit project code unless explicitly asked.** The owner writes the code to learn. Discuss designs, explain, review, and suggest instead. Describe schemas in prose or tables. Offer to review the owner's implementation rather than offering to write it. Throwaway research scripts (outside the repo) are fine.
- The owner is a frontend engineer learning backend. Explain backend concepts from first principles. Tie them to interview framing (trade-offs, alternatives, back-of-the-envelope numbers), and use frontend analogies where they help. Explain *why*, don't just hand over a stack.
- Prefer tools that keep SQL and the underlying mechanics visible over ones that hide them. Suggest experiments (load tests, replication lag) that reproduce interview scenarios.

## Constraints and stack (decided, don't re-litigate)

- The backend **must be TypeScript**.
- Postgres + Drizzle, chosen to stay close to SQL.
- A REST API over Postgres.
- TanStack Start frontend: SSR for SEO pages (profile, post), client-only rendering for the feed.
- pnpm workspaces + turbo monorepo (`apps/`, `packages/`). The DB schema is in `packages/db/src/schema/`.

## Docs

- [docs/sims4-household.md](docs/sims4-household.md): the v0 feature (household upload and card). Covers Sims 4 file-format findings and storage decisions.
- [docs/ideas/ai-sim-builder.md](docs/ideas/ai-sim-builder.md): a planned future feature (prompt or photos → Sims 4 household). Not started, so don't bring it into current work unless asked.
- [system-design.md](system-design.md), [idea.md](idea.md): the owner's working notes.
