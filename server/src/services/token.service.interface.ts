export default interface ITokenService {
    generateAccessToken(userId: string): string;
    generateRefreshToken(userId: string): string;
}