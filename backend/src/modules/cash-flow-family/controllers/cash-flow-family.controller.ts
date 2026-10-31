import { IncomingMessage, ServerResponse } from "node:http";
import { HttpError, ValidationError } from "../../../common/utils/validationError.util.js";
import { CashFlowFamilyDto } from "../dtos/crear-cash-flow-family.dto.js";
import { CashFlowFamilyService } from "../services/cash-flow-family.service.js";

export class CashFlowFamilyController {

    constructor(private readonly cashFlowFamilyService: CashFlowFamilyService) 
    {}

    async handleRequest(req: IncomingMessage, res: ServerResponse) {
        if (req.method === "POST" && req.url?.startsWith("/api/v1/cashFlowFamily")) {
            return await this.crearCashFlowFamily(req, res);
        }
    }

    async crearCashFlowFamily(req: IncomingMessage, res: ServerResponse) {
        let data: string = "";
        req.setEncoding("utf-8");
        req.on("data", (chunk) => {
            data += chunk;
        });
        req.on("error", (error) => {
            console.error("Error al leer la solicitud del grupo familiar:", error);
            this.sendError(res, 400, "No se pudo leer el cuerpo de la solicitud");
        });
        req.on("end", async () => {
            try {
                const body: unknown = JSON.parse(data);
                if (typeof body !== "object" || body === null || Array.isArray(body)) {
                    throw new ValidationError("El cuerpo de la solicitud debe ser un objeto JSON");
                }

                const cashFlowFamilyData = body as Record<string, unknown>;
                const crearCashFlowFamilyDto = new CashFlowFamilyDto(cashFlowFamilyData.nombreFamily, cashFlowFamilyData.usuarioid);

                const cashFlowFamily = await this.cashFlowFamilyService.crearCashFlowFamlily(crearCashFlowFamilyDto);
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    message: "Grupo familiar creado exitosamente",
                    cashFlowFamily,
                }));
            } catch (error) {
                if (error instanceof HttpError) {
                    this.sendError(res, error.statusCode, error.message);
                    return;
                }

                if (error instanceof SyntaxError) {
                    this.sendError(res, 400, "El cuerpo de la solicitud debe ser JSON válido");
                    return;
                }

                console.error("Error al crear grupo familiar:", error);
                this.sendError(res, 500, "Error interno al crear el grupo familiar");
            }

        });
    }

    private sendError(res: ServerResponse, statusCode: number, message: string) {
        if (res.headersSent || res.destroyed) {
            return;
        }

        res.writeHead(statusCode, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message }));
    }
}