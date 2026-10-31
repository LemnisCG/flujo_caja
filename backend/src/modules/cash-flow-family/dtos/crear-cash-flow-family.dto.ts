import { ValidationError } from "../../../common/utils/validationError.util.js";

export class CashFlowFamilyDto{
    private nombreFamilia: string;
    private usuarioId: string;
    
    constructor(nombreFamilia: unknown, usuarioId: unknown) {

        if (typeof nombreFamilia !== "string" || !nombreFamilia.trim()){
            throw new ValidationError("El nombre es obligatorio y debe ser texto");
            
        }

        if (typeof usuarioId !== "string" || !usuarioId.trim()) {
            throw new ValidationError("El ID del usuario es obligatorio y debe ser texto");
        }
        this.nombreFamilia = nombreFamilia;
        this.usuarioId = usuarioId;
    }

    getNombreFamilia() {return this.nombreFamilia};
    getUsuarioid() {return this.usuarioId}
}