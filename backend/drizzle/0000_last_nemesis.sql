CREATE TABLE "students" (
	"id" serial PRIMARY KEY NOT NULL,
	"marital_status" text,
	"application_mode" integer,
	"course" integer,
	"unemployment_rate" numeric NOT NULL,
	"inflation_rate" numeric NOT NULL,
	"gdp" numeric NOT NULL,
	"target" text NOT NULL,
	"risk_score" numeric,
	"prediction" text,
	"created_at" timestamp DEFAULT now()
);
