# Smart Toll Tax System — Backend Server

> Cloud-based REST API powering a BLE-based intelligent toll collection system. Built as part of published research comparing BLE against India's FASTag (passive RFID) system.

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Render](https://img.shields.io/badge/Deployed_on-Render-46E3B7?style=for-the-badge)](https://render.com/)

---

## The Problem

India's FASTag system (used by 50M+ vehicles) uses passive RFID which has documented failure modes:
- **3–8% scan failure rate** due to windshield tinting, dirt, or misplacement
- **No lane-level accuracy** — vehicles in adjacent lanes get incorrectly charged
- **No automatic hometown exemption** — local residents must call helplines for exemptions
- **No in-system dispute resolution** — 63% of complaints take 18+ days to resolve via phone

This server is the cloud brain of a system that fixes all four problems using Bluetooth Low Energy (BLE) on ESP32 microcontrollers.

---

## System Architecture

```
[ESP32 BLE Scanner at Toll Gate]
        │  WiFi / HTTP
        ▼
[This Server — Node.js / Express]
        │
        ├── MongoDB Atlas (6 collections)
        ├── JWT Auth (Admin + Vehicle Owner roles)
        └── Haversine-based hometown exemption logic
        │
        ├──▶ [Admin Dashboard]  toll-tax-dashboard-admin
        └──▶ [User Dashboard]   toll-tax-dashboard-user
```

---

## Key Features

### 5-Scenario Toll Decision Engine
When an ESP32 scanner detects a vehicle via BLE and sends the vehicle ID to this server, the server runs a sequential 5-step decision:

| Step | Condition | Result |
|------|-----------|--------|
| 1 | Vehicle ID not in database | Flag as unregistered |
| 2 | BLE tag marked inactive | Flag as deactivated |
| 3 | Home address within 20km of gate | Grant hometown exemption (Haversine formula) |
| 4 | Wallet balance insufficient | Flag, do not charge |
| 5 | All checks pass | Deduct toll, log transaction |

### Validated Performance (500+ hardware trials)
- **842ms** average end-to-end processing time (detection → server response)
- **94.3%** lane detection accuracy
- **Zero** duplicate charges across all trials
- Handles **10 simultaneous toll gantries** at 0% error rate

### Role-Based Access Control
- Admin routes: vehicle registration, device management, dispute resolution
- Vehicle owner routes: balance top-up, transaction history, dispute submission
- All mutation endpoints protected with JWT

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (role-based: admin / vehicle owner) |
| Deployment | Render.com (auto-deploy from GitHub) |
| DB Hosting | MongoDB Atlas |

---

## Database Collections

```
Vehicle       — plate number, owner, home address coordinates
VehicleIot    — BLE device ID (tagId), wallet balance, active status
TollBooth     — gate ID, location coordinates, toll amount
Transaction   — every toll event with result and dispute status
Recharge      — wallet top-up history
Dispute       — owner-submitted disputes with admin resolution notes
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/toll/process` | ESP32 scanner | Run 5-step toll decision for a detected vehicle |
| POST | `/api/vehicles/register` | Admin | Register a new vehicle with home coordinates |
| POST | `/api/devices/assign` | Admin | Link BLE tag to a registered vehicle |
| POST | `/api/wallet/recharge` | Owner | Add balance to vehicle wallet |
| GET | `/api/transactions/:vehicleId` | Owner/Admin | Fetch toll history |
| POST | `/api/disputes/submit` | Owner | Flag a transaction as incorrect |
| PATCH | `/api/disputes/:id/resolve` | Admin | Resolve or deny a dispute with notes |
| GET | `/api/tollbooths` | Admin | List all registered toll gates |

---

## Local Setup

```bash
git clone https://github.com/kislayrajj/toll-tax-server.git
cd toll-tax-server
npm install
```

Create a `.env` file (see `.env.example`):

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

```bash
npm run dev
```

Server runs at `http://localhost:5000`

---

## Related Repositories

| Repo | Description |
|------|-------------|
| [toll-tax-dashboard-admin](https://github.com/kislayrajj/toll-tax-dashboard-admin) | React admin dashboard — vehicle management, disputes, live transactions |
| [toll-tax-dashboard-user](https://github.com/kislayrajj/toll-tax-dashboard-user) | React vehicle owner dashboard — balance, history, dispute submission |

## Research Paper

This project is documented in a 9-page research paper with empirical evaluation across 500+ hardware trials:

**"Smart Toll Tax System Using Bluetooth Low Energy and a Cloud-Based Web Application: Design, Implementation, and Evaluation"**
— Kislay Raj, Chandigarh University (2025) | Plagiarism score: 2%

---

## Author

**Kislay Raj** — [LinkedIn](https://www.linkedin.com/in/kislay-raj-b462502a6/) · [Portfolio](https://portfolio-w-react.vercel.app/) · [GitHub](https://github.com/kislayrajj)
