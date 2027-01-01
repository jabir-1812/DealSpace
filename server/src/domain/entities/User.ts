export interface User {
    id: string;
    name?: string;
    email: string;
    password: string | null;
    isAdmin: boolean;
    isEmailVerified: boolean;
    googleId: string | null;
}


export interface CreateUserData {
    name?: string;
    email: string;
    password?: string;
    isEmailVerified: boolean;
    googleId?: string;
}