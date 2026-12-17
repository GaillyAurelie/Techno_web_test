CREATE TABLE "annonces" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"title" text NOT NULL,
	"description" text NOT NULL,
	"price" integer NOT NULL,
	"date" timestamp NOT NULL
);
--> statement-breakpoint

