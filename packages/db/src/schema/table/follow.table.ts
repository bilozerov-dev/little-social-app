import { check, index, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { idFormatFactory } from "../column/id.column";
import { users } from "./user.table";
import { sql } from "drizzle-orm";
import { createdAtFactory } from "../column/timestamp.column";

export const follows = pgTable(
  "follows",
  {
    followee_id: idFormatFactory().references(() => users.id, {
      onDelete: "cascade",
    }),
    follower_id: idFormatFactory().references(() => users.id, {
      onDelete: "cascade",
    }),
    created_at: createdAtFactory(),
  },
  (t) => [
    index("follows_follower_id_followee_id_idx").on(
      t.follower_id,
      t.followee_id,
    ),
    primaryKey({ columns: [t.followee_id, t.follower_id] }),
    check("follows_no_self_follow", sql`${t.followee_id} <> ${t.follower_id}`),
  ],
);
