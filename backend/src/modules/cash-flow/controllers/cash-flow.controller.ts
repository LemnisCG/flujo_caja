import type { IncomingMessage, ServerResponse } from "http";
import { CashFlowService } from "../services/cash-flow.service";

// Se encargara de manejar las solicitudes HTTP(GET,POST,PUT,PATCH,DELETE)


export class CashFlowController {

    constructor(private readonly cashFlowService: CashFlowService) {}

    hiddenRequest(res: IncomingMessage, req: ServerResponse) {
        try {
            if (res.method === "GET" && res.url?.startsWith("/api/cash-flow")) {
                console.log("Llegando datos")
                this.findAllCashFlow(res,req)
            }
            if (res.method === "POST" && res.url?.startsWith("/api/cash-flow")) {
                this.createClashFlow(res,req)
            }  
        } catch (error) {
            req.statusCode = 500;
            req.setHeader("Content-Type", "application/json");
            req.end(JSON.stringify({ message: "Error al obtener flujo de caja oculto" }));
        }
    }

    // POST
    async createClashFlow(res: IncomingMessage, req: ServerResponse) {
        let data = ""
        res.setEncoding("utf-8")
        res.on("data", (chunk) => {
            data += chunk
        })

         res.on("end", async () => {
            try {
                const cashFlow = data ? await this.cashFlowService.createCashFlow(JSON.parse(data)) : {}
                console.log(cashFlow, "Obteniendo cash flow")
                req.writeHead(200, {"Content-Type": "application/json"})
                req.end(JSON.stringify({message: "Hola Mundo", cashFlow  }))
            } catch (err) {
                console.error(err)
            }
        })
    }

    async findAllCashFlow(res: IncomingMessage, req: ServerResponse) {
        const data = await this.cashFlowService.findAllCashFlow();
        req.writeHead(200, {"content-type": "application/json"});
        req.end(JSON.stringify({message: "Obteniendo datos", data}));
    }
}