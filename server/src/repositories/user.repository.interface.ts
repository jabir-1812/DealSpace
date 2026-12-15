import type { IUser } from '../models/user.model.js';

export interface IUserRepository {
    createUser(email: string, password: string): Promise<IUser>;

    findUserByEmail(email: string): Promise<IUser | null>;

    findUserById(id: string): Promise<IUser | null>;
}