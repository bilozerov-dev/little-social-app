import { relations } from "drizzle-orm";
import { ts4Households } from "../table/ts4-household.table";
import { media } from "../table/media.table";

export const ts4HouseholdsToMediaRelations = relations(
  ts4Households,
  ({ one }) => ({
    preview_media: one(media, {
      fields: [ts4Households.preview_media_id],
      references: [media.id],
    }),
  }),
);
