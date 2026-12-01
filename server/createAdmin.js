import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const email = "admin@solestyle.local";
const password = "Admin@12345";

try {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Create server/.env using .env.example.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  const hashedPassword = await bcrypt.hash(password, 12);
  const admin = await User.findOne({ email });

  if (admin) {
    admin.name = "SoleStyle Admin";
    admin.password = hashedPassword;
    admin.role = "admin";
    await admin.save();
    console.log("Existing account updated as admin.");
  } else {
    await User.create({
      name: "SoleStyle Admin",
      email,
      password: hashedPassword,
      role: "admin"
    });
    console.log("New admin account created.");
  }

  console.log("Admin email:", email);
  console.log("Admin password:", password);
} catch (error) {
  console.error("Admin setup failed:", error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
