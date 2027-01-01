export interface UserResponseDTO {
    id: string;
    name?: string | null;
    email: string;
    isEmailVerified: boolean;
}