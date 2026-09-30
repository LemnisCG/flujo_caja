import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("usuario")
export class UsuarioEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column("varchar", {length: 255})
    nombre: string;

    @Column("varchar", {length: 255})
    apellido: string;

    @Column("varchar", {length: 255})
    email: string;

    @Column("varchar", {length: 255})
    contraseña: string;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt: string;

    @UpdateDateColumn({ type: "timestamptz" })
    updateAt: string;
}