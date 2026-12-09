// import type { Request, Response } from 'express';
// import UserService from '../services/user.service.js';

// class UserController {
//     private userService: UserService;

//     constructor() {
//         this.userService = new UserService();
//     }

//     register = async (req: Request, res: Response): Promise<void> => {
//         try {
//             const { name, email, password } = req.body;

//             const user = await this.userService.registerUser(
//                 name,
//                 email,
//                 password,
//             );

//             res.status(201).json({
//                 message: 'User registered successfully',
//                 user,
//             });
//         } catch (error) {
//             res.status(400).json({
//                 message: (error as Error).message,
//             });
//         }
//     };
// }

// export default UserController;
import type { Request, Response } from 'express';
import UserService from '../services/user.service.js';

class UserController {
    constructor(private userService: UserService) {}

    register = async (req: Request, res: Response): Promise<void> => {
        try {
            const { name, email, password } = req.body;

            const user = await this.userService.registerUser(
                name,
                email,
                password,
            );

            res.status(201).json({
                message: 'User registered successfully',
                user,
            });
        } catch (error) {
            res.status(400).json({
                message: (error as Error).message,
            });
        }
    };
}

export default UserController;
