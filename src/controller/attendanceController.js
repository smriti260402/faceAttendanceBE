import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const euclideanDistance = (a, b) => {
  if (a.length !== b.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2;
  return Math.sqrt(sum);
};

export const markAttendance = async (req, res) => {
  try {
    const { userId, embedding } = req.body;
    if (!userId || !embedding) {
      return res.status(400).json({ message: "User ID and embedding required" });
    }

    const faceRecords = await prisma.face.findMany({
      where: { userId: Number(userId) },
    });

    if (!faceRecords.length) {
      return res.status(404).json({ message: "No face embeddings found for this user" });
    }

    const THRESHOLD = 0.5;
    let matched = false;

    for (const face of faceRecords) {
      const storedEmbedding = Float32Array.from(face.embedding);
      const distance = euclideanDistance(storedEmbedding, Float32Array.from(embedding));
      if (distance < THRESHOLD) {
        matched = true;
        break;
      }
    }

    if (!matched) {
      return res.status(400).json({ message: "Face does not match ❌" });
    }
    await prisma.attendance.create({
      data: {
        userId: Number(userId),
        type: "PRESENT",
      },
    });

    res.json({ message: "Attendance marked: Present ✅" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error marking attendance" });
  }
};


export const checkTodayAttendance = async (req, res) => {
  const userId = parseInt(req.params.id);

  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const attendance = await prisma.attendance.findFirst({
      where: {
        userId,
        timestamp: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    });

    res.json({ isMarked: !!attendance });
    console.log("attendance marked")
  } catch (err) {
    console.error("Error checking today's attendance:", err);
    res.status(500).json({ message: "Failed to check today's attendance" });
  }
};
