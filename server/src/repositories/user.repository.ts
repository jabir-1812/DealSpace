import User from '../models/user.model.js';
import type IUserRepository from './interfaces/user.repository.interface.js';

class UserRepository implements IUserRepository {
    async createUser(name: string, email: string, password: string) {
        const user = await User.create({
            name,
            email,
            password,
        });

        return user;
    }

    async findUserByEmail(email: string) {
        const user = await User.findOne({ email });

        return user;
    }

    async findUserById(id: string) {
        const user = await User.findById(id);

        return user;
    }
}

export default UserRepository;
