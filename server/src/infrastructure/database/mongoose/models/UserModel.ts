import mongoose, { Schema, Types } from 'mongoose';



export interface IUserDocument {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string | null;
    isAdmin: boolean;
    isEmailVerified: boolean;
    googleId: string | null;
}


const userSchema = new Schema<IUserDocument>(
    {
        name: {
            type: String,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        password: {
            type: String,
            default: null
        },

        isAdmin: {
            type: Boolean,
            default: false,
            required: true
        },

        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        googleId: {
            type: String,
            unique: true,
            sparse: true,
        },
    },
    {
        timestamps: true,
    },
);

export const UserModel = mongoose.model<IUserDocument>('User', userSchema);
