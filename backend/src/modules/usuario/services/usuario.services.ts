import { Repository } from "typeorm";
import { UsuarioEntity } from "../enitities/usuario.entity.js";
import { hashPassword, verifyPassword } from "../../../common/utils/password.util.js";
import { CreateUsuarioDto } from "../dtos/create-usuario.dto.js";
import { ConflictError, NotFoundError } from "../../../common/utils/validationError.util.js";

export class UsuarioServices {
    
    constructor(
        private readonly usuarioRepository: Repository<UsuarioEntity> 
    ) {}

    async register(dto: CreateUsuarioDto) {

        const existsEmail = await this.usuarioRepository.existsBy({
            email: dto.getEmail()
        });

        if (existsEmail) {
            throw new ConflictError("Este correo electrónico ya existe");
        }
      
        const newUsuario = new UsuarioEntity();
        newUsuario.nombre = dto.getNombre();
        newUsuario.apellido = dto.getApellido();
        newUsuario.email = dto.getEmail();
        newUsuario.contraseña = await hashPassword(dto.getPassword());
        
        return await this.usuarioRepository.save(newUsuario);

    }

    async login(data: any): Promise<boolean> {
        console.log(new Error())
        const { email, contrasena } = data;
        const exitUsuario = await this.usuarioRepository.findOneBy({
            email: email
        });

       if (!exitUsuario) {
            throw new NotFoundError("Email o Contraseña incorrectas");
       } 
       
       const verificandoPassword = await verifyPassword(exitUsuario.contraseña, contrasena);
       
       if (!verificandoPassword) {
            throw new NotFoundError("Email o Contraseña incorrectas");
       }

       
       return verificandoPassword
    }
}