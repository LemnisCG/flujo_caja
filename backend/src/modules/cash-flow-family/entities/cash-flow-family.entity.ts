import { UUID } from "node:crypto";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UsuarioEntity } from "../../usuario/entities/usuario.entity.js";

@Entity("cash_flow_family")
export class CashFlowFamilyEntity {
    
    @PrimaryGeneratedColumn("uuid")
    cashFlowFamilyId: UUID;
    
    @Column("varchar", {length: 255})
    nombreFamily: string

    @OneToMany(() => UsuarioEntity, (usuario) => usuario.cashFlowFamily)
    usuario: UsuarioEntity[];
}