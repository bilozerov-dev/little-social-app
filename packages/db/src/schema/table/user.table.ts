import { AnyPgColumn, check, pgTable, varchar } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { idFactory, idFormatFactory } from "../column/id.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { media } from "./media.table";

export const users = pgTable(
  "users",
  {
    id: idFactory(),
    username: varchar({ length: 30 }).notNull().unique(),
    avatar_media_id: idFormatFactory().references((): AnyPgColumn => media.id, {
      onDelete: "set null",
    }),
    created_at: createdAtFactory(),
    updated_at: updatedAtFactory(),
  },
  (t) => [
    check("users_username_format", sql`${t.username} ~ '^[a-z0-9._]{1,30}$'`),
  ],
);
