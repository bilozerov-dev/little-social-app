// Tables are defined here and re-exported for drizzle-kit and consumers.
export * from "./table/media.table";
export * from "./table/user.table";
export * from "./table/user-avatar.table";
export * from "./table/post.table";
export * from "./table/post-media.table";
export * from "./table/post-like.table";
export * from "./table/follow.table";
export * from "./relations/user-media.relations";
export * from "./relations/media-user-avatar.relations";
export * from "./relations/user-user-avatar.relations";
export * from "./relations/media-post-media.relations";
export * from "./relations/user-post.relations";
export * from "./relations/user-post-like.relations";
export * from "./relations/post-post-like.relations";
export * from "./relations/post-post-media.relations";
export * from "./relations/user-follower.relations";
