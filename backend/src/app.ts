import "reflect-metadata";
import http, { type IncomingMessage, type ServerResponse } from "node:http";
import { CashFlowController } from "./modules/cash-flow/controllers/cash-flow.controller.js";
import { AppDataSource } from "./database/data-source.js";
import { CashFlowService } from "./modules/cash-flow/services/cash-flow.service.js";
import { ClashFlowEntity } from "./modules/cash-flow/entities/clash-flow.entity.js";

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

    const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
        const origin = req.headers.origin;
        const allowedOrigin = origin && origin.startsWith("http://localhost") ? origin : "http://localhost:3000";

        res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Vary", "Origin");

        if (req.method === "OPTIONS") {
            res.writeHead(204);
            res.end();
            return;
        }

        console.log("Enviando solicitud tipo: ", req.method)
        cashFlowController.hiddenRequest(req,res)
    })

    server.listen(4000, () => {
        console.log("Conectado a http://localhost:4000/api/cash-flow")
    })

}

bootstrap()

    