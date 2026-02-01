import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Pagamento {
    @PrimaryGeneratedColumn("uuid")
    id_pagamento!: string;

    @Column({ nullable: false})
    id_venda!: string;

    @Column({ nullable: false })
    metodo_pagamento!: string;

    @Column({ type: "decimal", nullable: false })
    valor_total!: string;

    @Column({ type: "date", nullable: false })
    data_pagamento!: Date;
}