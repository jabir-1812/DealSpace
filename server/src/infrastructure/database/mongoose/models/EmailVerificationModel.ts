import mongoose, { Schema, Document } from "mongoose";

export interface IEmailVerification extends Document {
    id: string;
    userId: string;
    otpHash: string;
    expiresAt: Date;
    attempts: number;
}

const emailVerificationSchema = new Schema<IEmailVerification>(
    {
        id: {
            type: String,
            required: true,
            unique: true
        },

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