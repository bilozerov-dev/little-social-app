import { pgEnum } from "drizzle-orm/pg-core";

export const statusEnumFactory = (name: string) =>
  pgEnum(name, ["pending", "ready", "failed"]);

export const uploadingStatusEnumFactory = (name: string) =>
  pgEnum(name, ["uploading", "processing", "ready", "failed"]);
