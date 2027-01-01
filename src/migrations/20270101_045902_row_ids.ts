import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { migrateSQLRowIDs } from '@payloadcms/db-postgres/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE \"__payload_rows_1\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"kind\" \"enum_xp_experiments_targeting_kind\" DEFAULT 'attribute' NOT NULL,\n\t\"attribute\" varchar,\n\t\"op\" \"enum_xp_experiments_targeting_op\",\n\t\"value\" jsonb,\n\t\"source_experiment_id\" integer,\n\t\"source_phase\" numeric,\n\t\"goal_metric_id\" integer,\n\t\"goal_completed\" \"enum_xp_experiments_targeting_goal_completed\",\n\t\"include\" boolean DEFAULT true,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_3\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"key\" \"enum_xp_experiments_arms_key\" NOT NULL,\n\t\"label\" varchar NOT NULL,\n\t\"weight\" numeric NOT NULL,\n\t\"kind\" \"enum_xp_experiments_arms_kind\" NOT NULL,\n\t\"slot\" \"enum_xp_experiments_arms_slot\",\n\t\"params\" jsonb,\n\t\"page_target\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_5\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"days\" jsonb NOT NULL,\n\t\"from\" varchar NOT NULL,\n\t\"to\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_7\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_9\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"slug\" varchar,\n\t\"changed_at\" timestamp(3) with time zone,\n\t\"reason\" \"enum_posts_slug_history_reason\",\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_11\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"slug\" varchar,\n\t\"changed_at\" timestamp(3) with time zone,\n\t\"reason\" \"enum_pages_slug_history_reason\",\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_13\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"executed_at\" timestamp(3) with time zone NOT NULL,\n\t\"completed_at\" timestamp(3) with time zone NOT NULL,\n\t\"task_slug\" \"enum_payload_jobs_log_task_slug\" NOT NULL,\n\t\"task_i_d\" varchar NOT NULL,\n\t\"input\" jsonb,\n\t\"output\" jsonb,\n\t\"state\" \"enum_payload_jobs_log_state\" NOT NULL,\n\t\"error\" jsonb,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_15\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_xp_experiments_targeting_arms\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"xp_experiments_targeting_goal_metric_id_xp_metrics_id_fk\" FOREIGN KEY (\"goal_metric_id\") REFERENCES \"public\".\"xp_metrics\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"xp_experiments_targeting_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"xp_experiments\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"xp_experiments_targeting_source_experiment_id_xp_ex_65b22de8_fk\" FOREIGN KEY (\"source_experiment_id\") REFERENCES \"public\".\"xp_experiments\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"xp_experiments_arms_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"xp_experiments\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_5\" ADD CONSTRAINT \"xp_experiments_schedule_windows_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"xp_experiments\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_7\" ADD CONSTRAINT \"posts_populated_authors_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"posts\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_9\" ADD CONSTRAINT \"posts_slug_history_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"posts\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_11\" ADD CONSTRAINT \"pages_slug_history_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_13\" ADD CONSTRAINT \"payload_jobs_log_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"payload_jobs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_15\" ADD CONSTRAINT \"xp_experiments_targeting_arms_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_1\"(\"id\") ON DELETE cascade ON UPDATE no action;"
    ],
    "dialect": "postgresql",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX \"xp_experiments_targeting_arms_order_idx\" ON \"xp_experiments_targeting_arms\" USING btree (\"order\");",
      "CREATE INDEX \"xp_experiments_targeting_arms_parent_idx\" ON \"xp_experiments_targeting_arms\" USING btree (\"parent_id\");",
      "CREATE INDEX \"xp_experiments_targeting_order_idx\" ON \"xp_experiments_targeting\" USING btree (\"_order\");",
      "CREATE INDEX \"xp_experiments_targeting_parent_id_idx\" ON \"xp_experiments_targeting\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"xp_experiments_targeting_source_experiment_idx\" ON \"xp_experiments_targeting\" USING btree (\"source_experiment_id\");",
      "CREATE INDEX \"xp_experiments_targeting_goal_metric_idx\" ON \"xp_experiments_targeting\" USING btree (\"goal_metric_id\");",
      "CREATE UNIQUE INDEX \"xp_experiments_targeting_parent_uuid_idx\" ON \"xp_experiments_targeting\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"xp_experiments_arms_order_idx\" ON \"xp_experiments_arms\" USING btree (\"_order\");",
      "CREATE INDEX \"xp_experiments_arms_parent_id_idx\" ON \"xp_experiments_arms\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"xp_experiments_arms_parent_uuid_idx\" ON \"xp_experiments_arms\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"xp_experiments_schedule_windows_order_idx\" ON \"xp_experiments_schedule_windows\" USING btree (\"_order\");",
      "CREATE INDEX \"xp_experiments_schedule_windows_parent_id_idx\" ON \"xp_experiments_schedule_windows\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"xp_experiments_schedule_windows_parent_uuid_idx\" ON \"xp_experiments_schedule_windows\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"posts_populated_authors_order_idx\" ON \"posts_populated_authors\" USING btree (\"_order\");",
      "CREATE INDEX \"posts_populated_authors_parent_id_idx\" ON \"posts_populated_authors\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"posts_populated_authors_parent_uuid_idx\" ON \"posts_populated_authors\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"posts_slug_history_order_idx\" ON \"posts_slug_history\" USING btree (\"_order\");",
      "CREATE INDEX \"posts_slug_history_parent_id_idx\" ON \"posts_slug_history\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"posts_slug_history_parent_uuid_idx\" ON \"posts_slug_history\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_slug_history_order_idx\" ON \"pages_slug_history\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_slug_history_parent_id_idx\" ON \"pages_slug_history\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_slug_history_parent_uuid_idx\" ON \"pages_slug_history\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"payload_jobs_log_order_idx\" ON \"payload_jobs_log\" USING btree (\"_order\");",
      "CREATE INDEX \"payload_jobs_log_parent_id_idx\" ON \"payload_jobs_log\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"payload_jobs_log_parent_uuid_idx\" ON \"payload_jobs_log\" USING btree (\"_parent_id\",\"_uuid\");"
    ],
    "tables": [
      {
        "name": "xp_experiments_targeting",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "kind",
          "attribute",
          "op",
          "value",
          "source_experiment_id",
          "source_phase",
          "goal_metric_id",
          "goal_completed",
          "include",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.xp_experiments_targeting",
        "knownIndexes": [
          "xp_experiments_targeting_order_idx",
          "xp_experiments_targeting_parent_id_idx",
          "xp_experiments_targeting_source_experiment_idx",
          "xp_experiments_targeting_goal_metric_idx"
        ],
        "mapping": "__payload_row_map_0",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "xp_experiments_arms",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "key",
          "label",
          "weight",
          "kind",
          "slot",
          "params",
          "page_target",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.xp_experiments_arms",
        "knownIndexes": [
          "xp_experiments_arms_order_idx",
          "xp_experiments_arms_parent_id_idx"
        ],
        "mapping": "__payload_row_map_2",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "xp_experiments_schedule_windows",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "days",
          "from",
          "to",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.xp_experiments_schedule_windows",
        "knownIndexes": [
          "xp_experiments_schedule_windows_order_idx",
          "xp_experiments_schedule_windows_parent_id_idx"
        ],
        "mapping": "__payload_row_map_4",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_5"
      },
      {
        "name": "posts_populated_authors",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.posts_populated_authors",
        "knownIndexes": [
          "posts_populated_authors_order_idx",
          "posts_populated_authors_parent_id_idx"
        ],
        "mapping": "__payload_row_map_6",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_7"
      },
      {
        "name": "posts_slug_history",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "slug",
          "changed_at",
          "reason",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.posts_slug_history",
        "knownIndexes": [
          "posts_slug_history_order_idx",
          "posts_slug_history_parent_id_idx"
        ],
        "mapping": "__payload_row_map_8",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_9"
      },
      {
        "name": "pages_slug_history",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "slug",
          "changed_at",
          "reason",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_slug_history",
        "knownIndexes": [
          "pages_slug_history_order_idx",
          "pages_slug_history_parent_id_idx"
        ],
        "mapping": "__payload_row_map_10",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_11"
      },
      {
        "name": "payload_jobs_log",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "executed_at",
          "completed_at",
          "task_slug",
          "task_i_d",
          "input",
          "output",
          "state",
          "error",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.payload_jobs_log",
        "knownIndexes": [
          "payload_jobs_log_order_idx",
          "payload_jobs_log_parent_id_idx"
        ],
        "mapping": "__payload_row_map_12",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_13"
      },
      {
        "name": "xp_experiments_targeting_arms",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.xp_experiments_targeting"
          }
        ],
        "key": "public.xp_experiments_targeting_arms",
        "knownIndexes": [
          "xp_experiments_targeting_arms_order_idx",
          "xp_experiments_targeting_arms_parent_idx"
        ],
        "mapping": "__payload_row_map_14",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_15"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
