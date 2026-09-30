import type { IncomingMessage, ServerResponse } from "node:http";
import { UsuarioServices } from "../services/usuario.services.js";

export class UsuarioController {

    constructor(
        private readonly usuarioServices: UsuarioServices
    ) {}


    async handleRequest(req: IncomingMessage, res: ServerResponse) {
        if (req.method === "POST" && req.url?.startsWith("/api/v1/auth/register")) {
            console.log("Se esta ejecutando")
            return await this.register(req, res);
11        }
    }

    async register(req: IncomingMessage, res: ServerResponse) {
        let data = "";
         req.setEncoding("utf-8");
         req.on("data", chunk => {
            data += chunk;
         })

         req.on("end", async () => {
            const usuario = await this.usuarioServices.register(JSON.parse(data));
            console.log(usuario, "Usuario creado exitosamente")
            res.writeHead(200, { "Content-Type": "application/json" })
            res.end(JSON.stringify({ message: "Usuario creado exitosamente", usuario }))
         })
    }
}