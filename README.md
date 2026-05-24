# 🌌 Shine Group | Futuristic Full-Stack Platform

> **Empowering Education, Business & Security**

Shine Group is a premium, futuristic full-stack conglomerate portal engineered with a visually stunning, high-tech glassmorphic UI. The platform hosts three distinct enterprise divisions alongside a secure, real-time administrative command console connected to a Node.js/Express + MongoDB backend.

---

## 🚀 Live Visual Experience & Mockup

![Shine Group Platform Mockup](.system_generated/logs/shine_group_homepage_interface_1779577921550.png)
*(Note: If you have loaded the generated mockup image into your repository, it will display here. You can also drop your own hosted screenshot into this slot!)*

---

## 🛠️ The Tech Stack

| Frontend Core | Backend Engine | Database & Infrastructure |
| :--- | :--- | :--- |
| **React.js** (Vite Compiler) | **Node.js** | **MongoDB Atlas** (Cloud Database) |
| **Tailwind CSS** (v3.x Neon Theme) | **Express.js** | **Mongoose** (ODM) |
| **Framer Motion** (Spring Animations) | **JWT Authentication** | **Render Blueprints** (Orchestrated Deploy) |
| **Axios** (API Client) | **BcryptJS** (Password Hashing) | **Vercel** (Edge Static CDN) |
| **Lucide Icons** | **CORS & Dotenv** | **UptimeRobot** (Free Keep-Alive) |

---

## 🛡️ Key Features & Portal Divisions

### 1. 🎓 Shine Education Portal
* **Elite Academy Directory:** Highly detailed listings of specialized technology, cybersecurity, management, and aerospace institutes.
* **Intelligent Filter & Search:** Search academies dynamically by name/location, select specific courses, and filter by tuition budget limits in real time.
* **Admissions Intake Forms:** Submit student names, phone numbers, emails, college interest selections, and target messages securely to the database.

### 2. ☀️ Shine Ventures (Solar Solutions)
* **Interactive Subsidy Calculator:** Slider tool accepting custom kW load inputs to dynamically output required physical solar panel counts, gross cost, federal subsidies (30%), and estimated net cost.
* **Specification Matrix:** Clean grid displaying capacity, efficiencies, unit prices, government incentives, installation overheads, and long-term warranties across leading solar hardware brands.

### 3. 🛡️ Shine Security Services
* **Tactical Defense Showcase:** Professional catalog offering bodyguards escorts, perimeter guards, armed details, and crowd control setups.
* **Sentinel Billing Plans:** Toggle hourly/daily/custom quotes matrices for Sentinel Daily, Vanguard Weekly, and Citadel Enterprise programs.
* **Defense Booking Forms:** Log guard requirements, locations, intake constraints, and durations.

### 📊 4. Core Console (Admin Dashboard)
* **Real-time Analytics Feed:** Interactive counters presenting total, pending, and completed inquiries across all divisions.
* **Glowing SVG Weekly Trend Line:** Dynamic line chart drawn dynamically using database aggregates of form traffic for the last 7 days.
* **CRUD Inquiry Management:** View details, update statuses ("Mark Contacted"), and permanently delete database entries.
* **Database Backups:** Full-database export mechanism compiling inquiry records into single JSON downloads.

---

## 📂 Repository Structure

```
shine-group/
├── backend/
│   ├── config/db.js              # MongoDB connector using Mongoose
│   ├── controllers/              # Auth, inquiries, and stats controllers
│   ├── middleware/               # JWT validation guards
│   ├── models/                   # Schemas (Admin, Education, Ventures, Security)
│   ├── routes/                   # API routes (Auth, Inquiries, Stats)
│   ├── server.js                 # Express initializer & self-seeding routine
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/           # Frosted Navbar, Footer, ParticleBg, WhatsAppButton
│   │   ├── context/AuthContext   # Admin JWT session manager
│   │   ├── pages/                # Home, Education, Ventures, Security, Login, Admin
│   │   ├── utils/api.js          # Unified pre-configured Axios client
│   │   ├── App.jsx               # Router & layouts
│   │   └── main.jsx
│   ├── tailwind.config.js        # Futuristic visual extensions
│   └── package.json
└── render.yaml                   # Monorepo Blueprint Infrastructure-as-code
```

---

## 💻 Local Quickstart

### Prerequisites
* [Node.js](https://nodejs.org/) (v16+ recommended)
* Local MongoDB instance OR MongoDB Atlas connection string.

### Step 1: Boot the API Backend
1. Navigate to the `backend/` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` variables (A default `.env` fallback is configured automatically).
4. Launch the developer engine:
   ```bash
   npm run dev
   ```
   *Note: On launch, the server automatically seeds a default administrator account (`admin` / `admin123`) and 6 gorgeous test inquiries to populate the charts immediately!*

### Step 2: Boot the React Client
1. Navigate to the `frontend/` folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the Vite compiler:
   ```bash
   npm run dev
   ```
4. Open your browser to **[http://localhost:5173](http://localhost:5173)**!

---

## ☁️ Production Deployment

### Option A: One-Click Automated Render Blueprint (Recommended)
This repository includes a `render.yaml` file that allows Render to provision both services in one workflow:

1. Create a free database on **[MongoDB Atlas](https://www.mongodb.com/)**, allow network access from `0.0.0.0/0`, and copy your connection string.
2. Go to your **[Render Dashboard](https://render.com/)**, click **New + > Blueprint**.
3. Connect this Git repository.
4. Paste your copied connection string into the **`MONGO_URI`** variable prompt.
5. Click **Approve / Deploy**. Render will automatically configure, link, and compile both frontend and backend services!

### Option B: Manual Splits (Render API + Vercel Static)
1. **API Backend**: Deploy the `backend/` folder as a Render Node Web Service. Configure `MONGO_URI`, `JWT_SECRET`, and `PORT=5000` environment variables.
2. **Frontend UI**: Deploy the `frontend/` folder to Vercel (Root Directory: `frontend`, Framework Preset: `Vite`). Add the environment variable **`VITE_API_URL`** pointing to your live Render API URL ending in `/api`.

---

## 🔑 Administrative Defaults (Local/Test)
* **Terminal Portal**: [http://localhost:5173/login](http://localhost:5173/login)
* **Identifier (Username)**: `admin`
* **Cipher (Password)**: `admin123`

---

## 📄 License
This project is hosted under the MIT License. Feel free to copy, modify, and build upon this blueprint!
