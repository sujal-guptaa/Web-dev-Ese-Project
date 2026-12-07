import express from 'express';
import { completeProfile, getProfile, getUsers, loginUser, registerAdmin, registerUser, updateProfile, verifyOtp } from '../controller/authController.js';
import { authenticateToken, authorizeRoles } from '../middleware/authmiddleware.js';

const authRouter=express.Router();


authRouter.post('/register',registerUser);
authRouter.post('/verify-otp',verifyOtp);
authRouter.post('/complete-profile',completeProfile);

authRouter.post('/login',loginUser);
authRouter.post('/register-admin',registerAdmin);

//protected routes
authRouter.get("/me",authenticateToken,getProfile);
authRouter.get("/users",authenticateToken,authorizeRoles("admin"),getUsers);

authRouter.put("/update-profile",authenticateToken,updateProfile);

export default authRouter;