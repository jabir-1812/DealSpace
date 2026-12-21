import type { Request, Response, NextFunction, RequestHandler } from 'express';
import UserService from '../services/user.service.js';
import { StatusCode } from '../constants/statusCodes.js';

class UserController {
    constructor(private userService: UserService) {}

    register: RequestHandler = async (req, res, next): Promise<void> => {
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
                path: "/"
            });


            res.cookie("refreshToken", result.refreshToken, {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000, 
                path: "/user/refresh-token"
            });

            res.status(201).json({
                message: 'User registered successfully',
                userData:result.userWithoutPassword,
            });


        } catch (error) {
            // res.status(StatusCode.BAD_REQUEST).json({
            //     message: (error as Error).message,
            // });
            next(error)
        }
    };

    login: RequestHandler = async (req, res, next): Promise<void> =>{
        try {
            console.log('req.body: ',req.body);

            const {email, password} = req.body;

            const result = await this.userService.loginUser(email, password);

            res.cookie("accessToken", result.accessToken, {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
                path: "/"
            });


            res.cookie("refreshToken", result.refreshToken, {
                httpOnly: true,
                // secure: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000, 
                path: "/user/refresh-token"
            });

            res.json({
                message: "login success",
                userData:result.userData
            })

        } catch (error) {
            // res.status(StatusCode.BAD_REQUEST).json({
            //     message: (error as Error).message
            // })
            next(error)
        }
    }

    logout: RequestHandler = async (req, res, next): Promise<void> =>{
        try {
            console.log("user router logout running...")
            console.log("accessToken:",req.cookies.accessToken);
            console.log("refreshToken:",req.cookies.refreshToken);

            res.clearCookie("accessToken", {
                httpOnly: true,
                // secure: true,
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

export default UserController;
