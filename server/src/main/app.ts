import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { UserRepository } from '../infrastructure/database/mongoose/repositories/UserRepository.js';
import { PasswordHasher } from '../infrastructure/services/PasswordHasher.js';
import { RegisterUser } from '../application/use-cases/user/RegisterUser.js';
import { UserController } from '../presentation/http/controllers/UserController.js';
import { createUserRoutes } from '../presentation/http/routes/userRoutes.js';
import { errorMiddleware } from '../presentation/http/middlewares/errorMiddleware.js';
import { StatusCode } from '../constants/statusCodes.js';
import { AppError } from '../application/errors/AppError.js';
import { TokenService } from '../infrastructure/services/TokenService.js';
import { LoginUser } from '../application/use-cases/user/LoginUser.js';
import { OtpService } from '../infrastructure/services/OtpService.js';
import { EmailVerificationRepository } from '../infrastructure/database/mongoose/repositories/EmailVerificationRepository.js';
import { EmailService } from '../infrastructure/services/EmailService.js';
import { VerifyEmailOtp } from '../application/use-cases/user/VerifyEmailOtp.js';
import { ResendVerifyEmailOtp } from '../application/use-cases/user/ResendVerifyEmailOtp.js';
import { LoginWithGoogle } from '../application/use-cases/user/LoginWithGoogle.js';
import { GoogleAuthService } from '../infrastructure/services/GoogleAuthService.js';
import { AdminController } from '../presentation/http/controllers/admin/adminController.js';
import { createAdminRoutes } from '../presentation/http/routes/adminRoutes.js';
import { LoginAdmin } from '../application/use-cases/admin/LoginAdmin.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

const userRepository = new UserRepository();
const passwordHasher = new PasswordHasher();
const otpService = new OtpService();

const emailVerificationRepository = new EmailVerificationRepository();
const emailService = new EmailService();

const tokenService = new TokenService();

const registerUser = new RegisterUser(
    userRepository,
    passwordHasher,
    // tokenService,
    otpService,
    emailVerificationRepository,
    emailService,
);

const verifyEmailOtp = new VerifyEmailOtp(
    userRepository,
    emailVerificationRepository,
    otpService,
    tokenService,
);

const resendVerifyEmailOtp = new ResendVerifyEmailOtp(
    userRepository,
    emailVerificationRepository,
    otpService,
    emailService,
);

const loginUser = new LoginUser(userRepository, passwordHasher, tokenService);

const googleAuthService = new GoogleAuthService();

const loginWithGoogle = new LoginWithGoogle(
    userRepository,
    googleAuthService,
    tokenService,
);

const userController = new UserController(
    registerUser,
    verifyEmailOtp,
    resendVerifyEmailOtp,
    loginWithGoogle,
    loginUser,
);

const loginAdmin = new LoginAdmin(userRepository, passwordHasher, tokenService);
const adminController = new AdminController(loginAdmin);

app.use(
    cors({
        origin: [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:5175',
        ],
        credentials: true, //allow
    }),
);

app.use('/user', createUserRoutes(userController));
app.use('/admin', createAdminRoutes(adminController));

app.use((req, res, next) => {
    next(new AppError('Route not found', StatusCode.NOT_FOUND));
});

app.use(errorMiddleware);

export default app;
