export interface IOtpService {
    generate(): string;

    hash(otp: string): Promise<string>;

    compare(
        otp: string,
        hashedOtp: string
    ): Promise<boolean>;
}