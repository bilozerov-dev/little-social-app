import { pgEnum, pgTable, primaryKey, varchar } from "drizzle-orm/pg-core";

const ts4PacksKindEnum = pgEnum("ts4_packs_kind", [
  "base",
  "expansion",
  "game",
  "stuff",
  "kit",
  "free",
]);

export const ts4Packs = pgTable(
  "ts4_packs",
  {
    code: varchar({ length: 64 }).notNull(),
    kind: ts4PacksKindEnum(),
    name: varchar({ length: 64 }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.code] })],
);
