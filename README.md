# 🏆 Player Management System (React + .NET Core API)

This is a full-stack Player Management System developed using:

- ⚙️ ASP.NET Core Web API (.NET 8) — for the backend
- 🌐 React — for the frontend UI

The system handles player registration - training management CRUD system with master-detail table using MSSQLLocalDB.

---

## 📁 Project Structure

```
Root
│
├── Backend           → ASP.NET Core Web API
└── frontend-react    → React frontend app
```

---

## ⚙️ Prerequisites

Make sure these are installed on your machine:

| Tool          | Required Version | Purpose                 |
|---------------|------------------|--------------------------|
| [.NET SDK](https://dotnet.microsoft.com/en-us/download) | .NET 8     | Backend API              |
| [Node.js](https://nodejs.org/)   |24.3 (LTS)       | Frontend React App       |
| [SQL Server LocalDB](https://learn.microsoft.com/en-us/sql/database-engine/configure-windows/sql-server-express-localdb) | Any compatible version | Database for backend     |

---

## 🚀 Getting Started

### ✅ 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd Player-Training-Management-React
```

---

### ✅ 2. Run the Backend API

```bash
cd Backend
dotnet restore
dotnet build
dotnet run
```

- The API will run at -
- Swagger : `http://localhost:5034/swagger`

---

### ✅ 3. Run the React Frontend

Open a new terminal:

```bash
cd frontend-react
npm install
npm start
```

- App will be served at `http://localhost:5173/`

---

## 🔄 Frontend-Backend Connection

Ensure your React frontend points to the correct API URL:

```js
// Example file: frontend-react/src/api.js
const API_BASE_URL = "http://localhost:5034/api/Players"; // Adjust if needed
```

---

## 📷 Features

- ✅ Player registration & info management
- ✅ Training assignments
- ✅ Master Detail CRUD
- ✅ Uses of 6 different Data types including image
- ✅ Responsive UI built with React
- ✅ RESTful API with Entity Framework Core

---

## 📌 Notes

- Make sure CORS is properly configured in the API for local frontend development.
- If using SQL Server, check your connection string inside `appsettings.json`.

---

## 🧑‍💻 Author

- Developed by [Fahim Bin Feroz]
- GitHub: [Fahim Bin Feroz](https://github.com/fahim-bin-feroz)

---

## 📝 License

This project is licensed under the MIT License.
