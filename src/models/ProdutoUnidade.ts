import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("produto_unidade")
export default class ProdutoUnidade {
    @PrimaryGeneratedColumn("uuid")
    id_produto_unidade!: string;

    @Column({ nullable: false })
    id_produto!: string;

    @Column({ nullable: false })
    tipo_unidade!: string; // Unidade, cento, milheiro, Caixa...

    @Column({ type: "decimal", nullable: false })
    preco!: string;
}