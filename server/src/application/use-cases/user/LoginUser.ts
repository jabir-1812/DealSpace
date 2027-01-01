import type { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import type { IPasswordHasher } from '../../interfaces/services/IPasswordHasher.js';
import type { ITokenService } from '../../interfaces/services/ITokenService.js';
import { AppError } from '../../errors/AppError.js';
import { StatusCode } from '../../../constants/statusCodes.js';
import type { User } from '../../../domain/entities/User.js';

export interface LoginUserRequest {
    email: string;
    password: string;
}

export interface LoginUserResponse {
    userData: User,
    accessToken: string;
    refreshToken: string;
}

export class LoginUser {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher,
        private readonly tokenService: ITokenService,
    ) {}

    async execute(data: LoginUserRequest): Promise<LoginUserResponse> {
        const userData = await this.userRepository.findByEmail(data.email);

        if (!userData) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }
        console.log('userdata login: ', userData);

        if (!userData.password) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }

        const passwordMatches = await this.passwordHasher.compare(
            data.password,
            userData.password,
        );

        if (!passwordMatches) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }

        //clearing the password when sending, for safety
        userData.password = '';

        const accessToken = this.tokenService.generateAccessToken(userData.id);

        const refreshToken = this.tokenService.generateRefreshToken(
            userData.id,
        );

        return {
            userData,
            accessToken,
            refreshToken,
        };
    }
}
