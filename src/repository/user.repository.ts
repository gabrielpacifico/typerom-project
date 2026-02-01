import { DataSource, Repository } from "typeorm";
import User  from '../models/User';

export class UserRepository extends Repository<User> {
    constructor(dataSource: DataSource) {
        super(User, dataSource.manager);
    }

}