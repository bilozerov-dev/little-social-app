import { relations } from "drizzle-orm";
import { users } from "../table/user.table";
import { posts } from "../table/post.table";

export const userToPostRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}));

export const postToUserRelations = relations(posts, ({ one }) => ({
  user: one(users, { fields: [posts.owner_id], references: [users.id] }),
}));
