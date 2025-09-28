----------------------------------Face Recognition Attendance System – Backend ---------------------------------------

Overview ------------->

    Backend API for a Face Recognition Attendance System that handles:
        - User authentication & role-based access (Admin / Staff)
        - Face embeddings storage & verification
        - Attendance marking & analytics
        - Automated absent marking with cron jobs


Tech Stack ------------->

    - Node.js + Express.js
    - Prisma ORM + MySQL
    - bcryptjs (Password hashing)
    - jsonwebtoken (JWT) (Authentication)
    - node-cron (Scheduled tasks)

Quick Start ----------->

    1.Clone the repo:
        git clone https://github.com/smriti260402/faceAttendance-BE.git
        cd face-attendance-backend
    2.Install dependencies:
        npm install
    3.Setup Prisma & DB:
        npx prisma migrate dev --name init
        npx prisma generate
    4.Create .env file:
        DATABASE_URL="mysql://username:password@localhost:3306/face_attendance"
        JWT_SECRET="your_secret_key"
        PORT=5000
    5.Start server:
        npm run dev

API Endpoints --------------->
    | Feature        | Method | Endpoint                              |
    | -------------- | ------ | ------------------------------------- |
    | **Auth**       | POST   | `/auth/signup`                        |
    |                | POST   | `/auth/login`                         |
    | **Attendance** | POST   | `/attendance/mark`                    |
    |                | GET    | `/attendance/today/:id`               |
    | **Admin**      | GET    | `/admin/dashboard-stats`              |
    |                | GET    | `/admin/user-management`              |
    |                | GET    | `/admin/users/:id/attendance-history` |

Features ------------->

    - JWT-secured authentication
    - Password hashing with bcrypt
    - Role-based access (Admin / Staff)
    - Real-time face verification
    - Daily cron job marks absent users automatically


