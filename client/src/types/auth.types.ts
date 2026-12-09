export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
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
