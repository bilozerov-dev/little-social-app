import { relations } from "drizzle-orm";
import { users } from "../table/user.table";
import { postLikes } from "../table/post-like.table";

export const userToPostLikesRelations = relations(users, ({ many }) => ({
  likes: many(postLikes),
}));

export const postLikesToUserRelations = relations(postLikes, ({ one }) => ({
  user: one(users, { fields: [postLikes.user_id], references: [users.id] }),
}));
