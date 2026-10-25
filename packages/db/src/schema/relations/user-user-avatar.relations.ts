import { relations } from "drizzle-orm";
import { users } from "../table/user.table";
import { userAvatar } from "../table/user-avatar.table";

export const userToUserAvatarRelations = relations(users, ({ many }) => ({
  avatars: many(userAvatar),
}));

export const userAvatarToUserRelations = relations(userAvatar, ({ one }) => ({
  user: one(users, {
    fields: [userAvatar.user_id],
    references: [users.id],
  }),
}));
