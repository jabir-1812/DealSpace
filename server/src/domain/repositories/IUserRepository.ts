import type { CreateUserData, User } from '../entities/User.js';

export interface IUserRepository {
    create(user: CreateUserData): Promise<User>;

    findByEmail(email: string): Promise<User | null>;

    findById(id: string): Promise<User | null>;

    updateEmailVerificationStatus(
        userId: string,
        isEmailVerified: boolean,
    ): Promise<void>;

    findIdByEmail(email: string): Promise<string | null>;

    findByGoogleId(googleId: string): Promise<User | null>;
}
