// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import prisma from "../prismaClient.js";

// const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// class AuthService {
//   static async signup(name, email, password, role = "STAFF") {
//     const existingUser = await prisma.user.findUnique({ where: { email } });
//     if (existingUser) throw new Error("Email already registered");

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await prisma.user.create({
//       data: { name, email, password: hashedPassword, role },
//     });

//     return user;
//   }

//   static async login(email, password) {
//   const user = await prisma.user.findUnique({ where: { email } });
//   if (!user) throw new Error("Invalid email or password");

//   console.log("Login attempt:", { email, password });
//     console.log("User from DB:", user);
//     console.log("Stored hash:", user?.password);

//     const isMatch = await bcrypt.compare(password, user.password);
//     console.log("Password match result:", isMatch);
//       if (!isMatch) throw new Error("Invalid email or password");

//       const token = jwt.sign(
//         { id: user.id, email: user.email, role: user.role },
//         process.env.JWT_SECRET,   // ✅ make sure this is set
//         { expiresIn: "1d" }
//       );

//       return { user, token };
//     }

// }

// export default AuthService;
