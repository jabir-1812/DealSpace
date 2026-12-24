import nodemailer, {type Transporter} from "nodemailer";
import type { IEmailService } from "../../application/interfaces/services/IEmailService.js";
import { env } from "../../config/env.js";

export class EmailService implements IEmailService {
    private readonly transporter: Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: env.nodeMailerEmail,
                pass: env.nodeMailerEmailPassword
            }
        });
    }

    async sendVerificationEmail(
        email: string,
        otp: string
    ): Promise<void> {
        await this.transporter.sendMail({
            from: env.nodeMailerEmail,
            to: email,
            subject: "Verify your email",
            text: `Your verification OTP is: ${otp}`
        });
    }
}