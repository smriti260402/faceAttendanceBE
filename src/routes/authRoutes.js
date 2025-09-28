// src/routes/authRoutes.js
import { Router } from "express";
import { signup, login, getAttendanceStats } from "../controller/authController.js";

const router = Router();

// Auth routes
router.post("/signup", signup);
router.post("/login", login);

// User stats route
router.get("/attendance-stats/:id", getAttendanceStats);

export default router;
