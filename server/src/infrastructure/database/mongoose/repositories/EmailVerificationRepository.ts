import type { EmailVerification } from "../../../../domain/entities/EmailVerification.js";
import type { IEmailVerificationRepository } from "../../../../domain/repositories/IEmailVerificationRepository.js";
import { EmailVerificationModel } from "../models/EmailVerificationModel.js";

export class EmailVerificationRepository
    implements IEmailVerificationRepository
{
    async create(
        data: EmailVerification
    ): Promise<EmailVerification> {
        const verification = await EmailVerificationModel.create(data);

        return {
            id: verification.id,
            userId: verification.userId,
            otpHash: verification.otpHash,
            expiresAt: verification.expiresAt,
            attempts: verification.attempts
        };
    }

    async findByUserId(
        userId: string
    ): Promise<EmailVerification | null> {
        const verification =
            await EmailVerificationModel.findOne({ userId });

        if (!verification) {
            return null;
        }

        return {
            id: verification.id,
            userId: verification.userId,
            otpHash: verification.otpHash,
            expiresAt: verification.expiresAt,
            attempts: verification.attempts
        };
    }

    async updateAttempts(
        userId: string,
        attempts: number
    ): Promise<void> {
        await EmailVerificationModel.updateOne(
            { userId },
            { $set: { attempts } }
        );
    }

    async deleteByUserId(userId: string): Promise<void> {
        await EmailVerificationModel.deleteOne({ userId });
    }
}