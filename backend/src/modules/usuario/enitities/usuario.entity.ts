import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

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

    @CreateDateColumn({ type: "timestamptz" })
    createdAt: string;

    @UpdateDateColumn({ type: "timestamptz" })
    updateAt: string;
}