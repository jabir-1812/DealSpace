import { Router } from "express";
import { AdminController } from "../controllers/admin/adminController.js";

export function createAdminRoutes (adminController: AdminController){
    const router = Router();

    router.post('/login', adminController.login.bind(adminController));

    return router;
}