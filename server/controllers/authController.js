import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

function userPayload(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ message: "Name, valid email and password (at least 8 characters) are required" });
    }
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    const user = await User.create({
      name: name.trim(), email: normalizedEmail,
      password: await bcrypt.hash(password, 12), role: "customer"
    });
    res.status(201).json({ token: generateToken(user), user: userPayload(user) });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (req.path.includes("admin") && user.role !== "admin") {
      return res.status(403).json({ message: "This account is not an administrator" });
    }
    if (!req.path.includes("admin") && user.role !== "customer") {
      return res.status(403).json({ message: "Please use the admin login" });
    }
    res.json({ token: generateToken(user), user: userPayload(user) });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
}

export async function me(req, res) {
  res.json({ user: userPayload(req.user) });
}
