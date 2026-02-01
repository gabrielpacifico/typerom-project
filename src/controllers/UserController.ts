import { Request, Response } from "express";
import { UserService } from '../services/UserService';

export class UserController {
    constructor(private userService: UserService) {}

    async findUsersByName(req: Request, res: Response) {

        const { name } = req.body;

        const user = await this.userService.findUsersByName(name);

        return res.status(200).json(user);
    }

    async findUserByEmail(req: Request, res: Response) {
        const { email } = req.body;

        const userEmail = await this.userService.findUserByEmail(email);

        return res.status(200).json(userEmail);
    }

    async createUser(req: Request, res: Response) {
        const { name, email, password } = req.body;

        const createdUser = await this.userService.createUser(name, email, password);
        
        return res.status(201).json(createdUser);
    }
}