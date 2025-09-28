import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Utility: get "start of day" for attendance calculation (10 mins = 1 day)
const getDayThreshold = () => {
  const now = new Date();
  return new Date(now.getTime() - 10 * 60 * 1000); // 10 minutes ago
};

export const getDashboardStats = async (req, res) => {
  try {
    // Total users
    const totalUsers = await prisma.user.count();

    // Attendance records for "today" (last 10 minutes)
    const threshold = getDayThreshold();

    const presentRecords = await prisma.attendance.findMany({
      where: {
        timestamp: {      // ✅ FIX: use "timestamp" instead of "createdAt"
          gte: threshold,
        },
        type: "PRESENT",
      },
    });

    const totalPresent = presentRecords.length;
    const totalAbsent = totalUsers - totalPresent;

    res.json({
      totalUsers,
      totalPresent,
      totalAbsent,
    });
  } catch (err) {
    console.error("Error fetching dashboard stats:", err);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};


export const getUserManagement = async (req, res) => {
  try {
    // Fetch all users with their attendance history
    const users = await prisma.user.findMany({
      include: {
        attendance: {
          orderBy: { timestamp: "desc" }, // latest first
        },
      },
    });

    // Format response
    const formatted = users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      attendanceHistory: user.attendance.map((a) => ({
        date: a.timestamp.toISOString().split("T")[0], // YYYY-MM-DD
        status: a.type,
      })),
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching user management data:", err);
    res.status(500).json({ message: "Failed to fetch user management data" });
  }
};

// src/controller/adminController.js
export const getUserAttendanceHistory = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { attendance: { orderBy: { timestamp: "desc" } } },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const history = user.attendance.map((a) => ({
      timestamp: a.timestamp,
      type: a.type,
    }));

    res.json(history);
  } catch (err) {
    console.error("Error fetching user attendance history:", err);
    res.status(500).json({ message: "Failed to fetch attendance history" });
  }
};

