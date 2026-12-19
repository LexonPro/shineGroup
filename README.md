# Shine Group | Corporate Full-Stack Platform

> **Empowering Education, Ventures & Security**

Shine Group is a full-stack corporate web platform featuring three public divisions (**Shine Group of Education**, **Shine Ventures**, and **Shine Secure Security Service**) and a hardened, role-based **Admin Panel** powered by Node.js/Express, MongoDB/Mongoose, and React/Vite.

---

## Tech Stack

| Frontend | Backend | Database & Security |
| :--- | :--- | :--- |
| React 19 (Vite 8) | Node.js + Express 4 | MongoDB + Mongoose 9 (`sanitizeFilter`, `strictQuery`) |
| Tailwind CSS 3 | HttpOnly JWT Cookies (`HS256`) | `bcryptjs` password hashing (cost 12) |
| Framer Motion | Role-Based Access Control (`superadmin`, `admin`) | `helmet`, strict CORS, CSRF guard, `express-rate-limit` |
| Axios (`withCredentials`) | Input validation & XSS/NoSQL sanitization | Account lockout & `tokenVersion` session revocation |

---

## Access Model

- **Public Pages (No Authentication Required):** `/`, `/education`, `/ventures`, `/security`, `/privacy`, `/terms`, and public inquiry submission endpoints (`POST /api/inquiries/{education,ventures,security}`).
- **Hidden Admin Portal (Auth + RBAC Required):** Not linked in public navigation or footer and marked `noindex, nofollow`. Paths default to:
  - Sign-In: `/portal-access` (configurable via `VITE_ADMIN_LOGIN_PATH`)
  - Console: `/portal-console` (configurable via `VITE_ADMIN_DASHBOARD_PATH`)
- **Roles:**
  - `admin`: View/search/export inquiries, mark inquiries contacted, delete inquiries, view stats, change own password, revoke own sessions, view admin directory, and **create new `admin` accounts**.
  - `superadmin`: Everything `admin` can do, plus create `superadmin` accounts and activate, deactivate, or delete other administrator accounts (with safeguards preventing self-deletion or removing the last active `superadmin`).

---

## Repository Structure

```text
shineGroup/
├── backend/
│   ├── config/          # Strict env validation (env.js) & hardened Mongoose setup (db.js)
│   ├── controllers/     # Auth/RBAC, inquiries, and aggregated stats controllers
│   ├── middleware/      # Auth/RBAC, CSRF, sanitizer, validation, rate limits, error handler
│   ├── models/          # Admin, EducationInquiry, VenturesInquiry, SecurityInquiry schemas
│   ├── routes/          # /api/auth, /api/inquiries, /api/stats
│   ├── scripts/         # CLI admin bootstrap script (createAdmin.js)
│   ├── tests/           # Security unit & integration tests (node:test)
│   ├── utils/           # Input/XSS/NoSQL sanitization & password policy helpers
│   ├── .env.example     # Safe environment variable template
│   └── server.js        # Hardened Express entrypoint & graceful shutdown
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, ProtectedRoute, NoIndex, BackendStatus, WhatsAppButton
│   │   ├── context/     # Cookie-backed AuthContext
│   │   ├── pages/       # Home, Education, Ventures, Security, Login, AdminDashboard, Legal, NotFound
│   │   └── utils/       # Axios API client & configurable admin route helpers
│   ├── .env.example
│   └── vite.config.js
└── render.yaml          # Hardened Render deployment blueprint
```

---

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env`:
- Generate a strong `JWT_SECRET`:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
  ```
- Set `MONGO_URI` and `CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`.
- Bootstrap your first `superadmin` securely via CLI (no hardcoded defaults exist):
  ```bash
  npm run create-admin -- --role=superadmin
  ```
- Start in dev mode (Node native watch mode):
  ```bash
  npm run dev
  ```
- Run security tests:
  ```bash
  npm test
  ```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## Security & Production Deployment Notes

1. **Secrets & Environment:** Never commit `.env` files. If secrets were previously committed in Git history, **rotate `JWT_SECRET`, database credentials, and admin passwords immediately**, and consider purging old blobs with `git filter-repo` before force-pushing (coordinate with all collaborators).
2. **Database Least Privilege:** In MongoDB Atlas, create a dedicated database user scoped only to your application database (`readWrite`). Restrict Network Access to your hosting provider's outbound IP ranges whenever your plan provides static IPs rather than leaving `0.0.0.0/0` open indefinitely.
3. **Cookies & Cross-Origin Hosting:** On Render/Vercel with different parent domains, set `COOKIE_SAMESITE=none` and exact HTTPS `CORS_ORIGINS`. Note that Safari may block third-party cookies across unrelated domains; for full cross-browser cookie support, host frontend and API under the same parent domain (e.g. `example.com` + `api.example.com` with `COOKIE_DOMAIN=.example.com` and `COOKIE_SAMESITE=lax`) or proxy `/api/*` through your frontend edge host.
4. **Admin Routes:** Set custom private paths via `VITE_ADMIN_LOGIN_PATH` and `VITE_ADMIN_DASHBOARD_PATH` during the frontend build. Remember that route obscurity is defense-in-depth—real protection comes from authentication, RBAC, CSRF protection, rate limiting, and strong passwords.

---

## License

MIT License
