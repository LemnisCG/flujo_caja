import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCashFlowFamily1792490000001 implements MigrationInterface {
    name = "CreateCashFlowFamily1792490000001";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cash_flow_family" (
            "cashFlowFamilyId" uuid NOT NULL DEFAULT uuid_generate_v4(),
            "nombreFamily" character varying(255) NOT NULL,
            CONSTRAINT "PK_cash_flow_family" PRIMARY KEY ("cashFlowFamilyId")
        )`);
        await queryRunner.query(`ALTER TABLE "usuario" ADD "cashFlowFamilyId" uuid`);
        await queryRunner.query(`ALTER TABLE "usuario" ADD CONSTRAINT "FK_usuario_cash_flow_family" FOREIGN KEY ("cashFlowFamilyId") REFERENCES "cash_flow_family"("cashFlowFamilyId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuario" DROP CONSTRAINT "FK_usuario_cash_flow_family"`);
        await queryRunner.query(`ALTER TABLE "usuario" DROP COLUMN "cashFlowFamilyId"`);
        await queryRunner.query(`DROP TABLE "cash_flow_family"`);
    }
}