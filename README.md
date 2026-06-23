# Farmelle 🌟

Welcome to the **Farmelle** repository. This is a luxury headless e-commerce project built with a decoupled architecture. 

## 🏗️ Architecture
- **Frontend:** React SPA built with Vite, Tailwind CSS, Framer Motion, and Zustand.
- **Backend:** Laravel providing a robust RESTful API with SQLite database, Eloquent, and Laravel Sanctum for authentication.

## 🚀 Getting Started (Developer Onboarding)

If you have just cloned this repository, please follow the steps below to run both the frontend and backend environments locally.

### 1. Backend Setup (Laravel)
Open a terminal and navigate to the backend directory:
```bash
cd farmelle-laravel-backend
```

Run the following commands to install dependencies and set up the database:
```bash
# Install PHP dependencies
composer install

# Copy the environment variables file
cp .env.example .env

# Generate application key
php artisan key:generate

# Run database migrations (SQLite is used by default)
php artisan migrate

# Start the Laravel development server
php artisan serve
```
The backend API will now be running at `http://127.0.0.1:8000`.

### 2. Frontend Setup (React/Vite)
Open a new terminal window and navigate to the frontend directory:
```bash
cd farmelle-react-frontend
```

Run the following commands:
```bash
# Install Node.js dependencies
npm install

# Start the React Vite development server
npm run dev
```
The frontend will now be running, typically at `http://localhost:5173`.

## 📂 Important Documentation
Please make sure to read the following documents to understand the current progress and project architecture:
1. **[HANDOVER.md](./HANDOVER.md)**: Contains a summary of what has been accomplished so far and the immediate next steps you should take.
2. **[FARMELLE_PROJECT_PLAN.md](./FARMELLE_PROJECT_PLAN.md)**: Contains the comprehensive architecture, sitemap, database structures, and UI/UX directions.

## 🎯 Next Tasks (Phase 3)
- Connect the Shop (`/shop`) and Category pages to fetch products from the Laravel API.
- Connect the Single Product page (`/product/[id]`) to fetch detailed product data.
- Connect the Cart and Checkout to submit orders securely to Laravel.
- Integrate authentication (Login/Register) using Laravel Sanctum.

Happy Coding! 🎉
