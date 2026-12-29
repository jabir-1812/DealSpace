import 'dotenv/config';

const requiredEnv = (name: string): string => {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
};

export const env = {
    mongoUri: requiredEnv('MONGO_URI'),

    accessTokenSecret: requiredEnv('JWT_ACCESS_TOKEN_SECRET'),

    refreshTokenSecret: requiredEnv('JWT_REFRESH_TOKEN_SECRET'),

    nodeMailerEmail: requiredEnv('NODEMAILER_EMAIL'),

    nodeMailerEmailPassword: requiredEnv('NODEMAILER_EMAIL_PASSWORD'),
};
