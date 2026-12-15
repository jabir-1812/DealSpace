import type { Request, Response } from 'express';
import UserService from '../services/user.service.js';

class UserController {
    constructor(private userService: UserService) {}

    register = async (req: Request, res: Response): Promise<void> => {
        try {
            const { email, password, confirmPassword } = req.body;
            // console.log("req.body:✅", req.body)

            const result = await this.userService.registerUser(
                email,
                password,
                confirmPassword
            );


            res.cookie("accessToken", result.accessToken, {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
            });


            res.cookie("refreshToken", result.refreshToken, {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            res.status(201).json({
                message: 'User registered successfully',
                user:result.userWithoutPassword,
            });


        } catch (error) {
            res.status(400).json({
                message: (error as Error).message,
            });
        }
    };
}

export default UserController;
