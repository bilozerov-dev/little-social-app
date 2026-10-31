import { relations } from "drizzle-orm";
import { posts } from "../table/post.table";
import { postMedia } from "../table/post-media.table";

export const postToPostMediaRelations = relations(posts, ({ many }) => ({
  media: many(postMedia),
}));

export const postMediaToPostRelations = relations(postMedia, ({ one }) => ({
  post: one(posts, { fields: [postMedia.post_id], references: [posts.id] }),
}));
