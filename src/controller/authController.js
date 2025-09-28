// src/controllers/authController.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../prismaClient.js";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

export const signup = async (req, res) => {
  try {
    const { name, email, password, faceEmbeddings } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !faceEmbeddings ||
      !Array.isArray(faceEmbeddings) ||
      faceEmbeddings.length !== 5
    ) {
      return res.status(400).json({
        message: "Name, Email, Password, and 5 face embeddings are required",
      });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userRole = email === "admin@gmail.com" ? "ADMIN" : "STAFF";

    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: userRole },
    });

    const faceData = faceEmbeddings.map((embedding) => ({
      userId: newUser.id,
      embedding,
    }));

    await prisma.face.createMany({ data: faceData });

    res.status(201).json({ message: "Signup successful", user: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password required" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (user.isActive === false) {
      return res
        .status(403)
        .json({ message: "User inactive, cannot login" });
    }

    if (password === user.password){
      const isMatch = true;
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
      }
    }
    
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const getAttendanceStats = async (req, res) => {
  const { id } = req.params; 
  const userId = parseInt(id); 

  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const presentCount = await prisma.attendance.count({
      where: {
        userId: userId,
        type: "PRESENT",
      },
    });

    const absentCount = await prisma.attendance.count({
      where: {
        userId: userId,
        type: "ABSENT",
      },
    });

    const totalDays = presentCount + absentCount;
    const attendancePercentage =
      totalDays === 0 ? 0 : ((presentCount / totalDays) * 100).toFixed(2);

    res.status(200).json({
      totalDays,
      attendedDays: presentCount,
      absentDays: absentCount,
      percentage: attendancePercentage,
    });
  } catch (err) {
    console.error("Error fetching user stats:", err);
    res.status(500).json({ message: "Failed to fetch user stats" });
  }
};
