import express from 'express';
import {authenticateToken , authorizeRoles} from '../middleware/authmiddleware.js'
import { searchStudentByRoll } from '../controller/studentController.js';

const studentRouter=express.Router();

studentRouter.get("/search-by-roll",authenticateToken,authorizeRoles("admin"),searchStudentByRoll);

export default studentRouter;
