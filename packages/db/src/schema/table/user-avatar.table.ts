import { pgTable, primaryKey, unique } from "drizzle-orm/pg-core";
import { idFormatFactory } from "../column/id.column";
import { createdAtFactory } from "../column/timestamp.column";
import { users } from "./user.table";
import { media } from "./media.table";

export const userAvatar = pgTable(
  "user_avatars",
  {
    user_id: idFormatFactory()
      .references(() => users.id, {
        onDelete: "cascade",
      })
      .notNull(),
    media_id: idFormatFactory()
      .references(() => media.id, { onDelete: "cascade" })
      .notNull(),
    created_at: createdAtFactory(),
  },
  (t) => [
    primaryKey({ columns: [t.user_id, t.media_id] }),
    unique().on(t.media_id),
  ],
);
