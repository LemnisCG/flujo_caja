import { ValidationError } from "../../../common/utils/validationError.util.js";

export class LoginUsuarioDto {
    private email: string;
    private password: string;

    constructor(email: string, password: string) {

        if (!email.trim()) {
            throw new ValidationError("El email es inválido");
        }
        
        if (!password.trim()) {
            throw new ValidationError("No debe estar vacio este campo.")
        }

        this.email = email;
        this.password = password;
    }

    getEmail() {return this.email};
    setEmail(email: string) { this.email = email };
    getPassword() { return this.password };
    setPassword(password: string) { this.password = password };


}

