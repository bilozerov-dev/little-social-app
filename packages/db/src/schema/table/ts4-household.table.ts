import {
  bigint,
  check,
  index,
  integer,
  pgTable,
  smallint,
  unique,
  varchar,
} from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { users } from "./user.table";
import { media } from "./media.table";
import { uploadingStatusEnumFactory } from "../column/status.column";
import { sha256Factory } from "../column/sha256.column";
import { sql } from "drizzle-orm";
import {
  TS4_HOUSEHOLD_SIMS_COUNT_HIGH,
  TS4_HOUSEHOLD_SIMS_COUNT_LOW,
} from "../../constants/ts4";

export const householdStatusEnum = uploadingStatusEnumFactory(
  "ts4_household_status",
);

export const ts4Households = pgTable(
  "ts4_households",
  {
    id: idFactory(),
    name: varchar({ length: 64 }).notNull(),
    created_at: createdAtFactory(),
    owner_id: idFormatFactory()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    game_household_id: idFormatFactory().notNull(),
    parser_version: integer().notNull().default(1),
    status: householdStatusEnum().notNull().default("uploading"),
    content_manifest_sha256: sha256Factory().notNull(),

    failure_reason: varchar({ length: 255 }),
    preview_media_id: idFormatFactory().references(() => media.id, {
      onDelete: "set null",
    }),

    description: varchar({ length: 500 }),
    sim_count: smallint(),
    money: bigint({ mode: "number" }),
    creator_name: varchar({ length: 64 }),
    creator_id: idFormatFactory(),

    updated_at: updatedAtFactory(),
  },
  (t) => [
    index("ts4_households_owner_id_idx").on(t.owner_id, t.id.desc()),
    check(
      "ts4_households_content_manifest_sha256_format_check",
      sql`${t.content_manifest_sha256} ~ '^[0-9a-f]{64}$'`,
    ),
    check(
      "ts4_households_failed_failure_reason_check",
      sql`${t.status} <> 'failed' OR ${t.failure_reason} IS NOT NULL`,
    ),
    check(
      "ts4_households_ready_check",
      sql`${t.status} <> 'ready' OR (
      ${t.description} IS NOT NULL
      AND ${t.sim_count} IS NOT NULL
      AND ${t.money} IS NOT NULL
      AND ${t.creator_name} IS NOT NULL
      AND ${t.creator_id} IS NOT NULL
    )`,
    ),
    check(
      "ts4_households_sim_count_range_check",
      sql`${t.sim_count} BETWEEN 1 AND 8`,
    ),
    check("ts4_households_money_non_negative_check", sql`${t.money} >= 0`),
    unique().on(t.owner_id, t.content_manifest_sha256),
  ],
);
