import { Repository } from "typeorm";
import { UsuarioEntity } from "../enitities/usuario.entity.js";
import { hashPassword } from "../../../common/utils/password.util.js";
import { error } from "node:console";

export class UsuarioServices {
    
    constructor(
        private readonly usuarioRepository: Repository<UsuarioEntity> 
    ) {}

    async register(data: any) {
        console.log("Obteniendo los datos, pasados por el body", data)
        try { 
            const newUsuario = new UsuarioEntity();
            newUsuario.nombre = data.nombre
            newUsuario.apellido = data.apellido
            newUsuario.email = data.email
            newUsuario.contraseña = await hashPassword(String(data.password))
            
            return await this.usuarioRepository.save(newUsuario);
        } catch (e) {
            console.error(e)
        }
    }
}