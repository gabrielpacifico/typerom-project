import { DataSource, ILike } from "typeorm";
import { UserRepository } from "../repository/user.repository";
import User from "../models/User";
import bcrypt from "bcrypt";
import { UserResponseDTO } from "../DTOs/userResponseDTO";

export class UserService {
    private userRepository: UserRepository;

    constructor(private dataSource: DataSource) {
        this.userRepository = new UserRepository(dataSource);
    }

    async findUsersByName(name: string): Promise<User[] | null> {
        try {
            const users = await this.dataSource.getRepository(User)
                        .find({ where: { name: ILike(name) } });
            
            return users;

        } catch (error) {
            throw error;
        }
    }

    async findUserByEmail(email: string): Promise<UserResponseDTO | null> {
        
        if(!email) {
            throw new Error("Email não informado.");
        }

        try {
            const user = await this.dataSource.getRepository(User)
                        .findOne({ where: { email } });
            
            if(!user) {
                throw new Error("Usuário com email informado não encontrado.");
            }

            return new UserResponseDTO(user);
        } catch (error) {
            throw error;
        }
    }

    async createUser(name: string, email: string, password: string) {
             
        if(!name || !email || !password) {
            throw new Error("Campos nome, email ou senha não estão preenchidos.");
        }
        
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const userRepository = queryRunner.manager.getRepository(User);

            const ifEmailExists = await userRepository.findOne({ where: { email } });

            if(ifEmailExists) {
                throw new Error("Email já cadastrado.");
            }

            const pwdHash = await bcrypt.hash(password, 9);

            const user = userRepository.create({
                name,
                email,
                password: pwdHash
                });

            const savedUser = await userRepository.save(user);

            await queryRunner.commitTransaction();

            return savedUser;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }
} 