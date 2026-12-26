export interface RegisterRequest {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterResponse {
    message: string;
    userEmail: string;
}

export interface ResendEmailOtpRequest{
    userEmail: string;
}

export interface ResendEmailOtpResponse{
    userEmail: string
}

export interface VerifyEmailOtpRequest{
    email: string,
    otp: string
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
