import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "form_responses" ADD COLUMN "chosen" jsonb;
  ALTER TABLE "form_responses" ADD COLUMN "takes" jsonb;
  ALTER TABLE "form_places" ADD COLUMN "home" varchar;
  ALTER TABLE "form_places" ADD COLUMN "totals" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "form_responses" DROP COLUMN "chosen";
  ALTER TABLE "form_responses" DROP COLUMN "takes";
  ALTER TABLE "form_places" DROP COLUMN "home";
  ALTER TABLE "form_places" DROP COLUMN "totals";`)
}
