import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUsuarioToCashFlow1791223202998 implements MigrationInterface {
    name = 'AddUsuarioToCashFlow1791223202998'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cash_flow" ADD "usuarioId" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "cash_flow" ADD CONSTRAINT "FK_df24b8acd77c44af9d1387323b7" FOREIGN KEY ("usuarioId") REFERENCES "usuario"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cash_flow" DROP CONSTRAINT "FK_df24b8acd77c44af9d1387323b7"`);
        await queryRunner.query(`ALTER TABLE "cash_flow" DROP COLUMN "usuarioId"`);
    }

}
