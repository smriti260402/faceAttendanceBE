import cron from "node-cron";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const runCronJob = () => {
  // Run every day at 11:59 PM
  cron.schedule("59 23 * * *", async () => {
    console.log("Running daily cron job: marking absent users...");

    try {
      const allUsers = await prisma.user.findMany();

      for (const user of allUsers) {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // beginning of today

        // Check if user has attendance today
        const lastAttendance = await prisma.attendance.findFirst({
          where: {
            userId: user.id,
            timestamp: {
              gte: today,
            },
          },
        });

        if (!lastAttendance) {
          // No attendance today → mark absent
          await prisma.attendance.create({
            data: {
              userId: user.id,
              type: "ABSENT",
              timestamp: new Date(),
            },
          });
        }
      }
    } catch (err) {
      console.error("Error in cron job:", err);
    }
  });
};

export default runCronJob;
