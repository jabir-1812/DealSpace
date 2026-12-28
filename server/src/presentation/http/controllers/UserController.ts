import type { Request, Response, NextFunction } from "express";
import { RegisterUser } from "../../../application/use-cases/user/RegisterUser.js";
import { VerifyEmailOtp } from "../../../application/use-cases/user/VerifyEmailOtp.js";
import { LoginUser } from "../../../application/use-cases/user/LoginUser.js";
import { StatusCode } from "../../../constants/statusCodes.js";
import {AppError} from "../../../application/errors/AppError.js";
import { env } from "../../../config/env.js";
import type { ResendVerifyEmailOtp } from "../../../application/use-cases/user/ResendVerifyEmailOtp.js";

export class UserController {
    constructor(
        private readonly registerUser: RegisterUser,
        private readonly verifyEmailOtp: VerifyEmailOtp,
        private readonly resendVerifyEmailOtp: ResendVerifyEmailOtp,
        private readonly loginUser: LoginUser
    ) {}

    async register(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            // console.log("request body: ", req.body)
            // if(!req.body?.email || !req.body?.password || req.body?.confirmPassword){
            //     throw new AppError(
            //         "Email, password and confirmPassword are required hehe",
            //         StatusCode.BAD_REQUEST
            //     );
            // }
            const { email, password, confirmPassword } = req.body;

            // Request body validation
            if (
                !email || typeof email !== "string" ||
                !password || typeof password !== "string" ||
                !confirmPassword || typeof confirmPassword !== "string"
            ) {
                throw new AppError(
                    "Email, password and confirmPassword are required",
                    StatusCode.BAD_REQUEST
                );
            }
            // const {userData, accessToken, refreshToken} = await this.registerUser.execute({
            //     email,
            //     password,
            //     confirmPassword
            // });

            // res.status(StatusCode.CREATED).json({
            //     message: "User registered successfully",
            //     userData,
            //     accessToken,
            //     refreshToken,
            // });

            //if everything is success, the otp is sent to the user email
            const result = await this.registerUser.execute({
                email,
                password,
                confirmPassword
            });

            console.log("result of registration: ", result);
            res.status(StatusCode.OK).json({
                message:result.message,
                userEmail: result.userEmail
            });


        } catch (error) {
            next(error);
        }
    }

    // async verifyEmail(req: Request, res: Response) {
    //     const { email, otp } = req.body;

    //     //after verifying email otp, the tokens are generated and returned as result.
    //     const result = await this.verifyEmailOtp.execute({
    //         email,
    //         otp
    //     });

    //     res.status(StatusCode.OK).json(result);
    // }

    async verifyEmail(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            console.log("req body:", req.body)
            const { email, otp } = req.body;

            const {
                message,
                accessToken,
                refreshToken,
                userData
            } = await this.verifyEmailOtp.execute({
                email,
                otp
            });

            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production_mode",
                sameSite: "strict",
                path: "/",
                maxAge: 15 * 60 * 1000
            });

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production_mode",
                sameSite: "strict",
                path: "/user/refresh-token",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            res.status(StatusCode.OK).json({
                message,
                userData
            });
        } catch (error) {
            next(error);
        }
    }


    async resendOtp(req: Request, res: Response, next: NextFunction):Promise<void>{
        try {
            console.log("resend OTP req body", req.body);
            const {email}=req.body;

            const result = await this.resendVerifyEmailOtp.execute(email);

            console.log("result of resend Otp:", result);

            res.status(StatusCode.OK).json({
                message: "resend OTP succesfull",
                userEmail: email
            })

        } catch (error) {
            console.log("resend OTP error: ", error);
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
                secure: process.env.NODE_ENV === "production_mode",
                sameSite: "strict",
                path: "/",
                maxAge: 15 * 60 * 1000
            });

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production_mode",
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