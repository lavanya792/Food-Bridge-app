# 🌿 FoodBridge

> **Connecting communities in need with NGOs that care — one food request at a time.**

[![Live App](https://img.shields.io/badge/Live%20App-n--one--tawny.vercel.app-10b981?style=for-the-badge&logo=vercel)](https://n-one-tawny.vercel.app)
[![Frontend](https://img.shields.io/badge/Frontend-React-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![Backend](https://img.shields.io/badge/Backend-Azure%20Functions-0078d4?style=for-the-badge&logo=microsoftazure)](https://azure.microsoft.com/en-us/products/functions)
[![Deployment](https://img.shields.io/badge/Hosting-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com)

---

## 📌 What is FoodBridge?

FoodBridge is a full-stack, cloud-based food request platform that bridges the gap between individuals or communities facing food insecurity and NGOs ready to help. Requesters can submit food needs in seconds, and NGOs can review, accept, track, and fulfill those requests — all in one clean, real-time dashboard.

---

## 🚀 Live Demo

🌐 **[https://n-one-tawny.vercel.app](https://n-one-tawny.vercel.app)**

---

## ✨ Features

### 🙋 Requester Portal
- Submit food requests with name, location, quantity, category, and urgency level
- Add contact details and special notes (dietary needs, pickup time, etc.)
- Track the real-time status of all submitted requests
- See NGO responses and notes directly on the request card

### 🏢 NGO / Accepter Dashboard
- View all incoming food requests in a clean admin panel
- Filter by status: Pending, Accepted, In Transit, Completed, Rejected
- Search requests by name, location, or contact
- Take action on any request — accept, mark in transit, complete, or reject
- Add custom notes back to the requester
- Delete resolved or invalid requests
- Live stats overview (Total, Pending, Accepted, Completed)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Backend | Azure Functions (Node.js) |
| Frontend Hosting | Vercel |
| Backend Hosting | Azure App Service |
| Architecture | Serverless |
| Styling | Inline React styles + Google Fonts |

---

## 📁 Project Structure

```
foodbridge/
├── frontend/               # React app (deployed to Vercel)
│   ├── src/
│   │   └── App.jsx         # Full app — RoleSelect, RequesterPortal, NGOPortal
│   └── package.json
│
└── backend/                # Azure Functions
    └── src/
        └── functions/
            └── addFood.js  # All API routes (addFood, getFood, updateFood, deleteFood)
```

---

## 🔌 API Endpoints

Base URL: `https://foodapp-lavanya123-edbwb2che2bdh7hc.southeastasia-01.azurewebsites.net/api`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/addFood` | Submit a new food request |
| `GET` | `/getFood` | Get all requests (supports filters & pagination) |
| `GET` | `/getFood/:id` | Get a single request by ID |
| `PUT` | `/updateFood/:id` | Update status or add NGO note |
| `DELETE` | `/deleteFood/:id` | Delete a specific request |
| `DELETE` | `/clearFood` | Clear all requests (admin) |
| `GET` | `/stats` | Get summary stats |

### Query Parameters for `GET /getFood`

| Param | Example | Description |
|---|---|---|
| `status` | `?status=Pending` | Filter by status |
| `priority` | `?priority=Urgent` | Filter by priority |
| `search` | `?search=rice` | Search by name/location/contact |
| `page` | `?page=1` | Pagination |
| `limit` | `?limit=20` | Results per page (max 100) |

---

## ⚙️ Running Locally

### Prerequisites
- Node.js 18+
- Azure Functions Core Tools (`npm install -g azure-functions-core-tools@4`)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
func start
```

Update `API_BASE` in `App.jsx` to `http://localhost:7071/api` for local development.

---

## 🗺 Roadmap

- [ ] Persistent database (Azure Cosmos DB)
- [ ] Authentication for NGO portal
- [ ] Email/SMS notifications on status change
- [ ] Map view for nearby requests
- [ ] Multi-language support

---

## ⚠️ Known Limitations

- **In-memory storage** — backend data resets on every deployment or Azure cold start. A production version should use CosmosDB or Azure SQL for persistence.
- **No authentication** — the NGO portal is currently open access. Login/auth is planned.

---

## 👩‍💻 Author

Built with ❤️ as a full-stack cloud project.

---

## 📄 License

MIT — free to use, modify, and distribute.
