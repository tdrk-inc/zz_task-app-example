/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class CreateTables1798383937676 {
    name = 'CreateTables1798383937676'

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "accounts" ("id" SERIAL NOT NULL, "login_id" character varying(50) NOT NULL, "password" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_16557a0832f03925db23a34336a" UNIQUE ("login_id"), CONSTRAINT "PK_5a7a02c20412299d198e097a8fe" PRIMARY KEY ("id")); COMMENT ON COLUMN "accounts"."id" IS 'ID'; COMMENT ON COLUMN "accounts"."login_id" IS 'ログインID'; COMMENT ON COLUMN "accounts"."password" IS 'ハッシュ化したパスワード'; COMMENT ON COLUMN "accounts"."created_at" IS '作成日時'; COMMENT ON COLUMN "accounts"."updated_at" IS '更新日時'`);
        await queryRunner.query(`CREATE TYPE "public"."tasks_status_enum" AS ENUM('TODO', 'DOING', 'DONE')`);
        await queryRunner.query(`CREATE TABLE "tasks" ("id" SERIAL NOT NULL, "title" character varying(100) NOT NULL, "description" text, "status" "public"."tasks_status_enum" NOT NULL DEFAULT 'TODO', "due_date" date, "account_id" integer NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_8d12ff38fcc62aaba2cab748772" PRIMARY KEY ("id")); COMMENT ON COLUMN "tasks"."id" IS 'ID'; COMMENT ON COLUMN "tasks"."title" IS 'タイトル'; COMMENT ON COLUMN "tasks"."description" IS '詳細'; COMMENT ON COLUMN "tasks"."status" IS '状態'; COMMENT ON COLUMN "tasks"."due_date" IS '期限'; COMMENT ON COLUMN "tasks"."account_id" IS '持ち主のアカウントID'; COMMENT ON COLUMN "tasks"."created_at" IS '作成日時'; COMMENT ON COLUMN "tasks"."updated_at" IS '更新日時'`);
        await queryRunner.query(`ALTER TABLE "tasks" ADD CONSTRAINT "FK_717a91ca2ddf3dcfabaac10d4f2" FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "tasks" DROP CONSTRAINT "FK_717a91ca2ddf3dcfabaac10d4f2"`);
        await queryRunner.query(`DROP TABLE "tasks"`);
        await queryRunner.query(`DROP TYPE "public"."tasks_status_enum"`);
        await queryRunner.query(`DROP TABLE "accounts"`);
    }
}
