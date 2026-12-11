# Kobio ERP

> A modern, full-stack ERP solution for SMEs, built with FastAPI, React, and PostgreSQL.

![status](https://img.shields.io/badge/status-completed-success)
![python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)
![fastapi](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![react](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![typescript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![tailwind](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![postgresql](https://img.shields.io/badge/PostgreSQL-316192?logo=postgresql&logoColor=white)
![docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

## 🎯 What is Kobio?

Kobio is a comprehensive ERP system designed to help small and medium businesses manage their operations efficiently. It features a modern, animated dark-mode UI, role-based access, and a high-performance async backend.

## ✨ Features

- **Dashboard:** Live KPI cards and interactive revenue charts (Recharts).
- **Inventory Management:** Full CRUD operations, stock tracking, and foreign key protection.
- **CRM:** Customer and contact management.
- **Sales & Orders:** Create orders, calculate totals, and automatically deduct stock from inventory.
- **Auth:** Secure JWT-based authentication with bcrypt password hashing.

## 🚀 Quick Start (Docker)

The easiest way to run Kobio is using Docker. You need Docker and Docker Compose installed.

1. Clone the repository:
   ```bash
   git clone https://github.com/parwiz-abdulhameed/kobio-erp.git
   cd kobio-erp