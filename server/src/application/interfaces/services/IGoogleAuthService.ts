export interface GoogleUser {
    googleId: string;
    email: string;
    name: string;
    picture?: string | undefined;
}

export interface IGoogleAuthService {
    verifyIdToken(idToken: string): Promise<GoogleUser>;
}
