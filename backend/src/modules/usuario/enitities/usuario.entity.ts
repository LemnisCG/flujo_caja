import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CashFlowService } from "../../cash-flow/services/cash-flow.service.js";
import { CashFlowEntity } from "../../cash-flow/entities/clash-flow.entity.js";

@Entity("usuario")
export class UsuarioEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column("varchar", {length: 255})
    nombre: string;

    @Column("varchar", {length: 255})
    apellido: string;

    @Column("varchar", {length: 255, unique: true})
    email: string;

    @Column("varchar", {length: 255})
    contraseña: string;

    @OneToMany(() => CashFlowEntity, (cashFlow) => cashFlow.usuario)
    cashFlow: CashFlowEntity[];

    @CreateDateColumn({ type: "timestamptz" })
    createdAt: string;

    @UpdateDateColumn({ type: "timestamptz" })
    updateAt: string;
}