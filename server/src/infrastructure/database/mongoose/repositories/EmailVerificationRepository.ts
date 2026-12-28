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
            id: verification._id.toString(),
            userId: verification.userId,
            otpHash: verification.otpHash,
            createdAt: verification.createdAt,
            expiresAt: verification.expiresAt,
            attempts: verification.attempts,
            resendCount: verification.resendCount
        };
    }

    async findByUserId(
        userId: string
    ): Promise<EmailVerification | null> {
        const emailVerificationDoc =
            await EmailVerificationModel.findOne({ userId });

        if (!emailVerificationDoc) {
            return null;
        }

        return emailVerificationDoc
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


    async updateById(id: string, data: Omit<EmailVerification, "id" | "userId">): Promise<void> {
        console.log("repo updated doc:", data);
        console.log("repo id:", id);
        const result =await EmailVerificationModel.findByIdAndUpdate(
            id, {$set: {...data}},
            {
                new: true,
                // runValidators: true,
                // timestamps: false,        // don't manage timestamps here
                // overwriteImmutable: true, // allow changing createdAt (newer Mongoose versions)
            }
        )

        console.log("update result: ", result)
    }
}