import { Repository } from "typeorm";
import { ClashFlowEntity, ClashFlowType } from "../entities/clash-flow.entity";
import { AppDataSource } from "../../../database/data-source";

interface ICashFlowDto {
    tipo: ClashFlowType;
    monto: number;
    description: string;
}

export class CashFlowService {

    constructor(
        private readonly cashFlowEntity: Repository<ClashFlowEntity>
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
            const cashFlow = new ClashFlowEntity();
            cashFlow.fecha = new Date()
            cashFlow.tipo = cashFlowDto.tipo
            cashFlow.monto = cashFlowDto.monto
            cashFlow.description = cashFlowDto.description

            const response = await this.cashFlowEntity.save(cashFlow)
            
            return response
        } catch (err) {
            console.log(err)
        }
    }

    async findAllCashFlow() {
        const findAll = await this.cashFlowEntity
            .createQueryBuilder("cash_flow")
            .orderBy("cash_flow.createdAt", "DESC")
            .getMany()
        const resultMonto = await this.calculateTotalBalance()
        return {
            monto: resultMonto,
            findAll
        }
    }


}