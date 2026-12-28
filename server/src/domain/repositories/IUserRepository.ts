import type { User } from "../entities/User.js";

export interface IUserRepository {
    create(user: User): Promise<User>;

    findByEmail(email: string): Promise<User | null>;

    findById(id: string): Promise<User | null>;

    updateEmailVerificationStatus(
        userId: string,
        isEmailVerified: boolean
    ): Promise<void>;

    findIdByEmail(email: string): Promise<string | null>;
}