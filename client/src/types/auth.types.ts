export interface RegisterRequest {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterResponse {
    message: string;
    user: {
        _id: string;
        name: string;
        email: string;
        createdAt: string;
        updatedAt: string;
    };
}
