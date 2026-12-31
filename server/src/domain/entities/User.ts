export interface User {
    id: string;
    name?: string;
    email: string;
    password?: string | undefined;
    isAdmin: boolean;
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