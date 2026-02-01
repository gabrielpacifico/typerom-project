import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Venda {
    @PrimaryGeneratedColumn("uuid")
    id_venda!: string;

    @Column({ nullable: false })
    id_vendedor!: string;

    @Column({ type: "date", nullable: false })
    data_venda!: Date;

    @Column({ type: "decimal", nullable: false })
    valor_total!: string;

    @Column({ nullable: false })
    status!: string;
}