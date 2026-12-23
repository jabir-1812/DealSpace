import bcrypt from "bcrypt";
import type { IPasswordHasher } from "../../application/interfaces/services/IPasswordHasher.js";

export class PasswordHasher implements IPasswordHasher {

    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, 10);
    }

    async compare(
        password: string,
        hashedPassword: string
    ): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }
}