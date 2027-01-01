import { type User } from "../../../../domain/entities/User.js";
import { type UserResponseDTO } from "../../dtos/user/userResponse.js";

export class UserResponseMapper {

    static toDTO(user: User): UserResponseDTO {
        return {
            id: user.id,
            name: user.name??null,
            email: user.email,
            isEmailVerified: user.isEmailVerified,
        };
    }
}