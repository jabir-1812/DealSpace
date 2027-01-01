import { type IUserDocument } from "../models/UserModel.js";
import { type User } from "../../../../domain/entities/User.js";

export class UserMapper {
    static toDomain(document: IUserDocument): User {
        return {
            id: document._id.toString(),
            name: document.name,
            email: document.email,
            password: document.password,
            isAdmin: document.isAdmin,
            isEmailVerified: document.isEmailVerified,
            googleId: document.googleId,
        };
    }
}