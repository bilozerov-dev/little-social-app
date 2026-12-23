import { varchar } from "drizzle-orm/pg-core";

export const sha256Factory = () => varchar({ length: 64 });
