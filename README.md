 <div align="center">
  <img src="docs/logo.jpeg" alt="Kobio ERP Logo" width="120" style="border-radius: 20px;"/>

  <h1>Kobio ERP</h1>

  <p><strong>A Modern, Full-Stack Enterprise Resource Planning Solution for Small and Medium-Sized Businesses</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Status-Production%20Ready-success" alt="Status" />
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License" />
    <img src="https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker&logoColor=white" alt="Docker" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>

  <p>
    A powerful and customizable ERP platform combining inventory management, sales, customer relationships, analytics, and business operations in one place.
  </p>
</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Customization and User Experience](#-customization-and-user-experience)
- [Technology Stack](#-technology-stack)
- [Getting Started (How to Run)](#-getting-started-how-to-run)
- [Project Structure](#-project-structure)
- [License](#-license)
- [Developer](#-developer)

---

## 📌 About the Project

**Kobio ERP** is a modern, full-stack Enterprise Resource Planning (ERP) application designed to simplify and centralize business operations for small and medium-sized enterprises (SMEs).

The platform provides an integrated environment for managing products, inventory, sales, orders, customers, and business analytics.

Unlike traditional ERP applications, Kobio focuses on a modern user experience, performance, data integrity, and flexibility.

### Key Highlights

- Modern Glassmorphism user interface.
- Fully asynchronous backend architecture.
- Real-time business analytics and dashboard.
- Integrated inventory and sales management.
- Secure JWT-based authentication.
- Customizable application branding and appearance.
- Responsive interface with smooth animations.
- Docker-based deployment.

---

## 📸 Screenshots

The following screenshots demonstrate the main modules and interface of Kobio ERP.

| Login Screen | Dashboard |
|:---:|:---:|
| ![Login](docs/login.png) | ![Dashboard](docs/dashboard.png) |
| *Customizable login interface with dynamic backgrounds.* | *Business overview with KPIs and revenue analytics.* |

| Inventory Management | Sales & Orders |
|:---:|:---:|
| ![Inventory](docs/inventory.png) | ![Sales](docs/sales.png) |
| *Product management, stock monitoring, and search.* | *Order creation and automated inventory updates.* |

| Customer Management | Settings & Customization |
|:---:|:---:|
| ![Customers](docs/customers.png) | ![Settings](docs/settings.png) |
| *Customer information and relationship management.* | *Application branding and appearance customization.* |

---

## 🚀 Features

### 1. Authentication and Security
- **JWT Authentication:** Secure token-based authentication.
- **Password Hashing:** Passwords are protected using bcrypt.
- **Protected Routes:** Restricts access to authenticated users.
- **API Authorization:** Automatically attaches authentication tokens to API requests.
- **Secure Password Management:** Supports password changes with current-password verification.

### 2. Dashboard and Analytics
- **Business KPIs:** Displays total revenue, active orders, products in stock, and active customers.
- **Revenue Analytics:** Interactive monthly revenue visualization using Recharts.
- **Dynamic Statistics:** Dashboard information is calculated using database queries.
- **Visual Interface:** Transparent cards and charts with Glassmorphism styling.

### 3. Inventory Management
- **Product CRUD:** Create, view, update, and delete products.
- **SKU Validation:** Prevents duplicate product identifiers.
- **Stock Monitoring:** Visual indicators highlight inventory levels.
- **Stock Alerts:** Identifies products with critically low stock.
- **Smart Search:** Search products by name or SKU.
- **Data Integrity:** Prevents deleting products referenced by previous orders (Foreign Key Constraint).

### 4. Sales and Order Management
- **Interactive Shopping Cart:** Add multiple products to a single order.
- **Quantity Management:** Increase or decrease product quantities.
- **Automatic Calculations:** Updates order totals dynamically.
- **Automatic Stock Deduction:** Updates inventory after successful sales.
- **Order History:** Displays order numbers, customers, dates, and total amounts.
- **Invoice Details Modal:** Provides detailed order information, including purchased products, quantities, and unit prices.

### 5. Customer Relationship Management (CRM)
- **Customer Directory:** Manage customer names, emails, phone numbers, and company information.
- **Customer CRUD:** Create, edit, view, and delete customer records.
- **Smart Search:** Find customers using names, email addresses, or company names.
- **Integrated Sales:** Associate customers with their orders.

---

## 🎨 Customization and User Experience

Kobio ERP is designed to provide a flexible and personalized user experience.

### Application Branding
- **Custom Application Name:** Replace the default application name with your business name.
- **Custom Logo:** Upload your own application logo (Base64).
- **Automatic Logo Fallback:** Displays the first letter of the application name when no logo is uploaded.

### Dynamic Backgrounds
- **Image Backgrounds:** Upload custom background images (Max 2MB for performance).
- **Video Backgrounds:** Use direct MP4 URLs for animated backgrounds.
- **Global Appearance:** Background customization applies to the login screen and the entire application interface.
- **Visual Overlay:** Dark overlays and blur effects maintain text readability over busy backgrounds.

### Global Search
Search across different application modules from a single search bar.
- **Products:** Search by product name or SKU.
- **Customers:** Search by customer name or email.
- **Orders:** Find orders using their ID (e.g., `#0001`).
- **Smart Navigation:** Automatically redirects users to the relevant module upon selection.

### Notification System
- Persistent notification center (stored in localStorage via Zustand).
- Unread notification counter badge.
- Activity notifications for important operations (Add, Edit, Delete, Sale).
- Mark notifications as read.
- Delete individual notifications or clear all.
- Animated success and error messages using Sonner toasts.

### Profile and Account Settings
- Update personal information (Name, Email).
- Change account password.
- Manage notification preferences.
- Customize application appearance.

---

## 🛠️ Technology Stack

### Backend

| Technology | Purpose |
|---|---|
| Python 3.11 | Programming language |
| FastAPI | Backend API framework |
| PostgreSQL 16 | Relational database |
| SQLAlchemy 2.0 | Asynchronous ORM |
| Alembic | Database migrations |
| Pydantic v2 | Data validation |
| Python-JOSE | JWT authentication |
| Passlib / Bcrypt | Password hashing |

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| TypeScript | Type-safe development |
| Vite | Development and build tooling |
| Tailwind CSS v4 | UI styling |
| Zustand | Global state management (Auth, Notifications, Settings) |
| TanStack Query | Server-state management and caching |
| Framer Motion | Animations and transitions |
| Recharts | Data visualization |
| Lucide React | Icon library |
| Sonner | Toast notifications |

### DevOps and Infrastructure
- Docker
- Docker Compose
- PostgreSQL
- Containerized application services

---

## 🚀 Getting Started (How to Run)

The easiest and most reliable way to run the entire Kobio ERP stack is using **Docker**. You do not need to install Python or Node.js on your computer.

### Prerequisites

Make sure you have the following installed:
- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Must be running in the background)

### Step 1: Clone the Repository

Open your terminal and clone the project:

```bash
git clone https://github.com/parwiz-abdulhameed/kobio-erp.git
cd kobio-erp
```

### Step 2: Navigate to the Project Directory

Make sure you are in the main project directory, where the `docker-compose.yml` file is located.

For example, on Windows PowerShell:

```powershell
cd C:\Users\Engin\Desktop\kobio-erp
```

### Step 3: Create the Environment File

Create your `.env` file by copying the example configuration:

```powershell
Copy-Item .env.example .env
```

### Step 4: Start Docker Containers

Build and start all application services in the background:

```powershell
docker compose up --build -d
```

Wait approximately 1–2 minutes for the containers to start.

### Step 5: Create the Database Tables (Important!)

**This step is essential. Without running database migrations, the application will not work correctly.**

Execute the following command to create and update the database tables:

```powershell
docker compose exec backend alembic upgrade head
```

If you see output similar to `Running upgrade ...`, the database migrations have been applied successfully.

### Step 6: Create Your Account

Open the FastAPI Swagger documentation in your browser:

**http://localhost:8000/docs**

1. Find and expand `POST /api/v1/auth/register`.
2. Click **Try it out**.
3. Enter your own account details in the JSON request body:

```json
{
  "email": "your-email@example.com",
  "full_name": "Your Name",
  "password": "YourSecurePassword"
}
```

4. Replace the example values with your own email address, full name, and password.
5. Click **Execute** to register your account.

If registration is successful, you should receive a **201 Created** response.

### Step 7: Access Kobio ERP

Open the application in your browser:

**http://localhost:5173**

Log in using the email address and password you created during registration.

You can now start using Kobio ERP!

---

## 📂 Project Structure

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Developer

**Parwiz Abdul Hameed**

Computer Engineer | Full-Stack Developer
