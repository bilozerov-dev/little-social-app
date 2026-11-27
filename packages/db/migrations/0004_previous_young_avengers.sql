CREATE TABLE "follows" (
	"followee_id" bigint,
	"follower_id" bigint,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "follows_followee_id_follower_id_pk" PRIMARY KEY("followee_id","follower_id"),
	CONSTRAINT "follows_no_self_follow" CHECK ("follows"."followee_id" <> "follows"."follower_id")
);
--> statement-breakpoint
ALTER TABLE "follows" ADD CONSTRAINT "follows_followee_id_users_id_fk" FOREIGN KEY ("followee_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "follows" ADD CONSTRAINT "follows_follower_id_users_id_fk" FOREIGN KEY ("follower_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "follows_follower_id_followee_id_idx" ON "follows" USING btree ("follower_id","followee_id");