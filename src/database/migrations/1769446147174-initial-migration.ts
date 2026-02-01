import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1769446147174 implements MigrationInterface {
    name = 'InitialMigration1769446147174'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "venda" ("id_venda" uuid NOT NULL DEFAULT uuid_generate_v4(), "id_vendedor" character varying NOT NULL, "data_venda" date NOT NULL, "valor_total" numeric NOT NULL, "status" character varying NOT NULL, CONSTRAINT "PK_0b5cb96cfbe10a76e19661e2175" PRIMARY KEY ("id_venda"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "email" character varying NOT NULL, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "produto" ("id_produto" uuid NOT NULL DEFAULT uuid_generate_v4(), "nome" character varying NOT NULL, CONSTRAINT "PK_f2b1720180a26c8964d76b60276" PRIMARY KEY ("id_produto"))`);
        await queryRunner.query(`CREATE TABLE "produto_unidade" ("id_produto_unidade" uuid NOT NULL DEFAULT uuid_generate_v4(), "id_produto" character varying NOT NULL, "tipo_unidade" character varying NOT NULL, "preco" numeric NOT NULL, CONSTRAINT "PK_ccff27bfbddee34d2b8c7c0b2e7" PRIMARY KEY ("id_produto_unidade"))`);
        await queryRunner.query(`CREATE TABLE "pagamento" ("id_pagamento" uuid NOT NULL DEFAULT uuid_generate_v4(), "id_venda" character varying NOT NULL, "metodo_pagamento" character varying NOT NULL, "valor_total" numeric NOT NULL, "data_pagamento" date NOT NULL, CONSTRAINT "PK_d8afafba7a68e8032ec5d597990" PRIMARY KEY ("id_pagamento"))`);
        await queryRunner.query(`CREATE TABLE "item_venda" ("id_item_venda" uuid NOT NULL DEFAULT uuid_generate_v4(), "id_venda" character varying NOT NULL, "id_produto" character varying NOT NULL, "id_produto_unidade" character varying NOT NULL, "quantidade" integer NOT NULL, "preco_unitario" numeric NOT NULL, "subtotal" numeric NOT NULL, CONSTRAINT "PK_133a94e491d03b03246fdae0491" PRIMARY KEY ("id_item_venda"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "item_venda"`);
        await queryRunner.query(`DROP TABLE "pagamento"`);
        await queryRunner.query(`DROP TABLE "produto_unidade"`);
        await queryRunner.query(`DROP TABLE "produto"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "venda"`);
    }

}
