import { type Request, type Response, type NextFunction } from "express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { supabaseAdmin } from "../lib/supabase";
import { verifyLocalToken } from "../lib/localAuth";

export interface AuthUser {
  id: number;
  username: string;
  role: "user" | "admin";
  verified: boolean;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

async function resolveUser(token: string): Promise<AuthUser | null> {
  if (supabaseAdmin) {
    try {
      const { data: { user: supaUser }, error } = await supabaseAdmin.auth.getUser(token);
      if (!error && supaUser) {
        const [user] = await db.select().from(usersTable).where(eq(usersTable.supabaseId, supaUser.id));
        if (user) return { id: user.id, username: user.username, role: user.role, verified: user.verified };
      }
    } catch {
      // fall through to local token check
    }
  }

  const payload = verifyLocalToken(token);
  if (payload) {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, payload.userId));
    if (user) return { id: user.id, username: user.username, role: user.role, verified: user.verified };
  }

  return null;
}

export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const token = authHeader.slice(7);
  try {
    const user = await resolveUser(token);
    if (!user) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    next();
    return;
  }

  const token = authHeader.slice(7);
  try {
    const user = await resolveUser(token);
    if (user) req.user = user;
  } catch {
    // ignore
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  next();
}

export function requireVerified(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  if (!req.user.verified) {
    res.status(403).json({ error: "Verification required" });
    return;
  }
  next();
}
