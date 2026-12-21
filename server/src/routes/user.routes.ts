import { Router } from 'express';
import UserController from '../controllers/user.controller.js';
import UserService from '../services/user.service.js';
import UserRepository from '../repositories/user.repository.js';
import PasswordService from '../services/password.service.js';
import JwtTokenService from '../services/token.service.js';

const router = Router();

const userRepository = new UserRepository();
const passwordService = new PasswordService()
const jwtTokenService = new JwtTokenService();
const userService = new UserService(
    userRepository, 
    passwordService, 
    jwtTokenService
);
const userController = new UserController(userService);

router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/logout', userController.logout)

export default router;
