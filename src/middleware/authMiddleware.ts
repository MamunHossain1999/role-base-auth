import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// token Verification Middleware
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }
// console.log("Authorization header:", req.headers.authorization);
// console.log("Token:", token);

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET as string) as { id: string; role: string };
    req.user = decoded;
        
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid Token" });
  }
};

// role-based Authorization Middleware
export const verifyRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as { id: string; role: string } | undefined;
    if (!user || !roles.includes(user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};
