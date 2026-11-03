import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialCashFlow1790215034457 implements MigrationInterface {
    name = 'InitialCashFlow1790215034457'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."cash_flow_tipo_enum" AS ENUM('Ingreso', 'Gasto')`);
        await queryRunner.query(`CREATE TABLE "cash_flow" ("id" SERIAL NOT NULL, "fecha" date NOT NULL, "tipo" "public"."cash_flow_tipo_enum" NOT NULL, "monto" integer NOT NULL, "description" character varying(200) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updateAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_e28117f3ef2dc17143db0cb7ce1" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "cash_flow"`);
        await queryRunner.query(`DROP TYPE "public"."cash_flow_tipo_enum"`);
    }

}
