import type { NextFunction, Request, Response } from "express";

const LOGIN_FAILURES = 8;
const LOGIN_BLOCK_MS = 20_000;
const PUBLIC_LIMIT = 5;
const PUBLIC_WINDOW_MS = 10 * 60 * 1000;

type LoginState = { failures: number; blockedUntil: number };

const loginStates = new Map<string, LoginState>();
const postHits = new Map<string, number[]>();

export function clientKey(req: Request) {
  return req.ip || req.socket.remoteAddress || "unknown";
}

export function loginBlocked(req: Request) {
  const state = loginStates.get(clientKey(req));
  if (!state?.blockedUntil) return false;
  if (state.blockedUntil > Date.now()) return true;
  loginStates.delete(clientKey(req));
  return false;
}

export function noteLoginFailure(req: Request) {
  const key = clientKey(req);
  const state = loginStates.get(key) || { failures: 0, blockedUntil: 0 };
  state.failures += 1;
  if (state.failures >= LOGIN_FAILURES) {
    state.failures = 0;
    state.blockedUntil = Date.now() + LOGIN_BLOCK_MS;
  }
  loginStates.set(key, state);
}

export function clearLoginFailures(req: Request) {
  loginStates.delete(clientKey(req));
}

export function limitPublicPosts(name: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${name}:${clientKey(req)}`;
    const now = Date.now();
    const recent = (postHits.get(key) || []).filter((time) => now - time < PUBLIC_WINDOW_MS);
    if (recent.length >= PUBLIC_LIMIT) {
      res.status(429).json({ message: "Trop de tentatives. Réessayez plus tard." });
      return;
    }
    recent.push(now);
    postHits.set(key, recent);
    next();
  };
}
