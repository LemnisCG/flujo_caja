import { PrimaryGeneratedColumn, Column, Entity, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { UsuarioEntity } from "../../usuario/entities/usuario.entity.js";

export enum CashFlowType {
    INGRESO = "Ingreso",
    GASTO = "Gasto"
}

@Entity("cash_flow")
export class CashFlowEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("date")
    fecha: Date;

    @Column({type: "enum", enum: CashFlowType})
    tipo: CashFlowType;

    @Column("int")
    monto: number;

    @Column("varchar", { length: 200 })
    description: string; 
    
    @ManyToOne(() => UsuarioEntity, (usuario) => usuario.cashFlow, {
        nullable: false,
    })
    @JoinColumn({name: "usuarioId"})
    usuario: UsuarioEntity;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}