import type IUserRepository from '../repositories/interfaces/user.repository.interface.js';

class UserService {
    constructor(private userRepository: IUserRepository) {}

    async registerUser(name: string, email: string, password: string) {
        const existingUser = await this.userRepository.findUserByEmail(email);

        if (existingUser) {
            throw new Error('User already exists');
        }

        const user = await this.userRepository.createUser(
            name,
            email,
            password,
        );

        const { password: _, ...userWithoutPassword } = user.toObject();

        return userWithoutPassword;
    }
}

export default UserService;
