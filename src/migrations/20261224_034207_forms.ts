import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_forms_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__forms_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_form_responses_status" AS ENUM('new', 'open', 'done');
  CREATE TYPE "public"."enum_form_responses_booking" AS ENUM('confirmed', 'waiting', 'canceled');
  CREATE TYPE "public"."enum_form_deliveries_status" AS ENUM('waiting', 'sending', 'sent', 'failed');
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"definition" jsonb,
  	"accepting_responses" boolean DEFAULT true,
  	"closes_at" timestamp(3) with time zone,
  	"template" boolean,
  	"follow_ups" jsonb,
  	"extensions" jsonb,
  	"stages" jsonb,
  	"keep_days" numeric,
  	"autosaved" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_forms_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_forms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_definition" jsonb,
  	"version_accepting_responses" boolean DEFAULT true,
  	"version_closes_at" timestamp(3) with time zone,
  	"version_template" boolean,
  	"version_follow_ups" jsonb,
  	"version_extensions" jsonb,
  	"version_stages" jsonb,
  	"version_keep_days" numeric,
  	"version_autosaved" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__forms_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "form_versions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"number" numeric NOT NULL,
  	"definition" jsonb NOT NULL,
  	"follow_ups" jsonb,
  	"extensions" jsonb,
  	"automatic" jsonb,
  	"keep_days" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_responses" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"version_id" integer NOT NULL,
  	"answers" jsonb NOT NULL,
  	"restricted" jsonb,
  	"status" "enum_form_responses_status" DEFAULT 'new' NOT NULL,
  	"stage" varchar,
  	"assignee_id" integer,
  	"note" varchar,
  	"locale" varchar,
  	"summary" varchar,
  	"search" varchar,
  	"key" varchar NOT NULL,
  	"digest" varchar,
  	"state" varchar,
  	"todo" jsonb,
  	"turn" varchar,
  	"booking" "enum_form_responses_booking",
  	"later" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_deliveries" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"response_id" varchar,
  	"follow_up" jsonb NOT NULL,
  	"settings" jsonb,
  	"status" "enum_form_deliveries_status" DEFAULT 'waiting' NOT NULL,
  	"attempts" numeric DEFAULT 0 NOT NULL,
  	"tries" numeric DEFAULT 0 NOT NULL,
  	"next_attempt_at" timestamp(3) with time zone,
  	"finished_at" timestamp(3) with time zone,
  	"error" varchar,
  	"record" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_locks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_places" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"revision" numeric NOT NULL,
  	"ledger" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_counts" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form" varchar NOT NULL,
  	"version" numeric NOT NULL,
  	"day" varchar NOT NULL,
  	"what" varchar NOT NULL,
  	"total" numeric NOT NULL
  );
  
  ALTER TABLE "media" ADD COLUMN "prefix" varchar DEFAULT '';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "forms_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "form_versions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "form_responses_id" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "form_deliveries_id" varchar;
  ALTER TABLE "_forms_v" ADD CONSTRAINT "_forms_v_parent_id_forms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_versions" ADD CONSTRAINT "form_versions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_version_id_form_versions_id_fk" FOREIGN KEY ("version_id") REFERENCES "public"."form_versions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_assignee_id_users_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_deliveries" ADD CONSTRAINT "form_deliveries_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_deliveries" ADD CONSTRAINT "form_deliveries_response_id_form_responses_id_fk" FOREIGN KEY ("response_id") REFERENCES "public"."form_responses"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "forms_template_idx" ON "forms" USING btree ("template");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "forms__status_idx" ON "forms" USING btree ("_status");
  CREATE INDEX "_forms_v_parent_idx" ON "_forms_v" USING btree ("parent_id");
  CREATE INDEX "_forms_v_version_version_template_idx" ON "_forms_v" USING btree ("version_template");
  CREATE INDEX "_forms_v_version_version_updated_at_idx" ON "_forms_v" USING btree ("version_updated_at");
  CREATE INDEX "_forms_v_version_version_created_at_idx" ON "_forms_v" USING btree ("version_created_at");
  CREATE INDEX "_forms_v_version_version__status_idx" ON "_forms_v" USING btree ("version__status");
  CREATE INDEX "_forms_v_created_at_idx" ON "_forms_v" USING btree ("created_at");
  CREATE INDEX "_forms_v_updated_at_idx" ON "_forms_v" USING btree ("updated_at");
  CREATE INDEX "_forms_v_latest_idx" ON "_forms_v" USING btree ("latest");
  CREATE INDEX "form_versions_form_idx" ON "form_versions" USING btree ("form_id");
  CREATE INDEX "form_versions_keep_days_idx" ON "form_versions" USING btree ("keep_days");
  CREATE INDEX "form_versions_updated_at_idx" ON "form_versions" USING btree ("updated_at");
  CREATE INDEX "form_versions_created_at_idx" ON "form_versions" USING btree ("created_at");
  CREATE UNIQUE INDEX "form_number_idx" ON "form_versions" USING btree ("form_id","number");
  CREATE INDEX "form_responses_form_idx" ON "form_responses" USING btree ("form_id");
  CREATE INDEX "form_responses_version_idx" ON "form_responses" USING btree ("version_id");
  CREATE INDEX "form_responses_status_idx" ON "form_responses" USING btree ("status");
  CREATE INDEX "form_responses_stage_idx" ON "form_responses" USING btree ("stage");
  CREATE INDEX "form_responses_assignee_idx" ON "form_responses" USING btree ("assignee_id");
  CREATE INDEX "form_responses_state_idx" ON "form_responses" USING btree ("state");
  CREATE INDEX "form_responses_booking_idx" ON "form_responses" USING btree ("booking");
  CREATE INDEX "form_responses_updated_at_idx" ON "form_responses" USING btree ("updated_at");
  CREATE INDEX "form_responses_created_at_idx" ON "form_responses" USING btree ("created_at");
  CREATE UNIQUE INDEX "form_key_idx" ON "form_responses" USING btree ("form_id","key");
  CREATE INDEX "form_createdAt_idx" ON "form_responses" USING btree ("form_id","created_at");
  CREATE INDEX "form_deliveries_form_idx" ON "form_deliveries" USING btree ("form_id");
  CREATE INDEX "form_deliveries_response_idx" ON "form_deliveries" USING btree ("response_id");
  CREATE INDEX "form_deliveries_updated_at_idx" ON "form_deliveries" USING btree ("updated_at");
  CREATE INDEX "form_deliveries_created_at_idx" ON "form_deliveries" USING btree ("created_at");
  CREATE INDEX "status_nextAttemptAt_idx" ON "form_deliveries" USING btree ("status","next_attempt_at");
  CREATE UNIQUE INDEX "form_locks_key_idx" ON "form_locks" USING btree ("key");
  CREATE INDEX "form_locks_updated_at_idx" ON "form_locks" USING btree ("updated_at");
  CREATE INDEX "form_locks_created_at_idx" ON "form_locks" USING btree ("created_at");
  CREATE INDEX "form_places_updated_at_idx" ON "form_places" USING btree ("updated_at");
  CREATE INDEX "form_places_created_at_idx" ON "form_places" USING btree ("created_at");
  CREATE INDEX "form_day_idx" ON "form_counts" USING btree ("form","day");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_versions_fk" FOREIGN KEY ("form_versions_id") REFERENCES "public"."form_versions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_responses_fk" FOREIGN KEY ("form_responses_id") REFERENCES "public"."form_responses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_deliveries_fk" FOREIGN KEY ("form_deliveries_id") REFERENCES "public"."form_deliveries"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_versions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_versions_id");
  CREATE INDEX "payload_locked_documents_rels_form_responses_id_idx" ON "payload_locked_documents_rels" USING btree ("form_responses_id");
  CREATE INDEX "payload_locked_documents_rels_form_deliveries_id_idx" ON "payload_locked_documents_rels" USING btree ("form_deliveries_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "forms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_forms_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_versions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_responses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_deliveries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_locks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_places" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_counts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "_forms_v" CASCADE;
  DROP TABLE "form_versions" CASCADE;
  DROP TABLE "form_responses" CASCADE;
  DROP TABLE "form_deliveries" CASCADE;
  DROP TABLE "form_locks" CASCADE;
  DROP TABLE "form_places" CASCADE;
  DROP TABLE "form_counts" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_forms_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_form_versions_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_form_responses_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_form_deliveries_fk";
  
  DROP INDEX "payload_locked_documents_rels_forms_id_idx";
  DROP INDEX "payload_locked_documents_rels_form_versions_id_idx";
  DROP INDEX "payload_locked_documents_rels_form_responses_id_idx";
  DROP INDEX "payload_locked_documents_rels_form_deliveries_id_idx";
  ALTER TABLE "media" DROP COLUMN "prefix";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "forms_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "form_versions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "form_responses_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "form_deliveries_id";
  DROP TYPE "public"."enum_forms_status";
  DROP TYPE "public"."enum__forms_v_version_status";
  DROP TYPE "public"."enum_form_responses_status";
  DROP TYPE "public"."enum_form_responses_booking";
  DROP TYPE "public"."enum_form_deliveries_status";`)
}
