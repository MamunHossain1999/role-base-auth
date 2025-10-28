import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../models/User";

declare module "express-serve-static-core" {
  interface Request {
    user?: IUser | any; 
  }
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload | string | any;
    }
  }
}