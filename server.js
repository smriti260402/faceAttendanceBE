import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/authRoutes.js";
import attendanceRoutes from "./src/routes/attendance.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import runCronJob from "./cronJob.js";


const app = express();

// Allow frontend to talk to backend
app.use(cors({ origin: "http://localhost:5173" })); // replace with your React origin

// Parse JSON body
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/attendance" , attendanceRoutes);
app.use("/admin", adminRoutes);

runCronJob();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
