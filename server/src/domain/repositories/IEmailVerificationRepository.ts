import type { EmailVerification } from "../entities/EmailVerification.js";

export interface IEmailVerificationRepository {
    create(data: EmailVerification): Promise<EmailVerification>;

    findByUserId(userId: string): Promise<EmailVerification | null>;

    deleteByUserId(userId: string): Promise<void>;
}