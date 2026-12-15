import type ITokenService from "./token.service.interface.js";
import jwt, {type SignOptions} from "jsonwebtoken";

const accessTokenSecret=process.env.JWT_ACCESS_TOKEN_SECRET;
const refreshTokenSecret=process.env.JWT_REFRESH_TOKEN_SECRET;
const accessTokenExpiresIn=process.env.JWT_ACCESS_TOKEN_EXPIRES_IN;
const refreshTokenExpiresIn=process.env.JWT_REFRESH_TOKEN_EXPIRES_IN;

if (
    !accessTokenSecret ||
    !refreshTokenSecret ||
    !accessTokenExpiresIn ||
    !refreshTokenExpiresIn
) {
    throw new Error("Required environment variables are missing");
}

const env = {
    accessTokenSecret,
    refreshTokenSecret,
    accessTokenExpiresIn:
        accessTokenExpiresIn as NonNullable<SignOptions["expiresIn"]>,
    refreshTokenExpiresIn:
        refreshTokenExpiresIn as NonNullable<SignOptions["expiresIn"]>
};

export default class JwtTokenService implements ITokenService {
    generateAccessToken(userId: string): string {
        
        return jwt.sign(
            { userId },
            env.accessTokenSecret,
            {
                expiresIn: env.accessTokenExpiresIn
            }
        );
    }

    generateRefreshToken(userId: string): string {
        return jwt.sign(
            { userId },
            env.refreshTokenSecret,
            {
                expiresIn: env.refreshTokenExpiresIn
            }
        );
    }
}