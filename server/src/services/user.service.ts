import { StatusCode } from '../constants/statusCodes.js';
import AppError from '../errors/AppError.js';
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
            throw new AppError ("Passwords do not match", StatusCode.BAD_REQUEST);
        }

        const existingUser = await this.userRepository.findUserByEmail(email);

        if (existingUser) {
            throw new AppError('User already exists', StatusCode.CONFLICT);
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


    async loginUser(email: string, password: string){
        const userData =await this.userRepository.findUserByEmail(email);

        console.log("userData:", userData)
        if(!userData){
            throw new AppError("User not found", StatusCode.NOT_FOUND);
        }

        const isPasswordMatch=await this.passwordService.compare(password, userData.password);

        if(!isPasswordMatch){
            throw new AppError("Password or email is wrong", StatusCode.UNAUTHORIZED);
        }

        const accessToken = this.tokenService.generateAccessToken(
            userData._id.toString()
        );

        const refreshToken = this.tokenService.generateRefreshToken(
            userData._id.toString()
        );

        const { password: _, ...userWithoutPassword } = userData.toObject();

        return {
            userData: userWithoutPassword,
            accessToken,
            refreshToken
        }

    }
}

export default UserService;
