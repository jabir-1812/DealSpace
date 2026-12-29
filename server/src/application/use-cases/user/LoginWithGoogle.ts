import { StatusCode } from '../../../constants/statusCodes.js';
import type { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { AppError } from '../../errors/AppError.js';
import type { IGoogleAuthService } from '../../interfaces/services/IGoogleAuthService.js';
import type { ITokenService } from '../../interfaces/services/ITokenService.js';
import type { LoginUserResponse } from './LoginUser.js';

export class LoginWithGoogle {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly googleAuthService: IGoogleAuthService,
        private readonly tokenService: ITokenService,
    ) {}

    async execute(googleIdToken: string): Promise<LoginUserResponse> {
        const googleUser = await this.googleAuthService.verifyIdToken(googleIdToken);

        const existingGoogleUser = await this.userRepository.findByGoogleId(
            googleUser.googleId,
        );

        let userData = existingGoogleUser;

        if (!userData) {
            const existingEmailUser = await this.userRepository.findByEmail(
                googleUser.email,
            );

            if (existingEmailUser) {
                throw new AppError(
                    'An account already exists with this email',
                    StatusCode.CONFLICT,
                );
            }

            userData = await this.userRepository.create({
                name: googleUser.name,
                email: googleUser.email,
                googleId: googleUser.googleId,
                isEmailVerified: true,
            });
        }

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
