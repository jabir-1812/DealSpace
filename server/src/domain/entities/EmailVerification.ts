export interface EmailVerification {
    id: string;
    userId: string;
    otpHash: string;
    expiresAt: Date;
    attempts: number;
    resendCount: number;
}
