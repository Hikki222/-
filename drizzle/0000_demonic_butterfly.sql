CREATE TABLE "applications" (
	"id" serial PRIMARY KEY NOT NULL,
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"race" varchar(100) NOT NULL,
	"age" integer NOT NULL,
	"height" integer NOT NULL,
	"origin" varchar(200) NOT NULL,
	"biography" text NOT NULL,
	"skills" text NOT NULL,
	"status" varchar(50) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
