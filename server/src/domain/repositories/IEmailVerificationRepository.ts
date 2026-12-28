import type { EmailVerification } from "../entities/EmailVerification.js";

export interface IEmailVerificationRepository {
    create(data: EmailVerification): Promise<EmailVerification>;

    findByUserId(userId: string): Promise<EmailVerification | null>;

    updateAttempts(
        userId: string,
        attempts: number
    ): Promise<void>;
    
    deleteByUserId(userId: string): Promise<void>;

    updateById(id: string, data: Omit<EmailVerification, "id" | "userId">):Promise<void>;
}