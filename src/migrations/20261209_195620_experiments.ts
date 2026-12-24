import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_xp_experiments_targeting_arms" AS ENUM('control', 'variantA', 'variantB', 'variantC', 'holdout');
  CREATE TYPE "public"."enum_xp_experiments_targeting_kind" AS ENUM('attribute', 'cohort');
  CREATE TYPE "public"."enum_xp_experiments_targeting_op" AS ENUM('eq', 'neq', 'in', 'nin', 'contains', 'gt', 'gte', 'lt', 'lte');
  CREATE TYPE "public"."enum_xp_experiments_targeting_goal_completed" AS ENUM('completed', 'notCompleted');
  CREATE TYPE "public"."enum_xp_experiments_arms_key" AS ENUM('control', 'variantA', 'variantB', 'variantC', 'holdout');
  CREATE TYPE "public"."enum_xp_experiments_arms_kind" AS ENUM('control', 'variant', 'holdout');
  CREATE TYPE "public"."enum_xp_experiments_arms_slot" AS ENUM('control', 'variantA', 'variantB', 'variantC');
  CREATE TYPE "public"."enum_xp_experiments_status" AS ENUM('draft', 'running', 'paused', 'stopped', 'decided', 'archived');
  CREATE TYPE "public"."enum_xp_experiments_kind" AS ENUM('block', 'page', 'flag', 'code');
  CREATE TYPE "public"."enum_xp_experiments_exposure_policy" AS ENUM('render', 'viewport', 'pageview', 'manual');
  CREATE TYPE "public"."enum_xp_experiments_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum_xp_experiments_analysis_method" AS ENUM('sequential', 'bayesian');
  CREATE TYPE "public"."enum_xp_experiments_analysis_cuped" AS ENUM('auto', 'off');
  CREATE TYPE "public"."enum__xp_experiments_v_version_targeting_arms" AS ENUM('control', 'variantA', 'variantB', 'variantC', 'holdout');
  CREATE TYPE "public"."enum__xp_experiments_v_version_targeting_kind" AS ENUM('attribute', 'cohort');
  CREATE TYPE "public"."enum__xp_experiments_v_version_targeting_op" AS ENUM('eq', 'neq', 'in', 'nin', 'contains', 'gt', 'gte', 'lt', 'lte');
  CREATE TYPE "public"."enum__xp_experiments_v_version_targeting_goal_completed" AS ENUM('completed', 'notCompleted');
  CREATE TYPE "public"."enum__xp_experiments_v_version_arms_key" AS ENUM('control', 'variantA', 'variantB', 'variantC', 'holdout');
  CREATE TYPE "public"."enum__xp_experiments_v_version_arms_kind" AS ENUM('control', 'variant', 'holdout');
  CREATE TYPE "public"."enum__xp_experiments_v_version_arms_slot" AS ENUM('control', 'variantA', 'variantB', 'variantC');
  CREATE TYPE "public"."enum__xp_experiments_v_version_status" AS ENUM('draft', 'running', 'paused', 'stopped', 'decided', 'archived');
  CREATE TYPE "public"."enum__xp_experiments_v_version_kind" AS ENUM('block', 'page', 'flag', 'code');
  CREATE TYPE "public"."enum__xp_experiments_v_version_exposure_policy" AS ENUM('render', 'viewport', 'pageview', 'manual');
  CREATE TYPE "public"."enum__xp_experiments_v_version_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum__xp_experiments_v_version_analysis_method" AS ENUM('sequential', 'bayesian');
  CREATE TYPE "public"."enum__xp_experiments_v_version_analysis_cuped" AS ENUM('auto', 'off');
  CREATE TYPE "public"."enum_xp_metrics_direction" AS ENUM('increase', 'decrease');
  CREATE TYPE "public"."enum_xp_metrics_capping_type" AS ENUM('percentile', 'absolute');
  CREATE TYPE "public"."enum_xp_phases_phase_kind" AS ENUM('test', 'rollout');
  CREATE TYPE "public"."enum_xp_layers_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum_xp_events_type" AS ENUM('exposure', 'conversion', 'arm-mismatch');
  CREATE TYPE "public"."enum_xp_events_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum_xp_cohorts_state" AS ENUM('ready');
  CREATE TABLE "xp_experiments_targeting_arms" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_xp_experiments_targeting_arms",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "xp_experiments_targeting" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_xp_experiments_targeting_kind" DEFAULT 'attribute' NOT NULL,
  	"attribute" varchar,
  	"op" "enum_xp_experiments_targeting_op",
  	"value" jsonb,
  	"source_experiment_id" integer,
  	"source_phase" numeric,
  	"goal_metric_id" integer,
  	"goal_completed" "enum_xp_experiments_targeting_goal_completed",
  	"include" boolean DEFAULT true
  );
  
  CREATE TABLE "xp_experiments_arms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_xp_experiments_arms_key" NOT NULL,
  	"label" varchar NOT NULL,
  	"weight" numeric NOT NULL,
  	"kind" "enum_xp_experiments_arms_kind" NOT NULL,
  	"slot" "enum_xp_experiments_arms_slot",
  	"params" jsonb,
  	"page_target" varchar
  );
  
  CREATE TABLE "xp_experiments_schedule_windows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"days" jsonb NOT NULL,
  	"from" varchar NOT NULL,
  	"to" varchar NOT NULL
  );
  
  CREATE TABLE "xp_experiments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_xp_experiments_status" DEFAULT 'draft' NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"hypothesis" varchar,
  	"kind" "enum_xp_experiments_kind" NOT NULL,
  	"page_collection" varchar,
  	"flag_point" varchar,
  	"exposure_policy" "enum_xp_experiments_exposure_policy" NOT NULL,
  	"unit_type" "enum_xp_experiments_unit_type" DEFAULT 'visitor' NOT NULL,
  	"allocation" numeric DEFAULT 100 NOT NULL,
  	"layer_id" integer,
  	"metrics_primary_id" integer,
  	"analysis_method" "enum_xp_experiments_analysis_method" DEFAULT 'sequential',
  	"analysis_cuped" "enum_xp_experiments_analysis_cuped" DEFAULT 'auto',
  	"analysis_min_exposures_per_arm" numeric DEFAULT 200,
  	"analysis_planned_duration_days" numeric,
  	"analysis_attribution_window_hours" numeric,
  	"analysis_sequential_tuning_parameter" numeric,
  	"analysis_reach_per_day" numeric,
  	"schedule_start_at" timestamp(3) with time zone,
  	"schedule_end_at" timestamp(3) with time zone,
  	"schedule_time_zone" varchar,
  	"layer_slices" jsonb,
  	"phase" numeric DEFAULT 0,
  	"seed" varchar,
  	"started_at" timestamp(3) with time zone,
  	"stopped_at" timestamp(3) with time zone,
  	"paused_at" timestamp(3) with time zone,
  	"decided_at" timestamp(3) with time zone,
  	"archived_at" timestamp(3) with time zone,
  	"claim_from" timestamp(3) with time zone,
  	"claim_to" timestamp(3) with time zone,
  	"paused_by" varchar,
  	"pause_reason" varchar,
  	"decision_winner_arm" varchar,
  	"decision_verdict_code" varchar,
  	"decision_note" varchar,
  	"decision_decided_by" varchar,
  	"decision_snapshot_id" varchar,
  	"decision_discarded_at" timestamp(3) with time zone,
  	"decision_content_report" jsonb,
  	"decision_holdout_released_at" timestamp(3) with time zone,
  	"decision_pages_released_at" timestamp(3) with time zone,
  	"decision_pages_released_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_experiments_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"xp_metrics_id" integer
  );
  
  CREATE TABLE "_xp_experiments_v_version_targeting_arms" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__xp_experiments_v_version_targeting_arms",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_xp_experiments_v_version_targeting" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__xp_experiments_v_version_targeting_kind" DEFAULT 'attribute' NOT NULL,
  	"attribute" varchar,
  	"op" "enum__xp_experiments_v_version_targeting_op",
  	"value" jsonb,
  	"source_experiment_id" integer,
  	"source_phase" numeric,
  	"goal_metric_id" integer,
  	"goal_completed" "enum__xp_experiments_v_version_targeting_goal_completed",
  	"include" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_xp_experiments_v_version_arms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum__xp_experiments_v_version_arms_key" NOT NULL,
  	"label" varchar NOT NULL,
  	"weight" numeric NOT NULL,
  	"kind" "enum__xp_experiments_v_version_arms_kind" NOT NULL,
  	"slot" "enum__xp_experiments_v_version_arms_slot",
  	"params" jsonb,
  	"page_target" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_xp_experiments_v_version_schedule_windows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"days" jsonb NOT NULL,
  	"from" varchar NOT NULL,
  	"to" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_xp_experiments_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_status" "enum__xp_experiments_v_version_status" DEFAULT 'draft' NOT NULL,
  	"version_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_hypothesis" varchar,
  	"version_kind" "enum__xp_experiments_v_version_kind" NOT NULL,
  	"version_page_collection" varchar,
  	"version_flag_point" varchar,
  	"version_exposure_policy" "enum__xp_experiments_v_version_exposure_policy" NOT NULL,
  	"version_unit_type" "enum__xp_experiments_v_version_unit_type" DEFAULT 'visitor' NOT NULL,
  	"version_allocation" numeric DEFAULT 100 NOT NULL,
  	"version_layer_id" integer,
  	"version_metrics_primary_id" integer,
  	"version_analysis_method" "enum__xp_experiments_v_version_analysis_method" DEFAULT 'sequential',
  	"version_analysis_cuped" "enum__xp_experiments_v_version_analysis_cuped" DEFAULT 'auto',
  	"version_analysis_min_exposures_per_arm" numeric DEFAULT 200,
  	"version_analysis_planned_duration_days" numeric,
  	"version_analysis_attribution_window_hours" numeric,
  	"version_analysis_sequential_tuning_parameter" numeric,
  	"version_analysis_reach_per_day" numeric,
  	"version_schedule_start_at" timestamp(3) with time zone,
  	"version_schedule_end_at" timestamp(3) with time zone,
  	"version_schedule_time_zone" varchar,
  	"version_layer_slices" jsonb,
  	"version_phase" numeric DEFAULT 0,
  	"version_seed" varchar,
  	"version_started_at" timestamp(3) with time zone,
  	"version_stopped_at" timestamp(3) with time zone,
  	"version_paused_at" timestamp(3) with time zone,
  	"version_decided_at" timestamp(3) with time zone,
  	"version_archived_at" timestamp(3) with time zone,
  	"version_claim_from" timestamp(3) with time zone,
  	"version_claim_to" timestamp(3) with time zone,
  	"version_paused_by" varchar,
  	"version_pause_reason" varchar,
  	"version_decision_winner_arm" varchar,
  	"version_decision_verdict_code" varchar,
  	"version_decision_note" varchar,
  	"version_decision_decided_by" varchar,
  	"version_decision_snapshot_id" varchar,
  	"version_decision_discarded_at" timestamp(3) with time zone,
  	"version_decision_content_report" jsonb,
  	"version_decision_holdout_released_at" timestamp(3) with time zone,
  	"version_decision_pages_released_at" timestamp(3) with time zone,
  	"version_decision_pages_released_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_xp_experiments_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"xp_metrics_id" integer
  );
  
  CREATE TABLE "xp_metrics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"source" varchar NOT NULL,
  	"direction" "enum_xp_metrics_direction" DEFAULT 'increase' NOT NULL,
  	"attribution_window_hours" numeric DEFAULT 168,
  	"capping_type" "enum_xp_metrics_capping_type",
  	"capping_value" numeric,
  	"min_sample_size" numeric DEFAULT 150,
  	"guardrail_threshold" numeric DEFAULT 0.05,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_phases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"experiment_id" integer,
  	"phase" numeric NOT NULL,
  	"phase_kind" "enum_xp_phases_phase_kind" NOT NULL,
  	"started_at" timestamp(3) with time zone NOT NULL,
  	"ended_at" timestamp(3) with time zone,
  	"seed" varchar NOT NULL,
  	"arms" jsonb,
  	"allocation" jsonb,
  	"allocation_changes" jsonb,
  	"targeting" jsonb,
  	"metric_definitions" jsonb,
  	"analysis" jsonb,
  	"placement_docs" jsonb,
  	"content_changes" jsonb,
  	"pauses" jsonb,
  	"schedule" jsonb,
  	"schedule_changes" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_layers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"unit_type" "enum_xp_layers_unit_type" NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_xp_events_type" NOT NULL,
  	"experiment_id" integer,
  	"phase" numeric,
  	"arm" varchar,
  	"unit_id" varchar NOT NULL,
  	"unit_type" "enum_xp_events_unit_type" NOT NULL,
  	"user_id" varchar,
  	"event_name" varchar,
  	"value" numeric,
  	"ts" timestamp(3) with time zone NOT NULL,
  	"dimensions" jsonb,
  	"attributes" jsonb,
  	"dedupe_key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_identities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"anonymous_id" varchar NOT NULL,
  	"user_id" varchar NOT NULL,
  	"linked_at" timestamp(3) with time zone NOT NULL,
  	"verified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_results_snapshots" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"experiment_id" integer,
  	"phase" numeric NOT NULL,
  	"computed_at" timestamp(3) with time zone NOT NULL,
  	"window" jsonb NOT NULL,
  	"snapshot" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_cohort_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cohort_key" varchar NOT NULL,
  	"unit_id" varchar NOT NULL,
  	"built_at" timestamp(3) with time zone NOT NULL,
  	"entered_at" timestamp(3) with time zone NOT NULL,
  	"exited_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_cohorts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cohort_key" varchar NOT NULL,
  	"rule" jsonb NOT NULL,
  	"state" "enum_xp_cohorts_state" NOT NULL,
  	"closed" boolean DEFAULT false,
  	"members" numeric NOT NULL,
  	"built_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "xp_state" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"revision" numeric DEFAULT 0,
  	"retired_slugs" jsonb,
  	"manifest" jsonb,
  	"flag_defaults" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_experiments_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_metrics_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_phases_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_layers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_identities_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_results_snapshots_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_cohort_members_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "xp_cohorts_id" integer;
  ALTER TABLE "xp_experiments_targeting_arms" ADD CONSTRAINT "xp_experiments_targeting_arms_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."xp_experiments_targeting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_experiments_targeting" ADD CONSTRAINT "xp_experiments_targeting_goal_metric_id_xp_metrics_id_fk" FOREIGN KEY ("goal_metric_id") REFERENCES "public"."xp_metrics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_experiments_targeting" ADD CONSTRAINT "xp_experiments_targeting_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_experiments_targeting" ADD CONSTRAINT "xp_experiments_targeting_source_experiment_id_xp_ex_65b22de8_fk" FOREIGN KEY ("source_experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_experiments_arms" ADD CONSTRAINT "xp_experiments_arms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_experiments_schedule_windows" ADD CONSTRAINT "xp_experiments_schedule_windows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_experiments" ADD CONSTRAINT "xp_experiments_layer_id_xp_layers_id_fk" FOREIGN KEY ("layer_id") REFERENCES "public"."xp_layers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_experiments" ADD CONSTRAINT "xp_experiments_metrics_primary_id_xp_metrics_id_fk" FOREIGN KEY ("metrics_primary_id") REFERENCES "public"."xp_metrics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_experiments_rels" ADD CONSTRAINT "xp_experiments_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_experiments_rels" ADD CONSTRAINT "xp_experiments_rels_xp_metrics_fk" FOREIGN KEY ("xp_metrics_id") REFERENCES "public"."xp_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_targeting_arms" ADD CONSTRAINT "_xp_experiments_v_version_targeting_arms_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_xp_experiments_v_version_targeting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_targeting" ADD CONSTRAINT "_xp_experiments_v_version_targeting_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_xp_experiments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_targeting" ADD CONSTRAINT "_xp_experiments_v_version_targeting_source_experime_1154ecc1_fk" FOREIGN KEY ("source_experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_targeting" ADD CONSTRAINT "_xp_experiments_v_version_targeting_goal_metric_id__dc9b0111_fk" FOREIGN KEY ("goal_metric_id") REFERENCES "public"."xp_metrics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_arms" ADD CONSTRAINT "_xp_experiments_v_version_arms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_xp_experiments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_version_schedule_windows" ADD CONSTRAINT "_xp_experiments_v_version_schedule_windows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_xp_experiments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v" ADD CONSTRAINT "_xp_experiments_v_parent_id_xp_experiments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v" ADD CONSTRAINT "_xp_experiments_v_version_layer_id_xp_layers_id_fk" FOREIGN KEY ("version_layer_id") REFERENCES "public"."xp_layers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v" ADD CONSTRAINT "_xp_experiments_v_version_metrics_primary_id_xp_metrics_id_fk" FOREIGN KEY ("version_metrics_primary_id") REFERENCES "public"."xp_metrics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_rels" ADD CONSTRAINT "_xp_experiments_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_xp_experiments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xp_experiments_v_rels" ADD CONSTRAINT "_xp_experiments_v_rels_xp_metrics_fk" FOREIGN KEY ("xp_metrics_id") REFERENCES "public"."xp_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xp_phases" ADD CONSTRAINT "xp_phases_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_events" ADD CONSTRAINT "xp_events_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_results_snapshots" ADD CONSTRAINT "xp_results_snapshots_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "xp_experiments_targeting_arms_order_idx" ON "xp_experiments_targeting_arms" USING btree ("order");
  CREATE INDEX "xp_experiments_targeting_arms_parent_idx" ON "xp_experiments_targeting_arms" USING btree ("parent_id");
  CREATE INDEX "xp_experiments_targeting_order_idx" ON "xp_experiments_targeting" USING btree ("_order");
  CREATE INDEX "xp_experiments_targeting_parent_id_idx" ON "xp_experiments_targeting" USING btree ("_parent_id");
  CREATE INDEX "xp_experiments_targeting_source_experiment_idx" ON "xp_experiments_targeting" USING btree ("source_experiment_id");
  CREATE INDEX "xp_experiments_targeting_goal_metric_idx" ON "xp_experiments_targeting" USING btree ("goal_metric_id");
  CREATE INDEX "xp_experiments_arms_order_idx" ON "xp_experiments_arms" USING btree ("_order");
  CREATE INDEX "xp_experiments_arms_parent_id_idx" ON "xp_experiments_arms" USING btree ("_parent_id");
  CREATE INDEX "xp_experiments_schedule_windows_order_idx" ON "xp_experiments_schedule_windows" USING btree ("_order");
  CREATE INDEX "xp_experiments_schedule_windows_parent_id_idx" ON "xp_experiments_schedule_windows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "xp_experiments_slug_idx" ON "xp_experiments" USING btree ("slug");
  CREATE INDEX "xp_experiments_layer_idx" ON "xp_experiments" USING btree ("layer_id");
  CREATE INDEX "xp_experiments_metrics_metrics_primary_idx" ON "xp_experiments" USING btree ("metrics_primary_id");
  CREATE INDEX "xp_experiments_updated_at_idx" ON "xp_experiments" USING btree ("updated_at");
  CREATE INDEX "xp_experiments_created_at_idx" ON "xp_experiments" USING btree ("created_at");
  CREATE INDEX "xp_experiments_rels_order_idx" ON "xp_experiments_rels" USING btree ("order");
  CREATE INDEX "xp_experiments_rels_parent_idx" ON "xp_experiments_rels" USING btree ("parent_id");
  CREATE INDEX "xp_experiments_rels_path_idx" ON "xp_experiments_rels" USING btree ("path");
  CREATE INDEX "xp_experiments_rels_xp_metrics_id_idx" ON "xp_experiments_rels" USING btree ("xp_metrics_id");
  CREATE INDEX "_xp_experiments_v_version_targeting_arms_order_idx" ON "_xp_experiments_v_version_targeting_arms" USING btree ("order");
  CREATE INDEX "_xp_experiments_v_version_targeting_arms_parent_idx" ON "_xp_experiments_v_version_targeting_arms" USING btree ("parent_id");
  CREATE INDEX "_xp_experiments_v_version_targeting_order_idx" ON "_xp_experiments_v_version_targeting" USING btree ("_order");
  CREATE INDEX "_xp_experiments_v_version_targeting_parent_id_idx" ON "_xp_experiments_v_version_targeting" USING btree ("_parent_id");
  CREATE INDEX "_xp_experiments_v_version_targeting_source_experiment_idx" ON "_xp_experiments_v_version_targeting" USING btree ("source_experiment_id");
  CREATE INDEX "_xp_experiments_v_version_targeting_goal_metric_idx" ON "_xp_experiments_v_version_targeting" USING btree ("goal_metric_id");
  CREATE INDEX "_xp_experiments_v_version_arms_order_idx" ON "_xp_experiments_v_version_arms" USING btree ("_order");
  CREATE INDEX "_xp_experiments_v_version_arms_parent_id_idx" ON "_xp_experiments_v_version_arms" USING btree ("_parent_id");
  CREATE INDEX "_xp_experiments_v_version_schedule_windows_order_idx" ON "_xp_experiments_v_version_schedule_windows" USING btree ("_order");
  CREATE INDEX "_xp_experiments_v_version_schedule_windows_parent_id_idx" ON "_xp_experiments_v_version_schedule_windows" USING btree ("_parent_id");
  CREATE INDEX "_xp_experiments_v_parent_idx" ON "_xp_experiments_v" USING btree ("parent_id");
  CREATE INDEX "_xp_experiments_v_version_version_slug_idx" ON "_xp_experiments_v" USING btree ("version_slug");
  CREATE INDEX "_xp_experiments_v_version_version_layer_idx" ON "_xp_experiments_v" USING btree ("version_layer_id");
  CREATE INDEX "_xp_experiments_v_version_metrics_version_metrics_primar_idx" ON "_xp_experiments_v" USING btree ("version_metrics_primary_id");
  CREATE INDEX "_xp_experiments_v_version_version_updated_at_idx" ON "_xp_experiments_v" USING btree ("version_updated_at");
  CREATE INDEX "_xp_experiments_v_version_version_created_at_idx" ON "_xp_experiments_v" USING btree ("version_created_at");
  CREATE INDEX "_xp_experiments_v_created_at_idx" ON "_xp_experiments_v" USING btree ("created_at");
  CREATE INDEX "_xp_experiments_v_updated_at_idx" ON "_xp_experiments_v" USING btree ("updated_at");
  CREATE INDEX "_xp_experiments_v_rels_order_idx" ON "_xp_experiments_v_rels" USING btree ("order");
  CREATE INDEX "_xp_experiments_v_rels_parent_idx" ON "_xp_experiments_v_rels" USING btree ("parent_id");
  CREATE INDEX "_xp_experiments_v_rels_path_idx" ON "_xp_experiments_v_rels" USING btree ("path");
  CREATE INDEX "_xp_experiments_v_rels_xp_metrics_id_idx" ON "_xp_experiments_v_rels" USING btree ("xp_metrics_id");
  CREATE UNIQUE INDEX "xp_metrics_slug_idx" ON "xp_metrics" USING btree ("slug");
  CREATE INDEX "xp_metrics_updated_at_idx" ON "xp_metrics" USING btree ("updated_at");
  CREATE INDEX "xp_metrics_created_at_idx" ON "xp_metrics" USING btree ("created_at");
  CREATE INDEX "xp_phases_experiment_idx" ON "xp_phases" USING btree ("experiment_id");
  CREATE INDEX "xp_phases_updated_at_idx" ON "xp_phases" USING btree ("updated_at");
  CREATE INDEX "xp_phases_created_at_idx" ON "xp_phases" USING btree ("created_at");
  CREATE UNIQUE INDEX "xp_layers_slug_idx" ON "xp_layers" USING btree ("slug");
  CREATE INDEX "xp_layers_updated_at_idx" ON "xp_layers" USING btree ("updated_at");
  CREATE INDEX "xp_layers_created_at_idx" ON "xp_layers" USING btree ("created_at");
  CREATE INDEX "xp_events_experiment_idx" ON "xp_events" USING btree ("experiment_id");
  CREATE UNIQUE INDEX "xp_events_dedupe_key_idx" ON "xp_events" USING btree ("dedupe_key");
  CREATE INDEX "xp_events_updated_at_idx" ON "xp_events" USING btree ("updated_at");
  CREATE INDEX "xp_events_created_at_idx" ON "xp_events" USING btree ("created_at");
  CREATE INDEX "experiment_phase_type_ts_idx" ON "xp_events" USING btree ("experiment_id","phase","type","ts");
  CREATE INDEX "unitId_experiment_idx" ON "xp_events" USING btree ("unit_id","experiment_id");
  CREATE INDEX "type_eventName_ts_idx" ON "xp_events" USING btree ("type","event_name","ts");
  CREATE INDEX "experiment_type_ts_idx" ON "xp_events" USING btree ("experiment_id","type","ts");
  CREATE UNIQUE INDEX "xp_identities_anonymous_id_idx" ON "xp_identities" USING btree ("anonymous_id");
  CREATE INDEX "xp_identities_user_id_idx" ON "xp_identities" USING btree ("user_id");
  CREATE INDEX "xp_identities_updated_at_idx" ON "xp_identities" USING btree ("updated_at");
  CREATE INDEX "xp_identities_created_at_idx" ON "xp_identities" USING btree ("created_at");
  CREATE INDEX "xp_results_snapshots_experiment_idx" ON "xp_results_snapshots" USING btree ("experiment_id");
  CREATE INDEX "xp_results_snapshots_updated_at_idx" ON "xp_results_snapshots" USING btree ("updated_at");
  CREATE INDEX "xp_results_snapshots_created_at_idx" ON "xp_results_snapshots" USING btree ("created_at");
  CREATE INDEX "experiment_computedAt_idx" ON "xp_results_snapshots" USING btree ("experiment_id","computed_at");
  CREATE INDEX "xp_cohort_members_updated_at_idx" ON "xp_cohort_members" USING btree ("updated_at");
  CREATE INDEX "xp_cohort_members_created_at_idx" ON "xp_cohort_members" USING btree ("created_at");
  CREATE UNIQUE INDEX "cohortKey_unitId_idx" ON "xp_cohort_members" USING btree ("cohort_key","unit_id");
  CREATE UNIQUE INDEX "xp_cohorts_cohort_key_idx" ON "xp_cohorts" USING btree ("cohort_key");
  CREATE INDEX "xp_cohorts_updated_at_idx" ON "xp_cohorts" USING btree ("updated_at");
  CREATE INDEX "xp_cohorts_created_at_idx" ON "xp_cohorts" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_experiments_fk" FOREIGN KEY ("xp_experiments_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_metrics_fk" FOREIGN KEY ("xp_metrics_id") REFERENCES "public"."xp_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_phases_fk" FOREIGN KEY ("xp_phases_id") REFERENCES "public"."xp_phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_layers_fk" FOREIGN KEY ("xp_layers_id") REFERENCES "public"."xp_layers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_events_fk" FOREIGN KEY ("xp_events_id") REFERENCES "public"."xp_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_identities_fk" FOREIGN KEY ("xp_identities_id") REFERENCES "public"."xp_identities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_results_snapshots_fk" FOREIGN KEY ("xp_results_snapshots_id") REFERENCES "public"."xp_results_snapshots"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_cohort_members_fk" FOREIGN KEY ("xp_cohort_members_id") REFERENCES "public"."xp_cohort_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_cohorts_fk" FOREIGN KEY ("xp_cohorts_id") REFERENCES "public"."xp_cohorts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_xp_experiments_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_experiments_id");
  CREATE INDEX "payload_locked_documents_rels_xp_metrics_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_metrics_id");
  CREATE INDEX "payload_locked_documents_rels_xp_phases_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_phases_id");
  CREATE INDEX "payload_locked_documents_rels_xp_layers_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_layers_id");
  CREATE INDEX "payload_locked_documents_rels_xp_events_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_events_id");
  CREATE INDEX "payload_locked_documents_rels_xp_identities_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_identities_id");
  CREATE INDEX "payload_locked_documents_rels_xp_results_snapshots_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_results_snapshots_id");
  CREATE INDEX "payload_locked_documents_rels_xp_cohort_members_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_cohort_members_id");
  CREATE INDEX "payload_locked_documents_rels_xp_cohorts_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_cohorts_id");`)

  // Host table for the experiments rate limiter (src/experiments/rateLimit.ts).
  // It lives in its own schema: Payload's dev push mode introspects (and would
  // try to drop) unknown tables in "public".
  await db.execute(sql`
   CREATE SCHEMA IF NOT EXISTS "xp_host";
   CREATE TABLE IF NOT EXISTS "xp_host"."request_limits" (
  	"scope" text NOT NULL,
  	"bucket_key" text NOT NULL,
  	"minute" bigint NOT NULL,
  	"requests" integer NOT NULL,
  	PRIMARY KEY ("scope", "bucket_key")
  );
  CREATE INDEX IF NOT EXISTS "request_limits_minute" ON "xp_host"."request_limits" USING btree ("minute");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DROP SCHEMA IF EXISTS "xp_host" CASCADE;`)
  await db.execute(sql`
   ALTER TABLE "xp_experiments_targeting_arms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_experiments_targeting" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_experiments_arms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_experiments_schedule_windows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_experiments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_experiments_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v_version_targeting_arms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v_version_targeting" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v_version_arms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v_version_schedule_windows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_xp_experiments_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_metrics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_phases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_identities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_results_snapshots" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_cohort_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_cohorts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "xp_state" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "xp_experiments_targeting_arms" CASCADE;
  DROP TABLE "xp_experiments_targeting" CASCADE;
  DROP TABLE "xp_experiments_arms" CASCADE;
  DROP TABLE "xp_experiments_schedule_windows" CASCADE;
  DROP TABLE "xp_experiments" CASCADE;
  DROP TABLE "xp_experiments_rels" CASCADE;
  DROP TABLE "_xp_experiments_v_version_targeting_arms" CASCADE;
  DROP TABLE "_xp_experiments_v_version_targeting" CASCADE;
  DROP TABLE "_xp_experiments_v_version_arms" CASCADE;
  DROP TABLE "_xp_experiments_v_version_schedule_windows" CASCADE;
  DROP TABLE "_xp_experiments_v" CASCADE;
  DROP TABLE "_xp_experiments_v_rels" CASCADE;
  DROP TABLE "xp_metrics" CASCADE;
  DROP TABLE "xp_phases" CASCADE;
  DROP TABLE "xp_layers" CASCADE;
  DROP TABLE "xp_events" CASCADE;
  DROP TABLE "xp_identities" CASCADE;
  DROP TABLE "xp_results_snapshots" CASCADE;
  DROP TABLE "xp_cohort_members" CASCADE;
  DROP TABLE "xp_cohorts" CASCADE;
  DROP TABLE "xp_state" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_experiments_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_metrics_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_phases_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_layers_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_identities_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_results_snapshots_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_cohort_members_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_xp_cohorts_fk";
  
  DROP INDEX "payload_locked_documents_rels_xp_experiments_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_metrics_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_phases_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_layers_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_identities_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_results_snapshots_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_cohort_members_id_idx";
  DROP INDEX "payload_locked_documents_rels_xp_cohorts_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_experiments_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_metrics_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_phases_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_layers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_identities_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_results_snapshots_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_cohort_members_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "xp_cohorts_id";
  DROP TYPE "public"."enum_xp_experiments_targeting_arms";
  DROP TYPE "public"."enum_xp_experiments_targeting_kind";
  DROP TYPE "public"."enum_xp_experiments_targeting_op";
  DROP TYPE "public"."enum_xp_experiments_targeting_goal_completed";
  DROP TYPE "public"."enum_xp_experiments_arms_key";
  DROP TYPE "public"."enum_xp_experiments_arms_kind";
  DROP TYPE "public"."enum_xp_experiments_arms_slot";
  DROP TYPE "public"."enum_xp_experiments_status";
  DROP TYPE "public"."enum_xp_experiments_kind";
  DROP TYPE "public"."enum_xp_experiments_exposure_policy";
  DROP TYPE "public"."enum_xp_experiments_unit_type";
  DROP TYPE "public"."enum_xp_experiments_analysis_method";
  DROP TYPE "public"."enum_xp_experiments_analysis_cuped";
  DROP TYPE "public"."enum__xp_experiments_v_version_targeting_arms";
  DROP TYPE "public"."enum__xp_experiments_v_version_targeting_kind";
  DROP TYPE "public"."enum__xp_experiments_v_version_targeting_op";
  DROP TYPE "public"."enum__xp_experiments_v_version_targeting_goal_completed";
  DROP TYPE "public"."enum__xp_experiments_v_version_arms_key";
  DROP TYPE "public"."enum__xp_experiments_v_version_arms_kind";
  DROP TYPE "public"."enum__xp_experiments_v_version_arms_slot";
  DROP TYPE "public"."enum__xp_experiments_v_version_status";
  DROP TYPE "public"."enum__xp_experiments_v_version_kind";
  DROP TYPE "public"."enum__xp_experiments_v_version_exposure_policy";
  DROP TYPE "public"."enum__xp_experiments_v_version_unit_type";
  DROP TYPE "public"."enum__xp_experiments_v_version_analysis_method";
  DROP TYPE "public"."enum__xp_experiments_v_version_analysis_cuped";
  DROP TYPE "public"."enum_xp_metrics_direction";
  DROP TYPE "public"."enum_xp_metrics_capping_type";
  DROP TYPE "public"."enum_xp_phases_phase_kind";
  DROP TYPE "public"."enum_xp_layers_unit_type";
  DROP TYPE "public"."enum_xp_events_type";
  DROP TYPE "public"."enum_xp_events_unit_type";
  DROP TYPE "public"."enum_xp_cohorts_state";`)
}
