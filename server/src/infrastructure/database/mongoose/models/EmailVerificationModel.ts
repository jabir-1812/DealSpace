import mongoose, { Schema, Document } from "mongoose";

export interface IEmailVerification extends Document {
    userId: string;
    otpHash: string;
    createdAt: Date;
    expiresAt: Date;
    attempts: number;
    resendCount: number
}

const emailVerificationSchema = new Schema<IEmailVerification>(
    {
        userId: {
            type: String,
            required: true
        },

        otpHash: {
            type: String,
            required: true
        },

        expiresAt: {
            type: Date,
            required: true
        },

        attempts: {
            type: Number,
            required: true,
            default: 0
        },
        
        resendCount: {
            type: Number,
            default: 0,
            required: true
        }
    },
    {
        timestamps: true
    }
);

export const EmailVerificationModel =
    mongoose.model<IEmailVerification>(
        "EmailVerification",
        emailVerificationSchema
    );