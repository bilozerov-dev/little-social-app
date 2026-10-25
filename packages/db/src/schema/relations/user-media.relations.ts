import { relations } from "drizzle-orm";
import { users } from "../table/user.table";
import { media } from "../table/media.table";

export const usersMediaRelations = relations(users, ({ many, one }) => ({
  media: many(media, { relationName: "media_owner" }),
  avatar: one(media, {
    fields: [users.avatar_media_id],
    references: [media.id],
    relationName: "user_avatar",
  }),
}));

export const mediaUsersRelations = relations(media, ({ one }) => ({
  owner: one(users, {
    fields: [media.owner_id],
    references: [users.id],
    relationName: "media_owner",
  }),
}));
