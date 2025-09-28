// src/routes/adminRoutes.js
import express from "express";
import {
  getDashboardStats,
  getUserManagement,
  getUserAttendanceHistory, // <-- import new controller
} from "../controller/adminController.js";

const router = express.Router();

router.get("/dashboard-stats", getDashboardStats);
router.get("/user-management", getUserManagement);
router.get("/users/:id/attendance-history", getUserAttendanceHistory); // <-- new route

export default router;
