import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../../../application/errors/AppError.js';
import { StatusCode } from '../../../constants/statusCodes.js';

export const errorMiddleware = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
): void => {
    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            message: error.message,
        });

        return;
    }

    console.error(error);

    res.status(StatusCode.INTERNAL_SERVER_ERROR).json({
        message: 'Internal server error',
    });
};
