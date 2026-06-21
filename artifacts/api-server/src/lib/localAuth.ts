import jwt from "jsonwebtoken";

const SECRET = process.env.SESSION_SECRET || "twixtor-local-dev-secret";

export interface LocalTokenPayload {
  userId: number;
  username: string;
  role: string;
}

export function signLocalToken(payload: LocalTokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: "30d" });
}

export function verifyLocalToken(token: string): LocalTokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as LocalTokenPayload;
  } catch {
    return null;
  }
}
