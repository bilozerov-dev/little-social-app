import { index, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { idFormatFactory } from "../column/id.column";
import { users } from "./user.table";
import { posts } from "./post.table";
import { createdAtFactory } from "../column/timestamp.column";

export const postLikes = pgTable(
  "post_likes",
  {
    user_id: idFormatFactory()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    post_id: idFormatFactory()
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),

    created_at: createdAtFactory(),
  },
  (t) => [
    index("post_likes_post_id_created_at_idx").on(t.post_id, t.created_at),
    primaryKey({ columns: [t.user_id, t.post_id] }),
  ],
);
