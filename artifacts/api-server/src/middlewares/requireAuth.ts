import type { Request, Response, NextFunction } from "express";
import { supabaseAdmin } from "../lib/supabase";
import { verifyLocalToken } from "../lib/localAuth";

export interface AuthenticatedRequest extends Request {
  userId?: string;
  userEmail?: string;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid Authorization header" });
    return;
  }

  const token = authHeader.slice(7);

  if (supabaseAdmin) {
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
    if (!error && user) {
      req.userId = user.id;
      req.userEmail = user.email;
      next();
      return;
    }
  }

  const payload = verifyLocalToken(token);
  if (payload) {
    req.userId = String(payload.userId);
    req.userEmail = `${payload.username}@twixtor.app`;
    next();
    return;
  }

  res.status(401).json({ error: "Invalid or expired token" });
}
