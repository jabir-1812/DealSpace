import { OAuth2Client } from 'google-auth-library';
import type {
    GoogleUser,
    IGoogleAuthService,
} from '../../application/interfaces/services/IGoogleAuthService.js';

export class GoogleAuthService implements IGoogleAuthService {
    private readonly client: OAuth2Client;

    constructor() {
        this.client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    }

    async verifyIdToken(idToken: string): Promise<GoogleUser> {
        const googleClientId = process.env.GOOGLE_CLIENT_ID;

        if (!googleClientId) {
            throw new Error("GOOGLE_CLIENT_ID is not configured");
        }

        const ticket = await this.client.verifyIdToken({
            idToken,
            audience: googleClientId,
        });

        const payload = ticket.getPayload();

        if (!payload) {
            throw new Error('Invalid Google token');
        }

        if (!payload.sub || !payload.email || !payload.name) {
            throw new Error('Google account information is incomplete');
        }
        
        const googleUser: GoogleUser = {
            googleId: payload.sub,
            email: payload.email,
            name: payload.name,
        };

        if (payload.picture) {
            googleUser.picture = payload.picture;
        }

        return googleUser;
    }
}
