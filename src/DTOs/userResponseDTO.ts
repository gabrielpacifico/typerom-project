import User from "../models/User";

export class UserResponseDTO {
    name: string;
    email: string;

    constructor(user: User) {
        this.name = user.name;
        this.email = user.email;
    }
}