import { CashFlowFamilyEntity } from "../entities/cash-flow-family.entity.js";
import { UsuarioEntity } from "../../usuario/entities/usuario.entity.js";
import { DataSource } from "typeorm";
import { CashFlowFamilyDto } from "../dtos/crear-cash-flow-family.dto.js";
import { ConflictError, NotFoundError } from "../../../common/utils/validationError.util.js";

export class CashFlowFamilyService {
    constructor(private readonly dataSource: DataSource) {}

    // Crear grupo familiar para el flujo de caja
    async crearCashFlowFamlily(cashFlowFamilyDto: CashFlowFamilyDto) {
        return await this.dataSource.transaction(async (transactionalEntityManager) => {
            const usuarioRepository = transactionalEntityManager.getRepository(UsuarioEntity);
            const usuario = await usuarioRepository.findOne({
                where: { id: cashFlowFamilyDto.getUsuarioid() },
                relations: { cashFlowFamily: true },
                lock: { mode: "pessimistic_write", tables: ["usuario"] },
            });

            if (!usuario) {
                throw new NotFoundError("No se encontró el usuario");
            }

            if (usuario.cashFlowFamily) {
                throw new ConflictError("El usuario ya pertenece a un grupo familiar");
            }

            const nuevaFamilia = new CashFlowFamilyEntity();
            nuevaFamilia.nombreFamily = cashFlowFamilyDto.getNombreFamilia();

            const familiaGuardada = await transactionalEntityManager.save(nuevaFamilia);
            usuario.cashFlowFamily = familiaGuardada;
            await usuarioRepository.save(usuario);

            return familiaGuardada
        })
    }
 
}
