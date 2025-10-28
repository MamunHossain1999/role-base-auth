
import { Request, Response, NextFunction } from "express";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err.stack || err); // console log

  const status = err.status || 500; // status code
  const message = err.message || "Something went wrong";

  res.status(status).json({
    success: false,
    message,
  });
};
