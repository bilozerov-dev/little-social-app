import { relations } from "drizzle-orm";
import { follows } from "../table/follow.table";
import { users } from "../table/user.table";

export const userToFollowRelations = relations(users, ({ many }) => ({
  following: many(follows, { relationName: "follows_follower_id" }),
  followers: many(follows, { relationName: "follows_follower_id" }),
}));

export const followToUserRelations = relations(follows, ({ one }) => ({
  followee: one(users, {
    fields: [follows.followee_id],
    references: [users.id],
    relationName: "follows_followee_id",
  }),
  follower: one(users, {
    fields: [follows.follower_id],
    references: [users.id],
    relationName: "follows_follower_id",
  }),
}));
