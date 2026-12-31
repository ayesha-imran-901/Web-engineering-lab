CREATE TABLE "study_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"subject" text NOT NULL,
	"topic" text NOT NULL,
	"description" text NOT NULL,
	"seats" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "seats_positive" CHECK ("study_groups"."seats" > 0)
);
