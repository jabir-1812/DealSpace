import type { IUser } from '../../models/user.model.js';

interface IUserRepository {
    createUser(name: string, email: string, password: string): Promise<IUser>;

    findUserByEmail(email: string): Promise<IUser | null>;

    findUserById(id: string): Promise<IUser | null>;
}

export default IUserRepository;
