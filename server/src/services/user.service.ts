import type {IUserRepository} from '../repositories/user.repository.interface.js';
import type { IPasswordService } from './password.service.interface.js';
import type ITokenService from './token.service.interface.js';

class UserService {
    constructor(
        private userRepository: IUserRepository,
        private passwordService: IPasswordService,
        private tokenService: ITokenService
    ) {}

    async registerUser(email: string, password: string, confirmPassword: string) {
        if(password !== confirmPassword){
            throw new Error ("Passwords do not match");
        }

        const existingUser = await this.userRepository.findUserByEmail(email);

        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await this.passwordService.hash(password)

        const user = await this.userRepository.createUser(
            email,
            hashedPassword
        );

        const accessToken = this.tokenService.generateAccessToken(
            user._id.toString()
        );

        const refreshToken = this.tokenService.generateRefreshToken(
            user._id.toString()
        );

        const { password: _, ...userWithoutPassword } = user.toObject();

        return {
            userWithoutPassword,
            accessToken,
            refreshToken
        }
    }
}

export default UserService;
