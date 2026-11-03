import { ValidationError } from "../../../common/utils/validationError.util.js";

export class CreateUsuarioDto {
    private nombre: string;
    private apellido: string;
    private email: string;
    private password: string;

    constructor(nombre: unknown, apellido: unknown, email: unknown, password: unknown)
    {
        if (typeof nombre !== "string" || !nombre.trim()) {
            throw new ValidationError("El nombre es obligatorio y debe ser texto");
        }

        if (typeof apellido !== "string" || !apellido.trim()) {
            throw new ValidationError("El apellido es obligatorio y debe ser texto");
        }

        if (typeof email !== "string" || !email.trim()) {
            throw new ValidationError("El email es obligatorio y debe ser texto");
        }

        if (email.trim().length > 254) {
            throw new ValidationError("El correo electrónico es demasiado largo");
        }

        if (!this.validarEmail(email)) {
            throw new ValidationError("El email es inválido");
        }

        if (typeof password !== "string" || !password.trim()) {
            throw new ValidationError("La contraseña es obligatoria y debe ser texto");
        }

        if (password.length < 8) {
            throw new ValidationError("La contraseña debe tener al menos 8 caracteres");
        }

        this.nombre = nombre;
        this.apellido= apellido;
        this.email = email
        this.password = password;
    }

    private validarEmail(email: string): boolean {
        const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regexEmail.test(email);
    }

    getNombre() { return this.nombre };

    getApellido() { return this.apellido };

    getEmail() { return this.email };

    getPassword() { return this.password };




}