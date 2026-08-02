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
    ) {}

    // Calcular Saldo Total
    async calculateTotalBalance() {

        let totalBalance = 0;
        const incomeCalculate = await AppDataSource
        .getRepository(ClashFlowEntity)
        .createQueryBuilder("cash_flow")
        .select("SUM(cash_flow.monto)", "sumIngreso")
        .where("cash_flow.tipo = :tipo", { tipo: "Ingreso"})
        .getRawMany()

        const spentCalculate = await AppDataSource
        .getRepository(ClashFlowEntity)
        .createQueryBuilder("cash_flow")
        .select("SUM(cash_flow.monto)", "sumGasto")
        .where("cash_flow.tipo = :tipo", { tipo: "Gasto" })
        .getRawMany();
        return totalBalance = incomeCalculate[0].sumIngreso - spentCalculate[0].sumGasto  
    }

    async createCashFlow(cashFlowDto: ICashFlowDto) {
        try {
            const cashFlow = new ClashFlowEntity();
            cashFlow.fecha = new Date()
            cashFlow.tipo = cashFlowDto.tipo
            cashFlow.monto = cashFlowDto.monto
            cashFlow.description = cashFlowDto.description

            await this.cashFlowEntity.save(cashFlow)
        } catch (err) {
            console.log(err)
        }

    } 
 
    async findAllCashFlow() {
        const findAll = await AppDataSource
        .getRepository(ClashFlowEntity)
        .createQueryBuilder("cash_flow")
        .orderBy("cash_flow.createdAt", "DESC")
        .getMany()
        const resultMonto = await this.calculateTotalBalance()
        return {
            monto: resultMonto ,
            findAll
        }
    }


}