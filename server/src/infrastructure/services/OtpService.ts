import crypto from "crypto";
import bcrypt from "bcrypt";
import type { IOtpService } from "../../application/interfaces/services/IOtpService.js";

export class OtpService implements IOtpService {
    generate(): string {
        return crypto.randomInt(100000, 1000000).toString();
    }

    async hash(otp: string): Promise<string> {
        return bcrypt.hash(otp, 10);
    }

    async compare(
        otp: string,
        hashedOtp: string
    ): Promise<boolean> {
        return bcrypt.compare(otp, hashedOtp);
    }
}