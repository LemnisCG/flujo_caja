import "reflect-metadata";
import http from "http";
import { CashFlowController } from "./modules/cash-flow/controllers/cash-flow.controller";
import { AppDataSource } from "./database/data-source";
import { CashFlowService } from "./modules/cash-flow/services/cash-flow.service";
import { ClashFlowEntity } from "./modules/cash-flow/entities/clash-flow.entity";

async function bootstrap() {
    try {
        await AppDataSource.initialize();
        await AppDataSource.synchronize();
        console.log("conectado correctamente");
    } catch (err) {
        console.error("Error al conectar o sincronizar la base de datos:", err);
        process.exit(1);
    }
    const cashFlowEntity = AppDataSource.getRepository(ClashFlowEntity)
    const cashFlowService = new CashFlowService(cashFlowEntity)
    const cashFlowController = new CashFlowController(cashFlowService)

    const server = http.createServer((res,req) => {
        console.log("Enviando solicitud tipo: ", res.method)
        cashFlowController.hiddenRequest(res,req)
    })

    server.listen(3000, () => {
        console.log("Conectado a http://localhost:3000/api/cash-flow")
    })

}

bootstrap()

    