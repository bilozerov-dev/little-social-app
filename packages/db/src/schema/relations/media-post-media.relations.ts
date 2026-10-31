import { relations } from "drizzle-orm";
import { postMedia } from "../table/post-media.table";
import { media } from "../table/media.table";

export const postMediaToMediaRelations = relations(postMedia, ({ one }) => ({
  media: one(media, { fields: [postMedia.media_id], references: [media.id] }),
}));
