import { Repository } from "typeorm";
import { ClashFlowEntity, ClashFlowType } from "../entities/clash-flow.entity";

interface ICashFlowDto {
    tipo: ClashFlowType;
    monto: number;
    description: string;
}

export class CashFlowService {

    constructor(
        private readonly cashFlowEntity: Repository<ClashFlowEntity>
    ) {}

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
}