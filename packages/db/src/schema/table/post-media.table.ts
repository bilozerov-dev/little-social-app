import { pgTable, primaryKey, smallint, unique } from "drizzle-orm/pg-core";
import { idFormatFactory } from "../column/id.column";
import { posts } from "./post.table";
import { media } from "./media.table";
import { createdAtFactory } from "../column/timestamp.column";

export const postMedia = pgTable(
  "post_media",
  {
    post_id: idFormatFactory()
      .references(() => posts.id, {
        onDelete: "cascade",
      })
      .notNull(),
    media_id: idFormatFactory()
      .references(() => media.id, {
        onDelete: "cascade",
      })
      .notNull(),
    created_at: createdAtFactory(),
    position: smallint().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.post_id, t.media_id] }),
    unique().on(t.post_id, t.position),
  ],
);
