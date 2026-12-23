import type { Request, Response, NextFunction } from "express";
import { RegisterUser } from "../../../application/use-cases/user/RegisterUser.js";
import { LoginUser } from "../../../application/use-cases/user/LoginUser.js";
import { StatusCode } from "../../../constants/statusCodes.js";
import AppError from "../../../errors/AppError.js";

export class UserController {
    constructor(
        private readonly registerUser: RegisterUser,
        private readonly loginUser: LoginUser
    ) {}

    async register(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { email, password, confirmPassword } = req.body;

            // Request body validation
            if (
                typeof email !== "string" ||
                typeof password !== "string" ||
                typeof confirmPassword !== "string"
            ) {
                throw new AppError(
                    "Email, password and confirmPassword are required",
                    StatusCode.BAD_REQUEST
                );
            }
            const {userData, accessToken, refreshToken} = await this.registerUser.execute({
                email,
                password,
                confirmPassword
            });

            res.status(StatusCode.CREATED).json({
                message: "User registered successfully",
                userData,
                accessToken,
                refreshToken,
            });
        } catch (error) {
            next(error);
        }
    }

    async login(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { email, password } = req.body;

            const {
                userData,
                accessToken,
                refreshToken
            } = await this.loginUser.execute({
                email,
                password
            });

            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                path: "/",
                maxAge: 15 * 60 * 1000
            });

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                path: "/user/refresh-token",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            res.status(200).json({
                message: "Login successful",
                userData
            });
        } catch (error) {
            next(error);
        }
    }

    async logout(req: Request, res: Response, next: NextFunction): Promise<void>{
        try {

            console.log("accessToken:",req.cookies.accessToken);
            console.log("refreshToken:",req.cookies.refreshToken);

            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                path: "/"
            });

            res.clearCookie("refreshToken", {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
                path: "/user/refresh-token"
            });

            res.status(StatusCode.OK).json({
                message: "Logged out successfully"
            });
        } catch (error) {
            next(error)
        }
    }
}