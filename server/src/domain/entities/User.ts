export interface User {
    id: string;
    name?: string;
    email: string;
    password?: string | undefined;
    isEmailVerified: boolean;
    googleId?: string;
}


export interface CreateUserData {
    name?: string;
    email: string;
    password?: string;
    isEmailVerified: boolean;
    googleId?: string;
}