import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import type { IEmailVerificationRepository } from "../../../domain/repositories/IEmailVerificationRepository.js";
import type { IOtpService } from "../../interfaces/services/IOtpService.js";
import { AppError } from "../../errors/AppError.js";
import { StatusCode } from "../../../constants/statusCodes.js";
import type { ITokenService } from "../../interfaces/services/ITokenService.js";

export interface VerifyEmailOtpRequest {
    email: string;
    otp: string;
}

export class VerifyEmailOtp {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly emailVerificationRepository: IEmailVerificationRepository,
        private readonly otpService: IOtpService,
        private readonly tokenService: ITokenService
    ) {}

    async execute(data: VerifyEmailOtpRequest) {
        // 1. Find user
        const user = await this.userRepository.findByEmail(
            data.email
        );

        if (!user) {
            throw new AppError(
                "User not found",
                StatusCode.NOT_FOUND
            );
        }

        // 2. Check whether email is already verified
        if (user.isEmailVerified) {
            throw new AppError(
                "Email is already verified",
                StatusCode.BAD_REQUEST
            );
        }

        // 3. Find OTP verification record
        const verification =
            await this.emailVerificationRepository.findByUserId(
                user.id
            );

        if (!verification) {
            throw new AppError(
                "Verification OTP not found",
                StatusCode.BAD_REQUEST
            );
        }

        // 4. Check expiration
        if (verification.expiresAt.getTime() < Date.now()) {
            throw new AppError(
                "Verification OTP has expired",
                StatusCode.BAD_REQUEST
            );
        }

        // 5. Check maximum attempts
        const MAX_ATTEMPTS = 5;

        if (verification.attempts >= MAX_ATTEMPTS) {
            throw new AppError(
                "Maximum OTP attempts exceeded",
                StatusCode.TOO_MANY_REQUESTS
            );
        }

        // 6. Compare OTP
        const isOtpValid = await this.otpService.compare(
            data.otp,
            verification.otpHash
        );

        if (!isOtpValid) {
            const newAttempts = verification.attempts + 1;

            await this.emailVerificationRepository.updateAttempts(
                user.id,
                newAttempts
            );

            throw new AppError(
                "Invalid verification OTP",
                StatusCode.BAD_REQUEST
            );
        }

        // 7. Mark email as verified
        await this.userRepository.updateEmailVerificationStatus(
            user.id,
            true
        );

        // 8. Delete OTP
        await this.emailVerificationRepository.deleteByUserId(
            user.id
        );

        // return {
        //     message: "Email verified successfully"
        // };

        const accessToken =
            this.tokenService.generateAccessToken(user.id);

        const refreshToken =
            this.tokenService.generateRefreshToken(user.id);

        return {
            message: "Email verified successfully",
            userData: user,
            accessToken,
            refreshToken
        };
    }
}