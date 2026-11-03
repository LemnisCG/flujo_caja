import { MigrationInterface, QueryRunner } from "typeorm";

export class MakeUsuarioEmailUnique1791219630935 implements MigrationInterface {
    name = 'MakeUsuarioEmailUnique1791219630935'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuario" ADD CONSTRAINT "UQ_2863682842e688ca198eb25c124" UNIQUE ("email")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuario" DROP CONSTRAINT "UQ_2863682842e688ca198eb25c124"`);
    }

}
