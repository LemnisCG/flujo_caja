import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { CashFlowEntity } from "../modules/cash-flow/entities/clash-flow.entity.js";
import { UsuarioEntity } from "../modules/usuario/entities/usuario.entity.js";
import { CashFlowFamilyEntity } from "../modules/cash-flow-family/entities/cash-flow-family.entity.js";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? "postgres",
    password: process.env.DB_PASS ?? "postgres",
    database: process.env.DB_NAME ?? "flujo_caja",
    entities: [CashFlowEntity, UsuarioEntity, CashFlowFamilyEntity],
    migrations: ["src/database/migrations/**/*.ts"],
    migrationsTableName: "migrations",
    synchronize: false,
    migrationsRun: false,
    logging: true,
});