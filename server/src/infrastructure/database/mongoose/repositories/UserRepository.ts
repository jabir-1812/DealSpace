import type { IUserRepository } from "../../../../domain/repositories/IUserRepository.js";
import type { User } from "../../../../domain/entities/User.js";
import { UserModel } from "../models/UserModel.js";

export class UserRepository implements IUserRepository {

    async create(user: User): Promise<User> {
        const createdUser = await UserModel.create(user);

        return {
            id: createdUser._id.toString(),
            // name: createdUser.name,
            email: createdUser.email,
            password: createdUser.password,
            isEmailVerified: createdUser.isEmailVerified
        };
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await UserModel.findOne({ email });

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            // name: user.name,
            email: user.email,
            password: user.password,
            isEmailVerified: user.isEmailVerified
        };
    }

    async findById(id: string): Promise<User | null> {
        const user = await UserModel.findById(id);

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            // name: user.name,
            email: user.email,
            password: user.password,
            isEmailVerified: user.isEmailVerified
        };
    }

    async updateEmailVerificationStatus(
        userId: string,
        isEmailVerified: boolean
    ): Promise<void> {
        await UserModel.updateOne(
            { id: userId },
            {
                $set: {
                    isEmailVerified
                }
            }
        );
    }

    async findIdByEmail(email: string): Promise<string | null>{
        const user = await UserModel.findOne({ email }).select('_id').lean();

        if(!user){
            return null;
        }

        return user._id.toString();
    }
}