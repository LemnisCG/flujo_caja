import { PrimaryGeneratedColumn, Column, Entity, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { UsuarioEntity } from "../../usuario/enitities/usuario.entity.js";

export enum ClashFlowType {
    INGRESO = "Ingreso",
    GASTO = "Gasto"
}

@Entity("cash_flow")
export class CashFlowEntity {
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
    
    @ManyToOne(() => UsuarioEntity, (usuario) => usuario.cashFlow, {
        nullable: false,
    })
    @JoinColumn({name: "usuarioId"})
    usuario: UsuarioEntity;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updateAt: Date;
}