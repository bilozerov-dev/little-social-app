import { index, pgTable } from "drizzle-orm/pg-core";
import { idFactory, idFormatFactory } from "../column/id.column";
import { createdAtFactory, updatedAtFactory } from "../column/timestamp.column";
import { users } from "./user.table";

export const posts = pgTable(
  "posts",
  {
    id: idFactory(),
    owner_id: idFormatFactory()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    created_at: createdAtFactory(),
    updated_at: updatedAtFactory(),
  },
  (t) => [index("posts_owner_id_id_idx").on(t.owner_id, t.id.desc())],
);
