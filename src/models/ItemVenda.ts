import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_venda")
export default class ItemVenda {
    @PrimaryGeneratedColumn("uuid")
    id_item_venda!: string;

    @Column({ nullable: false })
    id_venda!: string;

    @Column({ nullable: false })
    id_produto!: string;
    
    @Column({ nullable: false })
    id_produto_unidade!: string;

    @Column({ nullable: false })
    quantidade!: number;

    @Column({ type: "decimal", nullable: false })
    preco_unitario!: string;

    @Column({ type: "decimal", nullable: false })
    subtotal!: string;
}