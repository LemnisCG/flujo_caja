import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { ClashFlowEntity } from "../modules/cash-flow/entities/clash-flow.entity.js";
import { UsuarioEntity } from "../modules/usuario/enitities/usuario.entity.js";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? "postgres",
    password: process.env.DB_PASS ?? "postgres",
    database: process.env.DB_NAME ?? "flujo_caja",
    entities: [ClashFlowEntity, UsuarioEntity],
    migrations: ["src/database/migrations/**/*.ts"],
    migrationsTableName: "migrations",
    synchronize: false,
    migrationsRun: false,
    logging: true,
});