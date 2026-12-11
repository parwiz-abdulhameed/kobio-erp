<div align="center">
  <img src="docs/logo.png" alt="Kobio ERP Logo" width="120" height="120" style="border-radius: 24px; box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);"/>
  <h1>Kobio ERP</h1>
  <p><strong>The Ultimate Modern, Full-Stack ERP Solution for SMEs</strong></p>

  [![Status](https://img.shields.io/badge/Status-Production%20Ready-success)]()
  [![License](https://img.shields.io/badge/License-MIT-blue.svg)]()
  [![Docker](https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker&logoColor=white)]()
  
  <p>
    <img src="https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
  </p>
</div>

---

## 📖 Table of Contents
- [About The Project](#-about-the-project)
- [Screenshots](#-screenshots)
- [Deep Dive: Core Features & Capabilities](#-deep-dive-core-features--capabilities)
- [Deep Dive: Customization & UX](#-deep-dive-customization--ux)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Getting Started (Docker)](#-getting-started-docker)
- [Step-by-Step User Guide](#-step-by-step-user-guide)
- [License](#-license)

---

## 🎯 About The Project

**Kobio** is a comprehensive, high-performance Enterprise Resource Planning (ERP) system designed specifically for small and medium-sized enterprises (SMEs). 

Unlike traditional, clunky ERP systems that feel like they are stuck in the 2000s, Kobio focuses heavily on **User Experience (UX) and Data Integrity**. It features a stunning **Glassmorphism UI**, fluid Framer Motion animations, a fully asynchronous backend for lightning-fast performance, and a highly customizable interface. Businesses can completely brand the software as their own by changing the application name, uploading a custom logo, and setting dynamic backgrounds (images or videos).

---

## 📸 Screenshots

*(Note: Ensure you create a `docs/` folder in your root directory and place your screenshots there with these exact names)*

| Login Screen | Live Dashboard |
| :---: | :---: |
| ![Login](docs/login.png) | ![Dashboard](docs/dashboard.png) |
| *Glassmorphism UI with custom video background.* | *Real-time KPI cards and Recharts revenue graph.* |

| Inventory Management | Sales & Orders |
| :---: | :---: |
| ![Inventory](docs/inventory.png) | ![Sales](docs/sales.png) |
| *Full CRUD, stock alerts, and smart search.* | *Cart system with auto-stock deduction.* |

| Customers (CRM) | Branding & Customization |
| :---: | :---: |
| ![Customers](docs/customers.png) | ![Settings](docs/settings.png) |
| *Manage client relationships and details.* | *Change app name, logo, and dynamic backgrounds.* |

---

## ✨ Deep Dive: Core Features & Capabilities

Here is exactly what the system can do, down to the smallest detail:

### 🔐 1. Authentication & Security
- **JWT (JSON Web Tokens):** Secure, stateless session management.
- **Bcrypt Password Hashing:** Passwords are deeply encrypted before touching the database.
- **Protected Routes:** Users cannot access the Dashboard or APIs without a valid token.
- **Axios/Fetch Interceptors:** The frontend automatically attaches the Bearer token to every API request.

### 📊 2. Live Dashboard (Overview)
- **Real-Time KPIs:** Displays Total Revenue, Active Orders, Products in Stock, and Active Customers. Calculated dynamically from the database using SQLAlchemy aggregate functions.
- **Interactive Charts:** Built with `Recharts`, the Area Chart visualizes monthly revenue.
- **Glassmorphism Design:** Cards and charts have a transparent, blurred background (`backdrop-blur`), allowing the custom video/image background to shine through.

### 📦 3. Inventory Management (Products)
- **Full CRUD (Create, Read, Update, Delete):** Add new products, edit existing ones, or remove them.
- **Smart SKU Validation:** The backend ensures no two products have the same SKU.
- **Visual Stock Alerts:** Stock quantities are color-coded. Green for healthy stock (>5), Red for critical stock.
- **Data Integrity Protection (Foreign Key Constraint):** **You cannot delete a product if it has been used in a past order.** The system will throw a custom error: *"This product was used in past orders and cannot be deleted!"* This prevents accounting disasters.
- **Debounced Global Search:** Type in the search bar to instantly filter by Product Name or SKU.

### 🛒 4. Sales & Orders (The Heart of the ERP)
- **Interactive Cart System:** Select a customer from a dropdown, add multiple products, adjust quantities with `+` and `-` buttons, and see the total price calculate in real-time.
- **Automated Stock Deduction:** The moment a sale is completed, the backend automatically reduces the `stock_quantity` of the purchased products.
- **Order History:** A clean table showing Order ID, Customer, Date, and Total Amount.
- **Detailed Invoice Modal:** Click on any order ID (e.g., `#0001`) to open a beautiful receipt modal showing the exact items purchased, unit prices, quantities, and customer details.

### 👥 5. Customers (CRM)
- **Contact Directory:** Manage names, emails, phone numbers, and company names.
- **Full CRUD:** Add, edit, and delete customers.
- **Smart Search:** Instantly search by name, email, or company.

---

## 🎨 Deep Dive: Customization & UX

This is where Kobio truly shines. It is built to feel like a premium SaaS product.

### 🌟 1. Branding & Appearance (Settings)
- **Application Name:** Change "Kobio ERP" to your company name. The sidebar and login screen update instantly.
- **Custom Logo Upload:** Upload a custom logo (Base64 encoded). If no logo is uploaded, the system intelligently defaults to the **first letter of your App Name** inside a colored gradient box.
- **Dynamic Backgrounds:**
  - **Image Upload:** Upload a custom background image (Max 2MB for performance).
  - **Video URL:** Paste a direct `.mp4` link. The video loops infinitely in the background of the **entire application**, including the Login screen.
  - **Overlay Engine:** An automatic dark overlay with slight blur is applied over the background so text remains readable.

### 🔍 2. Global Smart Search Bar
- Located in the top header. 
- Search across the entire application simultaneously.
- **Products:** Type "Mac" to find MacBooks.
- **Customers:** Type "Ahmet" to find a customer.
- **Orders:** Type `#0001` or `1` to find a specific invoice.
- **Auto-Navigation:** If you are on the Dashboard and search for a product, it automatically navigates you to the Inventory page to show the result.

### 🔔 3. Notification System
- **Persistent Bell Icon:** Tracks your recent activities (Product Added, Customer Deleted, Sale Completed).
- **Unread Badge:** Shows a red dot with the exact number of unread notifications.
- **Notification Dropdown:** Hover or click the bell to see a list of recent events.
- **Control:** Mark all as read, delete individual notifications, or clear all.
- **Persistence:** Notifications are saved in `localStorage` via Zustand; they don't disappear when you refresh the page.
- **Toast Alerts:** Every action triggers a beautiful, animated toast notification (powered by `Sonner`) in the top right corner (Green for success, Red for errors).

### 🔐 4. Profile & Security Settings
- **Update Profile:** Change your full name and email address.
- **Change Password:** Securely update your password by providing your old password.
- **Toggle Notifications:** Enable/disable email notifications with a smooth toggle switch.

---

## 🧱 Tech Stack & Architecture

### **Backend (API & Database)**
- **Framework:** Python 3.11 + **FastAPI** (Fully Async).
- **Database:** **PostgreSQL 16** (Relational database).
- **ORM:** **SQLAlchemy 2.0** (Async engine).
- **Migrations:** **Alembic** (For version-controlling the database schema).
- **Validation:** **Pydantic v2** (Strict data validation).
- **Security:** `python-jose` (JWT), `passlib[bcrypt]` (Hashing), `email-validator`.

### **Frontend (User Interface)**
- **Core:** **React 19** + **TypeScript** + **Vite**.
- **Styling:** **Tailwind CSS v4** (Utility-first CSS).
- **State Management:** **Zustand** (Lightweight global state for Auth, Notifications, Search, and Settings).
- **Data Fetching:** **TanStack Query (React Query)** (Handles API caching, loading states, and background refetching).
- **Animations:** **Framer Motion** (Smooth page transitions, modal popups, and sidebar active states).
- **Charts:** **Recharts** (Responsive SVG charts).
- **Icons:** **Lucide React**.
- **UI Effects:** Glassmorphism (`backdrop-blur-md`, transparent backgrounds), fully responsive design.

### **DevOps**
- **Docker & Docker Compose:** The entire stack is containerized. You don't need to install Python or Node.js locally to run this.

---

## 🚀 Getting Started (Docker)

The easiest way to run the whole system.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/parwiz-abdulhameed/kobio-erp.git
   cd kobio-erp