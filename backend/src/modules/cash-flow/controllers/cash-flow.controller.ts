import type { IncomingMessage, ServerResponse } from "node:http";
import { CashFlowService } from "../services/cash-flow.service.js";

// Se encargara de manejar las solicitudes HTTP(GET,POST,PUT,PATCH,DELETE)

export class CashFlowController {

    constructor(private readonly cashFlowService: CashFlowService) { }

    async hiddenRequest(req: IncomingMessage, res: ServerResponse) {
        try {
            if (req.method === "GET" && req.url?.startsWith("/api/v1/cashflow")) {
                return await this.findAllCashFlow(req, res)
            }
            if (req.method === "POST" && req.url?.startsWith("/api/v1/cashflow")) {
                return await this.createCashFlow(req, res)
            }
        } catch (error) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ message: "Error al obtener flujo de caja oculto" }));
        }
    }

    // POST
    async createCashFlow(req: IncomingMessage, res: ServerResponse) {
        let data = ""
        req.setEncoding("utf-8")
        req.on("data", (chunk) => {
            data += chunk
        })

        req.on("end", async () => {
            try {
                const cashFlow = data ? await this.cashFlowService.createCashFlow(JSON.parse(data)) : {}
                console.log(cashFlow, "Obteniendo cash flow")
                res.writeHead(200, { "Content-Type": "application/json" })
                res.end(JSON.stringify({ message: "Hola Mundo", cashFlow }))
            } catch (err) {
                console.error(err)
                res.statusCode = 500
                res.setHeader("Content-Type", "application/json")
                res.end(JSON.stringify({ message: "Error al crear flujo de caja" }))
            }
        })
    }

    async findAllCashFlow(req: IncomingMessage, res: ServerResponse,) {

        try {
            if (req.url) {
                const url = new URL(req.url, `http://${req.headers.host}`);
                const rawCursorId = url.searchParams.get("cursorId");
                const rawCursorDate = url.searchParams.get("cursorDate");
                const limitParam = url.searchParams.get("limit");

                const cursorId = rawCursorId && rawCursorId !== "" ? Number(rawCursorId) : undefined;
                const cursorDate = rawCursorDate && rawCursorDate !== "" ? new Date(rawCursorDate) : undefined;
                const limit = limitParam ? Number(limitParam) : 10;

                const data = await this.cashFlowService.findAllCashFlow(cursorId, cursorDate, limit);

                res.writeHead(200, { "content-type": "application/json" });
                res.end(JSON.stringify({ message: "Obteniendo datos", data }));
            }
        } catch (err) {
            console.error(err)
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ message: "Error al obtener flujo de caja" }));
        }
    }
}