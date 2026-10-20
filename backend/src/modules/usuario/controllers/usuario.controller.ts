import type { IncomingMessage, ServerResponse } from "node:http";
import { UsuarioServices } from "../services/usuario.services.js";
import { CreateUsuarioDto } from "../dtos/create-usuario.dto.js";
import { HttpError, ValidationError } from "../../../common/utils/validationError.util.js";

export class UsuarioController {

    constructor(
        private readonly usuarioServices: UsuarioServices
    ) {}


    async handleRequest(req: IncomingMessage, res: ServerResponse) {
        if (req.method === "POST" && req.url?.startsWith("/api/v1/auth/register")) {
            return await this.register(req, res);
        }
        else if (req.method === "POST" && req.url?.startsWith("/api/v1/auth/login")) {
            return await this.login(req,res)
        }
    }

    async register(req: IncomingMessage, res: ServerResponse) {
        let data: string = "";
         req.setEncoding("utf-8");
         req.on("data", chunk => {
            data += chunk;
         })

         req.on("end", async () => {
            try {
                const body: unknown = JSON.parse(data);
                if (typeof body !== "object" || body === null || Array.isArray(body)) {
                    throw new ValidationError("El cuerpo de la solicitud debe ser un objeto JSON");
                }

                const userData = body as Record<string, unknown>;
                const createUsuarioDto = new CreateUsuarioDto(
                    userData.nombre,
                    userData.apellido,
                    userData.email,
                    userData.password
                );
    
                await this.usuarioServices.register(createUsuarioDto);
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Usuario creado exitosamente" }));
            } catch (error) {
                if (error instanceof HttpError) {
                    this.sendError(res, error.statusCode, error.message);
                    return;
                }

                if (error instanceof SyntaxError) {
                    this.sendError(res, 400, "El cuerpo de la solicitud debe ser JSON válido");
                    return;
                }

                console.error("Error al registrar usuario:", typeof error );
                this.sendError(res, 500, "Error interno al registrar usuario");
            }
         })
    }

    private sendError(res: ServerResponse, statusCode: number, message: string) {
        res.writeHead(statusCode, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message }));
    }

    async login(req: IncomingMessage, res: ServerResponse) {
        let data: string = "";
         req.setEncoding("utf-8");
         req.on("data", chunk => {
            data += chunk;
         })

         req.on("end", async () => {
            
            try {
                const body: unknown = JSON.parse(data);
                console.log(body, "Body antes de usar el Tipo Generico Record");

                if (typeof body !== "object" || body === null || Array.isArray(body)) {
                    throw new ValidationError("El cuerpo de la solicitud debe ser un objeto JSON");
                }
    
                const userData = body as Record<string, unknown>;
                console.log(userData, "Despues de definir a body como Record");
                await this.usuarioServices.login(userData);
                
                res.writeHead(200, { "Content-Type": "application/json" })
                res.end(JSON.stringify({ message: "Usuario encontrado exitosamente"}))
            } catch(error) {
                if (error instanceof HttpError) {
                    this.sendError(res, error.statusCode, error.message);
                    return;
                }

                if (error instanceof SyntaxError) {
                    this.sendError(res, 400, "El cuerpo de la solicitud debe ser JSON válido");
                    return;
                }

                this.sendError(res, 500, "Error interno al registrar usuario");
            }
         })
    }
}