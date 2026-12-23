import {
  check,
  integer,
  pgEnum,
  pgTable,
  smallint,
  unique,
  varchar,
} from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { ts4Households } from "./ts4-household.table";
import { media } from "./media.table";
import { sql } from "drizzle-orm";

const simReputationEnum = pgEnum("ts4_sim_reputation", [
  "very_bad",
  "bad",
  "neutral",
  "good",
  "very_good",
]);

export const ts4Sims = pgTable(
  "ts4_sims",
  {
    id: idFactory(),
    household_id: idFormatFactory()
      .notNull()
      .references(() => ts4Households.id, { onDelete: "cascade" }),
    portrait_media_id: idFormatFactory().references(() => media.id, {
      onDelete: "set null",
    }),
    game_sim_id: idFormatFactory().notNull(),
    slot: smallint().notNull(),

    first_name: varchar({ length: 64 }).notNull(),
    last_name: varchar({ length: 64 }).notNull(),
    age: smallint().notNull(),
    gender: integer().notNull(),

    fame: smallint(),
    reputation: simReputationEnum(),

    species: smallint().notNull(),
    occult_types: smallint().notNull(),
    breed_name: varchar({ length: 64 }),
    sim_tropes: varchar({ length: 255 }),
    death_trait: varchar({ length: 255 }),
    sim_relationships: varchar({ length: 255 }),
    skills: varchar({ length: 255 }),
    careers: varchar({ length: 255 }),
    degrees: varchar({ length: 255 }),
  },
  (t) => [
    unique().on(t.household_id, t.slot),
    check("ts4_sims_slot_range_check", sql`${t.slot} BETWEEN 1 AND 8`),
    check("ts4_sims_fame_range_check", sql`${t.fame} BETWEEN 0 AND 5`),
  ],
);
