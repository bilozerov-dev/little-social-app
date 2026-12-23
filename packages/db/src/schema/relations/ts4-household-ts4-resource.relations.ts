import { relations } from "drizzle-orm";
import { ts4Households } from "../table/ts4-household.table";
import { ts4Resources } from "../table/ts4-resource.table";

export const ts4HouseholdsToTs4ResourcesRelations = relations(
  ts4Households,
  ({ many }) => ({
    ts4Resources: many(ts4Resources),
  }),
);

export const ts4ResourcesToTs4HouseholdsRelations = relations(
  ts4Resources,
  ({ one }) => ({
    ts4Household: one(ts4Households, {
      fields: [ts4Resources.household_id],
      references: [ts4Households.id],
    }),
  }),
);
