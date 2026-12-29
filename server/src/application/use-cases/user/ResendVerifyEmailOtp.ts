import { StatusCode } from '../../../constants/statusCodes.js';
import type { IEmailVerificationRepository } from '../../../domain/repositories/IEmailVerificationRepository.js';
import type { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { AppError } from '../../errors/AppError.js';
import type { IEmailService } from '../../interfaces/services/IEmailService.js';
import type { IOtpService } from '../../interfaces/services/IOtpService.js';

export interface ResendVerifyEmailOtpRequest {
    email: string;
}

export class ResendVerifyEmailOtp {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly emailVerificationRepository: IEmailVerificationRepository,
        private readonly otpService: IOtpService,
        private readonly emailService: IEmailService,
    ) {}

    async execute(userEmail: ResendVerifyEmailOtpRequest) {
        // console.log("email resend: ", userEmail)
        // Validate email
        if (!userEmail || typeof userEmail !== 'string') {
            throw new AppError('Email is required', StatusCode.BAD_REQUEST);
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(userEmail)) {
            throw new AppError(
                'Please provide a valid email',
                StatusCode.BAD_REQUEST,
            );
        }

        const userId = await this.userRepository.findIdByEmail(userEmail);
        if (!userId) {
            throw new AppError('Invalid input', StatusCode.BAD_REQUEST);
        }
        // console.log("resend OTP - userID: ", userId)
        const emailVerificationDoc =
            await this.emailVerificationRepository.findByUserId(userId);
        // console.log("resend OTP - email verification doc:", emailVerificationDoc);

        if (!emailVerificationDoc) {
            throw new AppError('invalid input', StatusCode.BAD_REQUEST);
        }

        if (emailVerificationDoc.resendCount > 2) {
            throw new AppError(
                'Exceeded the resend OTP request limit, try tomorrow',
                StatusCode.TOO_MANY_REQUESTS,
            );
        }

        const ONE_MINUTE = 60 * 1000;
        const hasPassed =
            Date.now() - emailVerificationDoc.updatedAt.getTime() >= ONE_MINUTE;

        if (!hasPassed) {
            throw new AppError(
                'Please wait a bit before requesting a new OTP.',
                StatusCode.TOO_MANY_REQUESTS,
            );
        }

        const otp = this.otpService.generate();

        if (process.env.NODE_ENV !== 'production_mode') {
            console.log('OTP: ', otp);
        }

        // Hash OTP
        emailVerificationDoc.otpHash = await this.otpService.hash(otp);

        // Set expiration
        emailVerificationDoc.expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        emailVerificationDoc.attempts = 0;
        emailVerificationDoc.resendCount = emailVerificationDoc.resendCount + 1;

        const emailVerificationDocId = emailVerificationDoc.id;
        const {
            id: tempId,
            userId: tempUserId,
            ...updatedEmailVerificationDoc
        } = emailVerificationDoc;
        // console.log("update otp doc: ", updatedEmailVerificationDoc);
        await this.emailVerificationRepository.updateById(
            emailVerificationDocId,
            updatedEmailVerificationDoc,
        );

        // Send OTP
        await this.emailService.sendVerificationEmail(userEmail, otp);

        return {
            message: 'Verification OTP is resent to your email',
            userEmail,
        };
    }
}
