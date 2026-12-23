import {
  bigint,
  check,
  index,
  integer,
  pgTable,
  varchar,
} from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { users } from "./user.table";
import { sql } from "drizzle-orm";
import { statusEnumFactory } from "../column/status.column";
import { objectKeyFactory } from "../column/object-key.column";

export const mediaStatusEnum = statusEnumFactory("media_status");

export const media = pgTable(
  "media",
  {
    id: idFactory(),
    object_key: objectKeyFactory(),
    mime_type: varchar({ length: 100 }).notNull(),
    status: mediaStatusEnum().notNull().default("pending"),
    owner_id: idFormatFactory()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    created_at: createdAtFactory(),

    width: integer(),
    height: integer(),
    alt: varchar(),
    size_bytes: bigint({ mode: "number" }),
    blurhash: varchar({ length: 200 }),
    duration_ms: integer(),
    updated_at: updatedAtFactory(),
  },
  (t) => [
    index("media_owner_id_idx").on(t.owner_id),
    check(
      "media_ready_complete",
      sql`${t.status} <> 'ready' OR (${t.width} IS NOT NULL AND ${t.height} IS NOT NULL AND ${t.size_bytes} IS NOT NULL)`,
    ),
  ],
);
