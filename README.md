# Task Manager Project

A full-stack **Task Manager application** for creating, managing, and updating tasks with priorities and statuses. The project is built with a focus on **dynamic UI design and reusable components**.

---

## 📌 Overview

This application allows users to:
- Create tasks
- Assign priority levels
- Track task status
- Update and manage tasks

The system is designed to stay simple, clear, and flexible across both frontend and backend.

---

## 🖥️ Frontend (Angular)

The frontend is built using a **data-driven approach inspired by reusable UI patterns**, where components are controlled through configuration instead of hardcoded logic.

### 🔁 Shared Form
A reusable form component used for:
- Creating different types of entities
- Updating existing data
- Dynamically rendering fields based on configuration

The form is designed to be flexible and reusable across different screens.

---

### 📊 Shared Table
A dynamic table component that supports:
- Configurable columns
- Custom row actions (edit, delete, status update)
- Reusable structure for different datasets

The table is designed to display and manage data in a consistent way across the application.

---

## ⚙️ Backend (.NET Core 10)

The backend is a simple **Task Manager API** built using **.NET Core 10**.

### 📌 Features
- Create tasks
- Retrieve all tasks
- Update tasks
- Change task status
- Manage task priority

### 📂 Task Structure
Each task includes:
- Title
- Description (optional)
- Priority (Low / Medium / High)
- Status (Pending / In Progress / Completed)

The backend is kept straightforward and focused on clear API functionality.

---

## 🗄️ Database (SQL)

The project uses **SQL Server** to store and manage task data.

Tables are designed to support:
- Task storage
- Status tracking
- Priority management

---

## 🧩 Design Approach

- Reusable Angular components (Shared Form & Shared Table)
- Data-driven UI configuration
- Simple and direct backend API design
- Clear separation between frontend and backend logic

---

## 🛠️ Tech Stack

- Frontend: Angular  
- Backend: .NET Core 10  
- Database: SQL Server
