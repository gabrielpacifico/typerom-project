import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Produto {
    @PrimaryGeneratedColumn('uuid')
    id_produto!: string;

    @Column({ nullable: false })
    nome!: string;
}