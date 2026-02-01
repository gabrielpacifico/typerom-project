import { Router, Request, Response } from "express";
import { UserController } from "../controllers/UserController";
import { AppDataSource } from "../database/AppDataSource";
import { UserService } from "../services/UserService";

const router = Router();

const userService = new UserService(AppDataSource);

const userController = new UserController(userService);

router.get('/usersByName', (req: Request, res: Response) => userController.findUsersByName(req, res));
router.get('/userByEmail', (req: Request, res: Response) => userController.findUserByEmail(req, res));
router.post('/user', (req: Request, res: Response) => userController.createUser(req, res));

export default router