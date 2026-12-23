import nodemailer from "nodemailer";
import type { IEmailService } from "../../application/interfaces/services/IEmailService.js";

export class EmailService implements IEmailService {
    private readonly transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    }

    async sendVerificationEmail(
        email: string,
        otp: string
    ): Promise<void> {
        await this.transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Verify your email",
            text: `Your verification OTP is: ${otp}`
        });
    }
}