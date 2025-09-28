// src/controllers/authController.js
const AuthService = require("../services/authService");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class AuthController {
  static async getAttendanceStats(req, res) {
    try {
      const { userId } = req.params;

      // Fetch all attendance records for the user
      const attendanceRecords = await prisma.attendance.findMany({
        where: { userId: Number(userId) },
      });

      const totalDays = attendanceRecords.length;
      const attendedDays = attendanceRecords.filter(
        (a) => a.type === "PRESENT"
      ).length;
      const absentDays = attendanceRecords.filter(
        (a) => a.type === "ABSENT"
      ).length;

      const attendancePercentage =
        totalDays > 0 ? ((attendedDays / totalDays) * 100).toFixed(2) : 0;

      res.json({
        totalDays,
        attendedDays,
        absentDays,
        attendancePercentage,
      });
    } catch (err) {
      console.error("Error fetching attendance stats:", err);
      res.status(500).json({ error: "Failed to fetch attendance stats" });
    }
  }
}

module.exports = AuthController;
