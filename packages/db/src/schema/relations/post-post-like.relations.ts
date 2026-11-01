import { relations } from "drizzle-orm";
import { posts } from "../table/post.table";
import { postLikes } from "../table/post-like.table";

export const postToPostLikeRelations = relations(posts, ({ many }) => ({
  likes: many(postLikes),
}));

export const postLikesToPostRelations = relations(postLikes, ({ one }) => ({
  post: one(posts, { fields: [postLikes.post_id], references: [posts.id] }),
}));
