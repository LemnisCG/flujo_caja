import "reflect-metadata";
import http, { type IncomingMessage, type ServerResponse } from "node:http";
import { CashFlowController } from "./modules/cash-flow/controllers/cash-flow.controller.js";
import { AppDataSource } from "./database/data-source.js";
import { CashFlowService } from "./modules/cash-flow/services/cash-flow.service.js";
import { CashFlowEntity } from "./modules/cash-flow/entities/clash-flow.entity.js";
import { UsuarioController } from "./modules/usuario/controllers/usuario.controller.js";
import { UsuarioServices } from "./modules/usuario/services/usuario.services.js";
import { UsuarioEntity } from "./modules/usuario/entities/usuario.entity.js";
import { CashFlowFamilyService } from "./modules/cash-flow-family/services/cash-flow-family.service.js";
import { CashFlowFamilyController } from "./modules/cash-flow-family/controllers/cash-flow-family.controller.js";

async function bootstrap() {
    try {
        await AppDataSource.initialize();
        console.log("Conectado correctamente a la base de datos");
    } catch (err) {
        console.error("Error al conectar la base de datos:", err);
        process.exit(1);
    }
    const cashFlowEntity = AppDataSource.getRepository(CashFlowEntity)
    const cashFlowService = new CashFlowService(cashFlowEntity)
    const cashFlowController = new CashFlowController(cashFlowService)
    const usuarioRepository = AppDataSource.getRepository(UsuarioEntity)
    const usuarioServices = new UsuarioServices(usuarioRepository);
    const usuarioController = new UsuarioController(usuarioServices);
    const cashFlowFamilyService = new CashFlowFamilyService(AppDataSource);
    const cashFlowFamilyController = new CashFlowFamilyController(cashFlowFamilyService);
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
        cashFlowController.hiddenRequest(req,res);
        usuarioController.handleRequest(req,res);
        cashFlowFamilyController.handleRequest(req,res);
        
    })

    server.listen(4000, () => {
        console.log("Zona horaria de Node:", process.env.TZ);
        console.log("Hora actual generada:", new Date().toString());
        console.log("Conectado a http://localhost:4000/api/cash-flow")
    })

}

bootstrap()

    