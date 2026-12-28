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
  CREATE TYPE "public"."enum_posts_slug_history_reason" AS ENUM('move', 'rename', 'regenerate', 'restore', 'manual', 'edit-url');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_slug_history_reason" AS ENUM('move', 'rename', 'regenerate', 'restore', 'manual', 'edit-url');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('user', 'admin');
  CREATE TYPE "public"."enum_pages_slug_history_reason" AS ENUM('move', 'rename', 'regenerate', 'restore', 'manual', 'edit-url');
  CREATE TYPE "public"."enum_pages_page_layout" AS ENUM('default', 'full-width', 'landing');
  CREATE TYPE "public"."enum_pages_editor_version" AS ENUM('legacy', 'puck');
  CREATE TYPE "public"."enum_pages_conversion_tracking_conversion_type" AS ENUM('lead', 'registration', 'purchase', 'donation', 'newsletter', 'contact', 'custom');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_slug_history_reason" AS ENUM('move', 'rename', 'regenerate', 'restore', 'manual', 'edit-url');
  CREATE TYPE "public"."enum__pages_v_version_page_layout" AS ENUM('default', 'full-width', 'landing');
  CREATE TYPE "public"."enum__pages_v_version_editor_version" AS ENUM('legacy', 'puck');
  CREATE TYPE "public"."enum__pages_v_version_conversion_tracking_conversion_type" AS ENUM('lead', 'registration', 'purchase', 'donation', 'newsletter', 'contact', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_xp_phases_phase_kind" AS ENUM('test', 'rollout');
  CREATE TYPE "public"."enum_xp_layers_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum_xp_events_type" AS ENUM('exposure', 'conversion', 'arm-mismatch');
  CREATE TYPE "public"."enum_xp_events_unit_type" AS ENUM('visitor', 'user');
  CREATE TYPE "public"."enum_xp_cohorts_state" AS ENUM('ready');
  CREATE TYPE "public"."enum_forms_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__forms_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_form_responses_status" AS ENUM('new', 'open', 'done');
  CREATE TYPE "public"."enum_form_responses_booking" AS ENUM('confirmed', 'waiting', 'canceled');
  CREATE TYPE "public"."enum_form_deliveries_status" AS ENUM('waiting', 'sending', 'sent', 'failed');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('posts', 'media', 'pages');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_link_type" AS ENUM('reference', 'custom');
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
  
  CREATE TABLE "posts_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "posts_slug_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"changed_at" timestamp(3) with time zone,
  	"reason" "enum_posts_slug_history_reason"
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_image_id" integer,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"page_segment" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_posts_v_version_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "_posts_v_version_slug_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"changed_at" timestamp(3) with time zone,
  	"reason" "enum__posts_v_version_slug_history_reason",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_image_id" integer,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_page_segment" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_folder_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" jsonb,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_square_url" varchar,
  	"sizes_square_width" numeric,
  	"sizes_square_height" numeric,
  	"sizes_square_mime_type" varchar,
  	"sizes_square_filesize" numeric,
  	"sizes_square_filename" varchar,
  	"sizes_small_url" varchar,
  	"sizes_small_width" numeric,
  	"sizes_small_height" numeric,
  	"sizes_small_mime_type" varchar,
  	"sizes_small_filesize" numeric,
  	"sizes_small_filename" varchar,
  	"sizes_medium_url" varchar,
  	"sizes_medium_width" numeric,
  	"sizes_medium_height" numeric,
  	"sizes_medium_mime_type" varchar,
  	"sizes_medium_filesize" numeric,
  	"sizes_medium_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_xlarge_url" varchar,
  	"sizes_xlarge_width" numeric,
  	"sizes_xlarge_height" numeric,
  	"sizes_xlarge_mime_type" varchar,
  	"sizes_xlarge_filesize" numeric,
  	"sizes_xlarge_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"email_verified" boolean DEFAULT false,
  	"name" varchar,
  	"image" varchar,
  	"role" "enum_users_role" DEFAULT 'user',
  	"two_factor_enabled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "puck_templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"category" varchar,
  	"content" jsonb NOT NULL,
  	"thumbnail" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"token" varchar NOT NULL,
  	"ip_address" varchar,
  	"user_agent" varchar,
  	"user_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "accounts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"account_id" varchar NOT NULL,
  	"provider_id" varchar NOT NULL,
  	"user_id" integer NOT NULL,
  	"access_token" varchar,
  	"refresh_token" varchar,
  	"id_token" varchar,
  	"access_token_expires_at" timestamp(3) with time zone,
  	"refresh_token_expires_at" timestamp(3) with time zone,
  	"scope" varchar,
  	"password" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "verifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"identifier" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "two_factors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"secret" varchar NOT NULL,
  	"backup_codes" varchar NOT NULL,
  	"user_id" integer NOT NULL,
  	"verified" boolean DEFAULT true,
  	"failed_verification_count" numeric DEFAULT 0,
  	"locked_until" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "apikeys" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"config_id" varchar DEFAULT 'default' NOT NULL,
  	"name" varchar,
  	"start" varchar,
  	"reference_id" varchar NOT NULL,
  	"prefix" varchar,
  	"key" varchar NOT NULL,
  	"refill_interval" numeric,
  	"refill_amount" numeric,
  	"last_refill_at" timestamp(3) with time zone,
  	"enabled" boolean DEFAULT true,
  	"rate_limit_enabled" boolean DEFAULT true,
  	"rate_limit_time_window" numeric DEFAULT 86400000,
  	"rate_limit_max" numeric DEFAULT 10,
  	"request_count" numeric DEFAULT 0,
  	"remaining" numeric,
  	"last_request" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone,
  	"permissions" varchar,
  	"metadata" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "passkeys" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"public_key" varchar NOT NULL,
  	"user_id" integer NOT NULL,
  	"credential_i_d" varchar NOT NULL,
  	"counter" numeric NOT NULL,
  	"device_type" varchar NOT NULL,
  	"backed_up" boolean DEFAULT false NOT NULL,
  	"transports" varchar,
  	"aaguid" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_slug_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"changed_at" timestamp(3) with time zone,
  	"reason" "enum_pages_slug_history_reason"
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"page_segment" varchar,
  	"page_layout" "enum_pages_page_layout" DEFAULT 'default',
  	"editor_version" "enum_pages_editor_version",
  	"is_homepage" boolean DEFAULT false,
  	"puck_data" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"meta_nofollow" boolean DEFAULT false,
  	"meta_exclude_from_sitemap" boolean DEFAULT false,
  	"conversion_tracking_is_conversion_page" boolean DEFAULT false,
  	"conversion_tracking_conversion_type" "enum_pages_conversion_tracking_conversion_type",
  	"conversion_tracking_conversion_value" numeric DEFAULT 0,
  	"sort_order" numeric DEFAULT 0,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v_version_slug_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"changed_at" timestamp(3) with time zone,
  	"reason" "enum__pages_v_version_slug_history_reason",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_page_segment" varchar,
  	"version_page_layout" "enum__pages_v_version_page_layout" DEFAULT 'default',
  	"version_editor_version" "enum__pages_v_version_editor_version",
  	"version_is_homepage" boolean DEFAULT false,
  	"version_puck_data" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_meta_nofollow" boolean DEFAULT false,
  	"version_meta_exclude_from_sitemap" boolean DEFAULT false,
  	"version_conversion_tracking_is_conversion_page" boolean DEFAULT false,
  	"version_conversion_tracking_conversion_type" "enum__pages_v_version_conversion_tracking_conversion_type",
  	"version_conversion_tracking_conversion_value" numeric DEFAULT 0,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_folder_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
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
  	"chosen" jsonb,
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
  	"takes" jsonb,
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
  	"home" varchar,
  	"revision" numeric NOT NULL,
  	"ledger" jsonb NOT NULL,
  	"totals" jsonb,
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
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"priority" numeric,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"path_segment" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"xp_experiments_id" integer,
  	"xp_metrics_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"puck_templates_id" integer,
  	"sessions_id" integer,
  	"accounts_id" integer,
  	"verifications_id" integer,
  	"two_factors_id" integer,
  	"apikeys_id" integer,
  	"passkeys_id" integer,
  	"pages_id" integer,
  	"xp_phases_id" integer,
  	"xp_layers_id" integer,
  	"xp_events_id" integer,
  	"xp_identities_id" integer,
  	"xp_results_snapshots_id" integer,
  	"xp_cohort_members_id" integer,
  	"xp_cohorts_id" integer,
  	"forms_id" integer,
  	"form_versions_id" integer,
  	"form_responses_id" varchar,
  	"form_deliveries_id" varchar,
  	"redirects_id" integer,
  	"search_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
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
  ALTER TABLE "posts_populated_authors" ADD CONSTRAINT "posts_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_slug_history" ADD CONSTRAINT "posts_slug_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_populated_authors" ADD CONSTRAINT "_posts_v_version_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_slug_history" ADD CONSTRAINT "_posts_v_version_slug_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_folder_id_payload_folders_id_fk" FOREIGN KEY ("version_folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "two_factors" ADD CONSTRAINT "two_factors_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "passkeys" ADD CONSTRAINT "passkeys_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_slug_history" ADD CONSTRAINT "pages_slug_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_slug_history" ADD CONSTRAINT "_pages_v_version_slug_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_folder_id_payload_folders_id_fk" FOREIGN KEY ("version_folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_phases" ADD CONSTRAINT "xp_phases_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_events" ADD CONSTRAINT "xp_events_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "xp_results_snapshots" ADD CONSTRAINT "xp_results_snapshots_experiment_id_xp_experiments_id_fk" FOREIGN KEY ("experiment_id") REFERENCES "public"."xp_experiments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_forms_v" ADD CONSTRAINT "_forms_v_parent_id_forms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_versions" ADD CONSTRAINT "form_versions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_version_id_form_versions_id_fk" FOREIGN KEY ("version_id") REFERENCES "public"."form_versions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_responses" ADD CONSTRAINT "form_responses_assignee_id_users_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_deliveries" ADD CONSTRAINT "form_deliveries_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_deliveries" ADD CONSTRAINT "form_deliveries_response_id_form_responses_id_fk" FOREIGN KEY ("response_id") REFERENCES "public"."form_responses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search" ADD CONSTRAINT "search_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_experiments_fk" FOREIGN KEY ("xp_experiments_id") REFERENCES "public"."xp_experiments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_metrics_fk" FOREIGN KEY ("xp_metrics_id") REFERENCES "public"."xp_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_puck_templates_fk" FOREIGN KEY ("puck_templates_id") REFERENCES "public"."puck_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sessions_fk" FOREIGN KEY ("sessions_id") REFERENCES "public"."sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_accounts_fk" FOREIGN KEY ("accounts_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_verifications_fk" FOREIGN KEY ("verifications_id") REFERENCES "public"."verifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_two_factors_fk" FOREIGN KEY ("two_factors_id") REFERENCES "public"."two_factors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_apikeys_fk" FOREIGN KEY ("apikeys_id") REFERENCES "public"."apikeys"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_passkeys_fk" FOREIGN KEY ("passkeys_id") REFERENCES "public"."passkeys"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_phases_fk" FOREIGN KEY ("xp_phases_id") REFERENCES "public"."xp_phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_layers_fk" FOREIGN KEY ("xp_layers_id") REFERENCES "public"."xp_layers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_events_fk" FOREIGN KEY ("xp_events_id") REFERENCES "public"."xp_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_identities_fk" FOREIGN KEY ("xp_identities_id") REFERENCES "public"."xp_identities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_results_snapshots_fk" FOREIGN KEY ("xp_results_snapshots_id") REFERENCES "public"."xp_results_snapshots"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_cohort_members_fk" FOREIGN KEY ("xp_cohort_members_id") REFERENCES "public"."xp_cohort_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_xp_cohorts_fk" FOREIGN KEY ("xp_cohorts_id") REFERENCES "public"."xp_cohorts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_versions_fk" FOREIGN KEY ("form_versions_id") REFERENCES "public"."form_versions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_responses_fk" FOREIGN KEY ("form_responses_id") REFERENCES "public"."form_responses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_deliveries_fk" FOREIGN KEY ("form_deliveries_id") REFERENCES "public"."form_deliveries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_fk" FOREIGN KEY ("search_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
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
  CREATE INDEX "posts_populated_authors_order_idx" ON "posts_populated_authors" USING btree ("_order");
  CREATE INDEX "posts_populated_authors_parent_id_idx" ON "posts_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "posts_slug_history_order_idx" ON "posts_slug_history" USING btree ("_order");
  CREATE INDEX "posts_slug_history_parent_id_idx" ON "posts_slug_history" USING btree ("_parent_id");
  CREATE INDEX "posts_hero_image_idx" ON "posts" USING btree ("hero_image_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_folder_idx" ON "posts" USING btree ("folder_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_users_id_idx" ON "posts_rels" USING btree ("users_id");
  CREATE INDEX "_posts_v_version_populated_authors_order_idx" ON "_posts_v_version_populated_authors" USING btree ("_order");
  CREATE INDEX "_posts_v_version_populated_authors_parent_id_idx" ON "_posts_v_version_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_slug_history_order_idx" ON "_posts_v_version_slug_history" USING btree ("_order");
  CREATE INDEX "_posts_v_version_slug_history_parent_id_idx" ON "_posts_v_version_slug_history" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_hero_image_idx" ON "_posts_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_folder_idx" ON "_posts_v" USING btree ("version_folder_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_users_id_idx" ON "_posts_v_rels" USING btree ("users_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_xlarge_sizes_xlarge_filename_idx" ON "media" USING btree ("sizes_xlarge_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE INDEX "puck_templates_updated_at_idx" ON "puck_templates" USING btree ("updated_at");
  CREATE INDEX "puck_templates_created_at_idx" ON "puck_templates" USING btree ("created_at");
  CREATE UNIQUE INDEX "sessions_token_idx" ON "sessions" USING btree ("token");
  CREATE INDEX "sessions_user_idx" ON "sessions" USING btree ("user_id");
  CREATE INDEX "sessions_updated_at_idx" ON "sessions" USING btree ("updated_at");
  CREATE INDEX "sessions_created_at_idx" ON "sessions" USING btree ("created_at");
  CREATE INDEX "accounts_user_idx" ON "accounts" USING btree ("user_id");
  CREATE INDEX "accounts_updated_at_idx" ON "accounts" USING btree ("updated_at");
  CREATE INDEX "accounts_created_at_idx" ON "accounts" USING btree ("created_at");
  CREATE INDEX "verifications_updated_at_idx" ON "verifications" USING btree ("updated_at");
  CREATE INDEX "verifications_created_at_idx" ON "verifications" USING btree ("created_at");
  CREATE INDEX "two_factors_user_idx" ON "two_factors" USING btree ("user_id");
  CREATE INDEX "two_factors_updated_at_idx" ON "two_factors" USING btree ("updated_at");
  CREATE INDEX "two_factors_created_at_idx" ON "two_factors" USING btree ("created_at");
  CREATE INDEX "apikeys_updated_at_idx" ON "apikeys" USING btree ("updated_at");
  CREATE INDEX "apikeys_created_at_idx" ON "apikeys" USING btree ("created_at");
  CREATE INDEX "passkeys_user_idx" ON "passkeys" USING btree ("user_id");
  CREATE INDEX "passkeys_updated_at_idx" ON "passkeys" USING btree ("updated_at");
  CREATE INDEX "passkeys_created_at_idx" ON "passkeys" USING btree ("created_at");
  CREATE INDEX "pages_slug_history_order_idx" ON "pages_slug_history" USING btree ("_order");
  CREATE INDEX "pages_slug_history_parent_id_idx" ON "pages_slug_history" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_folder_idx" ON "pages" USING btree ("folder_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_version_slug_history_order_idx" ON "_pages_v_version_slug_history" USING btree ("_order");
  CREATE INDEX "_pages_v_version_slug_history_parent_id_idx" ON "_pages_v_version_slug_history" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_folder_idx" ON "_pages_v" USING btree ("version_folder_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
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
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  CREATE INDEX "search_meta_meta_image_idx" ON "search" USING btree ("meta_image_id");
  CREATE INDEX "search_updated_at_idx" ON "search" USING btree ("updated_at");
  CREATE INDEX "search_created_at_idx" ON "search" USING btree ("created_at");
  CREATE INDEX "search_rels_order_idx" ON "search_rels" USING btree ("order");
  CREATE INDEX "search_rels_parent_idx" ON "search_rels" USING btree ("parent_id");
  CREATE INDEX "search_rels_path_idx" ON "search_rels" USING btree ("path");
  CREATE INDEX "search_rels_posts_id_idx" ON "search_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_xp_experiments_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_experiments_id");
  CREATE INDEX "payload_locked_documents_rels_xp_metrics_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_metrics_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_puck_templates_id_idx" ON "payload_locked_documents_rels" USING btree ("puck_templates_id");
  CREATE INDEX "payload_locked_documents_rels_sessions_id_idx" ON "payload_locked_documents_rels" USING btree ("sessions_id");
  CREATE INDEX "payload_locked_documents_rels_accounts_id_idx" ON "payload_locked_documents_rels" USING btree ("accounts_id");
  CREATE INDEX "payload_locked_documents_rels_verifications_id_idx" ON "payload_locked_documents_rels" USING btree ("verifications_id");
  CREATE INDEX "payload_locked_documents_rels_two_factors_id_idx" ON "payload_locked_documents_rels" USING btree ("two_factors_id");
  CREATE INDEX "payload_locked_documents_rels_apikeys_id_idx" ON "payload_locked_documents_rels" USING btree ("apikeys_id");
  CREATE INDEX "payload_locked_documents_rels_passkeys_id_idx" ON "payload_locked_documents_rels" USING btree ("passkeys_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_xp_phases_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_phases_id");
  CREATE INDEX "payload_locked_documents_rels_xp_layers_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_layers_id");
  CREATE INDEX "payload_locked_documents_rels_xp_events_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_events_id");
  CREATE INDEX "payload_locked_documents_rels_xp_identities_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_identities_id");
  CREATE INDEX "payload_locked_documents_rels_xp_results_snapshots_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_results_snapshots_id");
  CREATE INDEX "payload_locked_documents_rels_xp_cohort_members_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_cohort_members_id");
  CREATE INDEX "payload_locked_documents_rels_xp_cohorts_id_idx" ON "payload_locked_documents_rels" USING btree ("xp_cohorts_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_versions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_versions_id");
  CREATE INDEX "payload_locked_documents_rels_form_responses_id_idx" ON "payload_locked_documents_rels" USING btree ("form_responses_id");
  CREATE INDEX "payload_locked_documents_rels_form_deliveries_id_idx" ON "payload_locked_documents_rels" USING btree ("form_deliveries_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_search_id_idx" ON "payload_locked_documents_rels" USING btree ("search_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_posts_id_idx" ON "footer_rels" USING btree ("posts_id");`)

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
  DROP TABLE "posts_populated_authors" CASCADE;
  DROP TABLE "posts_slug_history" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_version_populated_authors" CASCADE;
  DROP TABLE "_posts_v_version_slug_history" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "puck_templates" CASCADE;
  DROP TABLE "sessions" CASCADE;
  DROP TABLE "accounts" CASCADE;
  DROP TABLE "verifications" CASCADE;
  DROP TABLE "two_factors" CASCADE;
  DROP TABLE "apikeys" CASCADE;
  DROP TABLE "passkeys" CASCADE;
  DROP TABLE "pages_slug_history" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_pages_v_version_slug_history" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "xp_phases" CASCADE;
  DROP TABLE "xp_layers" CASCADE;
  DROP TABLE "xp_events" CASCADE;
  DROP TABLE "xp_identities" CASCADE;
  DROP TABLE "xp_results_snapshots" CASCADE;
  DROP TABLE "xp_cohort_members" CASCADE;
  DROP TABLE "xp_cohorts" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "_forms_v" CASCADE;
  DROP TABLE "form_versions" CASCADE;
  DROP TABLE "form_responses" CASCADE;
  DROP TABLE "form_deliveries" CASCADE;
  DROP TABLE "form_locks" CASCADE;
  DROP TABLE "form_places" CASCADE;
  DROP TABLE "form_counts" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "search" CASCADE;
  DROP TABLE "search_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "xp_state" CASCADE;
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
  DROP TYPE "public"."enum_posts_slug_history_reason";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_slug_history_reason";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_pages_slug_history_reason";
  DROP TYPE "public"."enum_pages_page_layout";
  DROP TYPE "public"."enum_pages_editor_version";
  DROP TYPE "public"."enum_pages_conversion_tracking_conversion_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_slug_history_reason";
  DROP TYPE "public"."enum__pages_v_version_page_layout";
  DROP TYPE "public"."enum__pages_v_version_editor_version";
  DROP TYPE "public"."enum__pages_v_version_conversion_tracking_conversion_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_xp_phases_phase_kind";
  DROP TYPE "public"."enum_xp_layers_unit_type";
  DROP TYPE "public"."enum_xp_events_type";
  DROP TYPE "public"."enum_xp_events_unit_type";
  DROP TYPE "public"."enum_xp_cohorts_state";
  DROP TYPE "public"."enum_forms_status";
  DROP TYPE "public"."enum__forms_v_version_status";
  DROP TYPE "public"."enum_form_responses_status";
  DROP TYPE "public"."enum_form_responses_booking";
  DROP TYPE "public"."enum_form_deliveries_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_footer_nav_items_link_type";`)
}
