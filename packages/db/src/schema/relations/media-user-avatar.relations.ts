import { relations } from "drizzle-orm";
import { userAvatar } from "../table/user-avatar.table";
import { media } from "../table/media.table";

export const userAvatarToMediaRelations = relations(userAvatar, ({ one }) => ({
  media: one(media, {
    fields: [userAvatar.media_id],
    references: [media.id],
  }),
}));
