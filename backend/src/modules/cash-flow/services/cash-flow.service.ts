import { Repository } from "typeorm";
import { CashFlowEntity, ClashFlowType } from "../entities/clash-flow.entity.js";
import { UsuarioEntity } from "../../usuario/enitities/usuario.entity.js";

interface ICashFlowDto {
    tipo: ClashFlowType;
    monto: number;
    description: string;
    usuarioId: UsuarioEntity;
}

export class CashFlowService {

    constructor(
        private readonly cashFlowEntity: Repository<CashFlowEntity>
    ) { }

    // Calcular Saldo Total
    async calculateTotalBalance() {
        const incomeCalculate = await this.cashFlowEntity
            .createQueryBuilder("cash_flow")
            .select("SUM(cash_flow.monto)", "sumIngreso")
            .where("cash_flow.tipo = :tipo", { tipo: "Ingreso" })
            .getRawOne();

        const spentCalculate = await this.cashFlowEntity
            .createQueryBuilder("cash_flow")
            .select("SUM(cash_flow.monto)", "sumGasto")
            .where("cash_flow.tipo = :tipo", { tipo: "Gasto" })
            .getRawOne();

        // Convertimos a Number y nos aseguramos de que si es null o undefined, sea 0
        const totalIngresos = Number(incomeCalculate?.sumIngreso || 0);
        const totalGastos = Number(spentCalculate?.sumGasto || 0);

        return totalIngresos - totalGastos;
    }


    async createCashFlow(cashFlowDto: ICashFlowDto) {
        try {
            const cashFlow = new CashFlowEntity();
            cashFlow.fecha = new Date()
            cashFlow.tipo = cashFlowDto.tipo
            cashFlow.monto = cashFlowDto.monto
            cashFlow.description = cashFlowDto.description
            cashFlow.usuario = cashFlowDto.usuarioId

            const response = await this.cashFlowEntity.save(cashFlow)

            return response
        } catch (err) {
            console.log(err)
        }
    }

    async findAllCashFlow(
        cursorId?: number,
        cursorDate?: Date,
        limit: number = 10
    ) {
        const query = this.cashFlowEntity
            .createQueryBuilder("cash_flow")


        if (cursorId && cursorDate) {
            query.where(
                '(cash_flow.id, cash_flow."createdAt") < (:cursorId, :cursorDate)',
                { cursorId, cursorDate }
            );
        }

        // Traemos un registro extra (limit + 1) para saber si hay una página siguiente
        const items = await query
            .orderBy("cash_flow.id", "DESC")
            .addOrderBy('cash_flow."createdAt"', "DESC")
            .take(limit + 1)
            .getMany();

        const hasNextPage = items.length > limit;
        const data = hasNextPage ? items.slice(0, limit) : items; // Quitamos el extra

        // Extraemos el último elemento para armar el cursor del frontend
        const lastItem = data[data.length - 1];

        // Calculamos el saldo total
        const saldoTotal = await this.calculateTotalBalance();

        return {
            data: data,
            saldoTotal,
            meta: {
                hasNextPage,
                nextCursor: hasNextPage ? {
                    cursorId: lastItem.id,
                    cursorDate: lastItem.createdAt
                } : null
            }
        };
    }


}