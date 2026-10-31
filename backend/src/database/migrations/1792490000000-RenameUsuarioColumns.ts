import type { MigrationInterface, QueryRunner } from "typeorm";

export class RenameUsuarioColumns1792490000000 implements MigrationInterface {
    name = "RenameUsuarioColumns1792490000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.renameColumn("usuario", "contraseña", "password");
        await queryRunner.renameColumn("usuario", "updateAt", "updatedAt");
        await queryRunner.renameColumn("cash_flow", "updateAt", "updatedAt");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.renameColumn("cash_flow", "updatedAt", "updateAt");
        await queryRunner.renameColumn("usuario", "updatedAt", "updateAt");
        await queryRunner.renameColumn("usuario", "password", "contraseña");
    }
}