import type { IUserRepository } from '../../../../domain/repositories/IUserRepository.js';
import type { CreateUserData, User } from '../../../../domain/entities/User.js';
import { UserModel, type IUserDocument } from '../models/UserModel.js';
import { UserMapper } from '../mappers/userMapper.js';
import { BaseRepository } from './BaseRepository.js';

export class UserRepository 
    extends BaseRepository<IUserDocument> 
    implements IUserRepository {
        constructor(){
            super(UserModel)
        }
    async create(user: CreateUserData): Promise<User> {
        const createdUser = await UserModel.create({
            email: user.email,
            password: user.password ?? null,
            isEmailVerified: user.isEmailVerified,
            googleId: user.googleId ?? null,
        });

        return UserMapper.toDomain(createdUser);
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await UserModel.findOne({ email });

        if (!user) {
            return null;
        }

        return UserMapper.toDomain(user);
    }

    async findById(id: string): Promise<User | null> {
        const user = await this.findDocumentById(id);

        if (!user) {
            return null;
        }

        return UserMapper.toDomain(user);
    }

    async updateEmailVerificationStatus(
        userId: string,
        isEmailVerified: boolean,
    ): Promise<void> {
        await UserModel.updateOne(
            { _id: userId },
            {
                $set: {
                    isEmailVerified,
                },
            }
        );
    }

    async findIdByEmail(email: string): Promise<string | null> {
        const user = await UserModel.findOne({ email }).select('_id').lean();

        if (!user) {
            return null;
        }

        return user._id.toString();
    }

    async findByGoogleId(googleId: string): Promise<User | null> {
        const user = await UserModel.findOne({ googleId });
        if (!user) {
            return null;
        }
        return UserMapper.toDomain(user);
    }
}
