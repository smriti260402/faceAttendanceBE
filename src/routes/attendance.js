// src/routes/attendance.js
import express from "express";
import { markAttendance, checkTodayAttendance } from "../controller/attendanceController.js";

const router = express.Router();

router.post("/mark", markAttendance);

// New route to check if attendance is marked today
router.get("/today/:id", checkTodayAttendance);

export default router;
