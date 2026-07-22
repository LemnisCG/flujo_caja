import { PrimaryGeneratedColumn, Column, Entity, CreateDateColumn, UpdateDateColumn } from "typeorm";

export enum ClashFlowType {
    INGRESO = "Ingreso",
    GASTO = "Gasto"
}

@Entity("cash_flow")
export class ClashFlowEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("date")
    fecha: Date;

    @Column({type: "enum", enum: ClashFlowType})
    tipo: ClashFlowType;

    @Column("int")
    monto: number;

    @Column("varchar", { length: 200 })
    description: string; 

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updateAt: Date;
}