import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import type { IPasswordHasher } from "../../interfaces/services/IPasswordHasher.js";
import { AppError } from "../../errors/AppError.js";
import { StatusCode } from "../../../constants/statusCodes.js";
import type {ITokenService} from "../../interfaces/services/ITokenService.js";
import type { IEmailVerificationRepository } from "../../../domain/repositories/IEmailVerificationRepository.js";
import type { IEmailService } from "../../interfaces/services/IEmailService.js";
import type { IOtpService } from "../../interfaces/services/IOtpService.js";
export interface RegisterUserRequest {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterResponse {
    user: {
        id: string,
        email: string,
    }
    accessToken: string;
    refreshToken: string;
}

export class RegisterUser {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher,
        // private readonly tokenService: ITokenService,
        private readonly otpService: IOtpService,
        private readonly emailVerificationRepository: IEmailVerificationRepository,
        private readonly emailService: IEmailService
    ) {}

    async execute(data: RegisterUserRequest) {
        // Validate email
        if (!data.email || typeof data.email !== "string") {
            throw new AppError(
                "Email is required",
                StatusCode.BAD_REQUEST
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(data.email)) {
            throw new AppError(
                "Please provide a valid email",
                StatusCode.BAD_REQUEST
            );
        }

        // Validate password
        if (!data.password || typeof data.password !== "string") {
            throw new AppError(
                "Password is required",
                StatusCode.BAD_REQUEST
            );
        }

        if (data.password.length < 6) {
            throw new AppError(
                "Password must be at least 6 characters",
                StatusCode.BAD_REQUEST
            );
        }

        // Validate confirm password
        if (!data.confirmPassword) {
            throw new AppError(
                "Confirm password is required",
                StatusCode.BAD_REQUEST
            );
        }

        if (data.password !== data.confirmPassword) {
            throw new AppError(
                "Passwords do not match",
                StatusCode.BAD_REQUEST
            );
        }

        const existingUser =
            await this.userRepository.findByEmail(data.email);

        if (existingUser) {
            throw new AppError(
                "User already exists",
                StatusCode.CONFLICT
            );
        }

        const hashedPassword =
            await this.passwordHasher.hash(data.password);

        const userData = await this.userRepository.create({
            id: crypto.randomUUID(),
            // name: data.name,
            email: data.email,
            password: hashedPassword,
            isEmailVerified: false
        });
        //clearning the password when sending, for security
        userData.password="";

        // 4. Generate OTP
        const otp = this.otpService.generate();

        if((!process.env.NODE_ENV) || process.env.NODE_ENV!=="production_mode"){
            console.log("OTP: ", otp)
        }

        // 5. Hash OTP
        const otpHash =
            await this.otpService.hash(otp);

        // 6. Set expiration
        const expiresAt = new Date(
            Date.now() + 5 * 60 * 1000
        );

        // 7. Store verification information
        await this.emailVerificationRepository.create({
            id: crypto.randomUUID(),
            userId: userData.id,
            otpHash,
            expiresAt,
            attempts: 0
        });

        // 8. Send OTP
        await this.emailService.sendVerificationEmail(
            userData.email,
            otp
        );

        // const accessToken = this.tokenService.generateAccessToken(userData.id);
        // const refreshToken = this.tokenService.generateRefreshToken(userData.id);

        // return {
        //     userData,
        //     accessToken,
        //     refreshToken
        // }
        return {
            message: "Verification OTP sent to your email"
        };
    }
}
