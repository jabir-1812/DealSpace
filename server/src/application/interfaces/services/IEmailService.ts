export interface IEmailService {
    sendVerificationEmail(
        email: string,
        otp: string
    ): Promise<void>;
}