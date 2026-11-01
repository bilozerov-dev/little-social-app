import { bigint, check, index, pgTable } from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { users } from "./user.table";
import { sql } from "drizzle-orm";

export const posts = pgTable(
  "posts",
  {
    id: idFactory(),
    owner_id: idFormatFactory()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    likes_count: bigint({ mode: "number" }).default(0).notNull(),

    created_at: createdAtFactory(),
    updated_at: updatedAtFactory(),
  },
  (t) => [
    index("posts_owner_id_id_idx").on(t.owner_id, t.id.desc()),
    check("posts_likes_count_non_negative", sql`${t.likes_count} >= 0`),
  ],
);
