
# 🚀 EmployX – Employee Management System

A modern full-stack Employee Management System built to simplify employee record management with an interactive dashboard, analytics, and powerful employee management features.

## 📌 Project Overview

EmployX is a full-stack web application developed using React.js, Bootstrap 5, Java Spring Boot, and MySQL.

It allows users to efficiently manage employee information, track department details, analyze salary statistics, and visualize workforce data through interactive charts.

## ✨ Key Features

### 👨‍💼 Employee Management
- Add New Employees
- View Employee Details
- Update Employee Information
- Delete Employee Records
- Search Employees
- Filter by Department
- Sort by Salary
- Pagination

### 📊 Dashboard & Analytics
- Dashboard Statistics
- Department-wise Employee Count
- Salary Statistics
- Department-wise Pie Chart
- Employee Salary Bar Chart

### 📁 Data Management
- Export Employee Data to CSV
- REST API Integration
- MySQL Database Connectivity

## 🛠️ Technologies Used

### Frontend
- React.js
- Bootstrap 5
- HTML5
- CSS3
- JavaScript
- Recharts
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git & GitHub

## 📂 Project Architecture

```text
EmployX/
│
├── employee-management/
│   ├── src/
│   ├── pom.xml
│   └── README.md
│
└── employee-management-frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── README.md
```

## 🔗 Backend API Endpoints

Base URL: `http://localhost:8081/api/employees`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add employee |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## ⚙️ Installation & Setup

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/satya-mummadi-aug/EmployX-Management.git
```

### 2. Clone the Backend Repository

```bash
git clone https://github.com/satya-mummadi-aug/employee-management.git
```

### 3. Configure MySQL

- Start MySQL Server.
- Create database `employee_management`.
- Configure database username and password in `application.properties`.

### 4. Run Backend

Open the backend project in your IDE and run:

`EmployeeManagementApplication.java`

### 5. Run Frontend

Open the frontend folder in VS Code.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open in browser:

`http://localhost:5173`

## 👨‍💻 Developer

**Satyasaipavan Mummadi**

GitHub: [satya-mummadi-aug](https://github.com/satya-mummadi-aug)

## 📌 Project Status

Developed as a Full Stack Java Development Project.

---

⭐ If you like this project, don't forget to star the repository!
