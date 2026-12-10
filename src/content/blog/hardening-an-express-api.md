---
title: "Hardening an Express API: the middleware I put in front of every route"
description: "JWT auth, role checks, input validation, Helmet and rate limiting — the layers that protect FinSight's finance API, and why each one is there."
date: "2026-09-14"
category: "Full Stack"
tags: ["Node.js", "Express", "Security", "JWT"]
---

FinSight stores people's income, expenses, investments and bills. That's sensitive data, so the API can't rely on the frontend behaving. Every request is treated as hostile until a stack of small middleware functions says otherwise.

Here is the order I use, and what each layer is responsible for.

## 1. Security headers with Helmet

The cheapest win. `helmet()` sets sensible HTTP headers — no MIME sniffing, frame protection, a stricter referrer policy — before any of my code runs.

```js
import helmet from "helmet";
app.use(helmet());
```

## 2. Rate limiting

Login and registration are the obvious brute-force targets, so they get a tighter limit than the rest of the API.

```js
import rateLimit from "express-rate-limit";

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });
app.use("/api/auth", authLimiter);
```

## 3. Validate the body before touching the database

`express-validator` rejects malformed input at the edge, so controllers can assume the shape of their data.

```js
import { body, validationResult } from "express-validator";

export const validateExpense = [
  body("amount").isFloat({ gt: 0 }),
  body("category").isString().trim().notEmpty(),
  body("date").isISO8601(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];
```

## 4. Authenticate with JWT

Passwords are hashed with bcrypt on registration. On login the API signs a JWT, and a `protect` middleware verifies it on every private route and attaches the user to the request.

```js
export function protect(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not authorised" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Token invalid or expired" });
  }
}
```

## 5. Authorise by role

Authentication answers *who are you?*; authorisation answers *are you allowed to do this?* FinSight has `user` and `admin` roles, and admin routes are gated by a tiny higher-order middleware:

```js
export const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: "Forbidden" });

router.get("/admin/users", protect, allow("admin"), listUsers);
```

## 6. Scope every query to the caller

The last layer lives in the controllers: every query filters by `req.user.id`. Even a valid token can only ever read its own transactions.

## Why layers?

Each piece is small and boring on its own. Together they mean a single forgotten check doesn't expose anything — the request has to get past every layer first. That's the property I want from any API that handles real people's data.
