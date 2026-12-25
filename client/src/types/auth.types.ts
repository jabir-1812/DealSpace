export interface RegisterRequest {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterResponse {
    message: string;
    userData: {
        id: string;
        name: string;
        email: string;
        createdAt: string;
        updatedAt: string;
    };
    userEmail?: string;
}

export interface LoginRequest {
        email: string;
        password: string;
}

export interface LoginResponse {
    message: string;
    userData: {
        id: string;
        name: string;
        email: string;
        createdAt: string;
        updatedAt: string;
    };
}
