import "reflect-metadata";
import { DataSource } from "typeorm";
import { ClashFlowEntity } from "../modules/cash-flow/entities/clash-flow.entity";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "172.24.100.83",
    port: 5432,
    username: "postgres",
    password: "admin",
    database: "cash_flow",
    entities: [ClashFlowEntity],
    synchronize: true,
    logging: true,
});