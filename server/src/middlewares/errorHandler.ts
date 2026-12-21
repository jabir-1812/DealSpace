import type { Request, Response, NextFunction } from "express";
import AppError from "../errors/AppError.js";

const errorHandler = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message,
        });
    }

    console.log("error obj:", error)
    return res.status(500).json({
        message: "Internal server error",
        // errorObj: error.message
    });
};

export default errorHandler;