import { StatusCode } from "../../../constants/statusCodes.js";
import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import { AppError } from "../../errors/AppError.js";
import type { IPasswordHasher } from "../../interfaces/services/IPasswordHasher.js";
import type { ITokenService } from "../../interfaces/services/ITokenService.js";

export interface LoginAdminRequest {
    email: string;
    password: string;
}

export interface LoginAdminResponse {
    adminData: {
        id: string;
        email: string;
    };
    accessToken: string;
    refreshToken: string;
}

export class LoginAdmin {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher,
        private readonly tokenService: ITokenService,
    ) {}

    async execute(data: LoginAdminRequest): Promise<LoginAdminResponse> {
        const adminData = await this.userRepository.findByEmail(data.email);

        if (!adminData) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }

        console.log("adminData: ", adminData)
        if(!adminData.isAdmin){
            throw new AppError(
                "Admin not found",
                StatusCode.UNAUTHORIZED
            )
        }
        console.log('adminData login: ', adminData);

        if (!adminData.password) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }

        const passwordMatches = await this.passwordHasher.compare(
            data.password,
            adminData.password,
        );

        if (!passwordMatches) {
            throw new AppError(
                'Invalid email or password',
                StatusCode.UNAUTHORIZED,
            );
        }

        //clearing the password when sending, for safety
        adminData.password = '';

        const accessToken = this.tokenService.generateAccessToken(adminData.id);

        const refreshToken = this.tokenService.generateRefreshToken(
            adminData.id,
        );

        return {
            adminData,
            accessToken,
            refreshToken,
        };
    }
}