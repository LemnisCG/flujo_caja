import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CashFlowEntity } from "../../cash-flow/entities/clash-flow.entity.js";
import { CashFlowFamilyEntity } from "../../cash-flow-family/entities/cash-flow-family.entity.js";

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
    password: string;

    @OneToMany(() => CashFlowEntity, (cashFlow) => cashFlow.usuario)
    cashFlow: CashFlowEntity[];

    @ManyToOne(() => CashFlowFamilyEntity, (family) => family.usuario, {
        nullable: true,
    })
    @JoinColumn({name: "cashFlowFamilyId"})
    cashFlowFamily: CashFlowFamilyEntity | null;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt: Date;
}