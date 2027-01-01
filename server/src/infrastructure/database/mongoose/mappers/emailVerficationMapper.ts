import { type IEmailVerification } from "../models/EmailVerificationModel.js";
import { type EmailVerification } from "../../../../domain/entities/EmailVerification.js";


export class EmailVerificationMapper{
    static toDomain(document: IEmailVerification): EmailVerification{
        return {
            id: document._id.toString(),
            userId: document.userId,
            otpHash: document.otpHash,
            expiresAt: document.expiresAt,
            attempts: document.attempts,
            resendCount: document.attempts
        }
    }
}