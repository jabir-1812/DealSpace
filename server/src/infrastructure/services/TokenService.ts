import jwt from "jsonwebtoken";
import type { ITokenService } from "../../application/interfaces/services/ITokenService.js";
import { env } from "../../config/env.js";

export class TokenService implements ITokenService {
    private readonly accessTokenSecret =
        env.accessTokenSecret;

    private readonly refreshTokenSecret =
        env.refreshTokenSecret;

    generateAccessToken(userId: string): string {
        return jwt.sign(
            { userId },
            this.accessTokenSecret,
            {
                expiresIn: "15m"
            }
        );
    }

    generateRefreshToken(userId: string): string {
        return jwt.sign(
            { userId },
            this.refreshTokenSecret,
            {
                expiresIn: "7d"
            }
        );
    }

    verifyAccessToken(token: string): { userId: string } {
        const payload = jwt.verify(
            token,
            this.accessTokenSecret
        ) as { userId: string };

        return {
            userId: payload.userId
        };
    }

    verifyRefreshToken(token: string): { userId: string } {
        const payload = jwt.verify(
            token,
            this.refreshTokenSecret
        ) as { userId: string };

        return {
            userId: payload.userId
        };
    }
}