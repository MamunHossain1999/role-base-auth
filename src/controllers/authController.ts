// src/controllers/auth.controller.ts
import { Request, Response } from "express";
import crypto from "crypto";  
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserModel from "../models/User";
import { registerValidationSchema } from "../validation/register.validation";
import { loginValidationSchema } from "../validation/login.validation";



// JWT Token generators
const generateAccessToken = (user: any) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.ACCESS_SECRET as string, { expiresIn: "15m" });
};

// Refresh Token generator
const generateRefreshToken = (user: any) => {
  return jwt.sign({ id: user._id }, process.env.REFRESH_SECRET as string, { expiresIn: "7d" });
};

// Registration
export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerValidationSchema.parse(req.body);
    const { name, email, password, role } = validatedData;
    const hashed = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ name, email, password: hashed, role });
    res.json({ message: "User registered", user });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Login
export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginValidationSchema.parse(req.body);
    const { email, password } = validatedData;
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

      res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, sameSite: "strict", maxAge: 7*24*60*60*1000 });
    res.json({ accessToken, role: user.role, message: "Login successful" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Logout
export const logout = (req: Request, res: Response) => {
  try {
    // Refresh token cookie clear
    res.clearCookie("refreshToken", { httpOnly: true, secure: false, sameSite: "strict" });
    res.status(200).json({ message: "Logout successful" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Refresh Token
export const refreshToken = (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_SECRET as string) as any;
    const accessToken = jwt.sign({ id: decoded.id, role: decoded.role }, process.env.ACCESS_SECRET as string, { expiresIn: "15m" });
    res.json({ accessToken });
  } catch {
    res.status(401).json({ message: "Invalid Refresh Token" });
  }
};



// Request password reset (send token)
export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Random token generate
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.passwordResetToken = resetToken;
    user.passwordResetExpires = new Date(Date.now() + 3600000);

    await user.save();

    res.json({ message: "Password reset link sent to email", resetToken });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

//Reset password
export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, newPassword } = req.body;
    const user = await UserModel.findOne({ 
      passwordResetToken: token, 
      passwordResetExpires: { $gt: new Date() } 
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.password = await bcrypt.hash(newPassword, 10);
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.json({ message: "Password has been reset successfully" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};


// View profile
export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = await UserModel.findById(req.user?.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

//  Update profile (name, email)
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const user = await UserModel.findById(req.user?.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name) user.name = name;

    if (email && email !== user.email) {
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) return res.status(400).json({ message: "Email already in use" });
      user.email = email;
    }

    await user.save();

    const { password, ...userData } = user.toObject();
    res.json({ message: "Profile updated successfully", user: userData });
  } catch (err: any) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

