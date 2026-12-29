import { Router } from 'express';
import { UserController } from '../controllers/UserController.js';

export function createUserRoutes(userController: UserController) {
    const router = Router();

    router.post('/register', userController.register.bind(userController));

    router.post(
        '/register/verify-email',
        userController.verifyEmail.bind(userController),
    );

    router.post(
        '/verify-email/resend-otp',
        userController.resendOtp.bind(userController),
    );

    router.post(
        '/google-login',
        userController.googleLogin.bind(userController),
    );

    router.post('/login', userController.login.bind(userController));

    router.post('/logout', userController.logout.bind(userController));

    return router;
}
