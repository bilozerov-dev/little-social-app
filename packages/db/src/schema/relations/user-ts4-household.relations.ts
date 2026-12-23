import { relations } from "drizzle-orm";
import { ts4Households } from "../table/ts4-household.table";
import { users } from "../table/user.table";

export const usersToTs4HouseholdsRelations = relations(users, ({ many }) => ({
  ts4Households: many(ts4Households),
}));

export const ts4HouseholdsToUsersRelations = relations(
  ts4Households,
  ({ one }) => ({
    owner: one(users, {
      fields: [ts4Households.owner_id],
      references: [users.id],
    }),
  }),
);
