# 🚀 Simple To-Do List REST API

A lightweight, beginner-friendly backend API built with **Node.js** and **Express.js**. This project implements full **CRUD** (Create, Read, Update, Delete) functionality to manage a to-do list using JSON data in memory.

---

## 🛠️ Tech Stack

* **Runtime Environment:** Node.js
* **Web Framework:** Express.js
* **Data Format:** JSON
* **Development Tool:** Nodemon (for automatic server restarts)

---

## 🎯 Features & API Endpoints

The server listens on `http://localhost:3000` and supports the following endpoints:

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| **`GET`** | `/api/todos` | **Read:** Fetch all to-do items |
| **`POST`** | `/api/todos` | **Create:** Add a new to-do item |
| **`PUT`** | `/api/todos/:id` | **Update:** Toggle the completion status of a task |
| **`DELETE`** | `/api/todos/:id` | **Delete:** Remove a specific task by its ID |

---

## 🚀 How to Setup and Run Locally

### 1. Clone or download this project
Ensure you are inside the project directory in your terminal.

### 2. Install dependencies
Run the following command to download Express and other required packages:
```bash
npm install
