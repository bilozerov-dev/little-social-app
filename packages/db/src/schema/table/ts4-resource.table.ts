import {
  bigint,
  check,
  index,
  pgEnum,
  pgTable,
  unique,
  varchar,
} from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { objectKeyFactory } from "../column/object-key.column";
import { statusEnumFactory } from "../column/status.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { sql } from "drizzle-orm";
import { ts4Households } from "./ts4-household.table";
import { sha256Factory } from "../column/sha256.column";

export const resourceStatusEnum = statusEnumFactory("ts4_resource_status");
export const resourceKindEnum = pgEnum("ts4_resource_kind", [
  "hhi",
  "sgi",
  "trayitem",
  "householdbinary",
]);

export const ts4Resources = pgTable(
  "ts4_resources",
  {
    id: idFactory(),
    object_key: objectKeyFactory(),
    household_id: idFormatFactory()
      .notNull()
      .references(() => ts4Households.id, { onDelete: "cascade" }),
    status: resourceStatusEnum().notNull().default("pending"),
    created_at: createdAtFactory(),
    size_bytes: bigint({ mode: "number" }).notNull(),
    kind: resourceKindEnum().notNull(),
    original_filename: varchar({ length: 64 }).notNull(),
    sha256: sha256Factory().notNull(),

    updated_at: updatedAtFactory(),
  },
  (t) => [
    unique().on(t.household_id, t.original_filename),
    check(
      "ts4_resources_original_filename_format_check",
      sql`${t.original_filename} ~ '^0x[0-9a-f]{8}!0x[0-9a-f]{16}[.](trayitem|householdbinary|hhi|sgi)$'`,
    ),
    check(
      "ts4_resources_kind_matches_original_filename_check",
      sql`split_part(${t.original_filename}, '.', -1) = ${t.kind}::text`,
    ),
    check(
      "ts4_resources_sha256_format_check",
      sql`${t.sha256} ~ '^[0-9a-f]{64}$'`,
    ),
  ],
);
