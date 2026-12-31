import type { Request, Response, NextFunction } from "express";
import type { LoginAdmin } from "../../../../application/use-cases/admin/LoginAdmin.js";

export class AdminController{
    constructor(
        private readonly loginAdmin: LoginAdmin
    ){}


    async login(
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> {
        try {
            const { email, password } = req.body;

            const { adminData, accessToken, refreshToken } =
                await this.loginAdmin.execute({
                    email,
                    password,
                });

            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/',
                maxAge: 15 * 60 * 1000,
            });

            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/user/refresh-token',
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            res.status(200).json({
                message: 'Login successful',
                adminData,
            });
        } catch (error) {
            next(error);
        }
    }
}