export interface EmailVerification {
    id: string;
    userId: string;
    otpHash: string;
    createdAt: Date;
    updatedAt: Date,
    expiresAt: Date;
    attempts: number;
    resendCount: number;
}