import { MigrationInterface, QueryRunner } from "typeorm";

export class PwdMigration1769458458587 implements MigrationInterface {
    name = 'PwdMigration1769458458587'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "password" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "password"`);
    }

}
