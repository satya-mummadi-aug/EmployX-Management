
# Employee Management System

A full-stack web application to manage employee records using React, Bootstrap, Spring Boot, and MySQL.

## Technologies Used

### Frontend
- React.js
- Bootstrap 5
- HTML
- CSS
- JavaScript
- Recharts

### Backend
- Java
- Spring Boot
- Spring Data JPA
- REST API

### Database
- MySQL

## Features

- Add Employee
- View Employee Details
- Update Employee
- Delete Employee
- Search Employees
- Filter by Department
- Sort by Salary
- Pagination
- Export Employee Data to CSV
- Dashboard Statistics
- Department-wise Employee Count
- Salary Statistics
- Department-wise Pie Chart
- Employee Salary Bar Chart

## Backend API

Base URL: `http://localhost:8081/api/employees`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add employee |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## How to Run

### Backend
1. Open the Spring Boot project.
2. Configure MySQL in `application.properties`.
3. Create database `employee_management`.
4. Run `EmployeeManagementApplication.java`.

### Frontend
1. Open the frontend folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:5173`.

## Developer

Satyasaipavan Mummadi
