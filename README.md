# AI/ML-Powered Food Delivery & Ordering System

An intelligent, full-stack food delivery application comprising a **cross-platform React Native mobile client**, a **decoupled Node.js/Express backend service**, and a **Python-based Flask ML microservice** for predictive demand forecasting. 

This project was built to address real-world logistics challenges in food delivery—optimizing kitchen prep inventory, ensuring secure PCI-compliant checkouts, and facilitating smooth stakeholder coordination.

---

## 🏗️ System Architecture

The application utilizes a decoupled microservices architecture to enforce separation of concerns, ensuring CPU-bound machine learning tasks do not block transactional user workflows:

```mermaid
graph TD
    A[React Native Mobile App] <-->|HTTP REST / Axios| B[Node.js / Express Backend]
    B <-->|Mongoose ODM| C[(MongoDB Atlas Database)]
    B <-->|HTTP Proxied Requests| D[Python Flask ML Service]
    D <-->|Model Serialization| E[LightGBM / XGBoost / Random Forest Models]
    A <-->|Secure Tokens| F[Stripe Payment Gateway]
```

---

## 🛠️ Technology Stack

| Component | Technologies Used |
| :--- | :--- |
| **Mobile Client** | React Native, Expo, React Context API, Axios, React Navigation, TypeScript |
| **Backend Core** | Node.js, Express.js, MongoDB, Mongoose, JWT, Bcryptjs, Multer |
| **ML Microservice** | Python, Flask, LightGBM, XGBoost, Random Forest, scikit-learn, Pandas, NumPy |
| **Integrations** | Stripe API (Payments), Expo Cli (Builds), Git (Version Control) |

---

## ✨ Key Features

### 📱 React Native Mobile Client
* **Dynamic Menu & Discovery:** Seamlessly browse food items sorted by category, rating, and location.
* **Global Cart Management:** Interactive checkout system handled locally through React Context API.
* **Stripe Payments:** Integration of Stripe PaymentIntents to securely process card payments.
* **ML Demand Forecast Screen:** A custom interface allowing managers to view and query demand forecasts inside the mobile app.

### ⚙️ Node.js/Express Backend API
* **Security & Auth:** Secure JWT-based authentication system backed by bcrypt password hashing.
* **Role-Based Access Control (RBAC):** Middleware protecting backend endpoints for Customers, Delivery Riders, and Admins.
* **Driver Dispatcher:** Proximity-based routing assigning delivery partners with the lowest active workload.

### 🧠 Python Flask ML Microservice
* **Advanced Feature Engineering:** Computes 21 custom parameters including weekly seasonality transformations using continuous sine/cosine waves, discount ratios, and promotional index scores.
* **Comparative Algorithm Analysis:** Utilizes five trained models: Microsoft **LightGBM** (primary, optimized leaf-wise booster), **XGBoost**, **Random Forest**, **Decision Trees**, and **Linear Regression**.
* **Mathematical Simulation Fallback:** Automatic fallback model to maintain service availability if the machine learning pipeline encounters runtime errors.

---

## 📂 Project Structure

```text
Final_Project/
├── FoodApp/                 # React Native Mobile App (Expo)
│   ├── src/
│   │   ├── components/      # UI Cards, Header
│   │   ├── context/         # Auth, Cart, and Address State Providers
│   │   ├── navigation/      # Navigation Containers & Tab Stacks
│   │   └── screens/         # Home, Cart, Checkout, MLDemand, Admin Screens
│   └── App.js               # Mobile App Entrypoint
├── backend/                 # Node.js Express REST API
│   ├── config/              # MongoDB Database Configuration
│   ├── controllers/         # Authentication, Orders, and ML Controllers
│   ├── middleware/          # Auth, Role Checks, and Upload handling
│   ├── models/              # Mongoose Database Schemas
│   ├── routes/              # Express Endpoints
│   ├── seed-backend.js      # Seed file for setting up demo data
│   └── server.js            # Express Entrypoint
└── backend/ml_service/      # Python Flask ML Service
    ├── app.py               # Flask REST Server
    ├── ml_utils.py          # Data Preprocessing, Encodings, and Fallback
    ├── train_all_models.py  # Model Training & Serialization Script
    └── *.pkl                # Serialized Machine Learning Models
```

---

## 🚀 Getting Started

### 📋 Prerequisites
* [Node.js](https://nodejs.org/) (v16 or higher)
* [Python](https://www.python.org/) (v3.8 or higher)
* [Expo Go](https://expo.dev/client) app installed on your physical mobile device, or an Emulator configured.

---

### 1️⃣ Set Up the Backend REST API
Navigate to the `backend` directory, install package dependencies, and set up your configurations:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder and populate it with the following configuration keys (refer to `.env.example`):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_secret
STRIPE_SECRET_KEY=your_stripe_secret_api_key
```

Seed the database with default categories, meals, restaurants, and admin/customer credentials:
```bash
node seed-backend.js
```

Start the local server:
```bash
npm start
```
The server will boot on `http://localhost:5000`.

---

### 2️⃣ Set Up the Python ML Microservice
Navigate to the `ml_service` folder, configure a virtual environment, install requirements, and train the models:

```bash
cd backend/ml_service
python -m venv venv

# Activate Virtual Environment
# For Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# For macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

Train and generate the serialized model `.pkl` files:
```bash
python train_all_models.py
```

Run the Flask API server:
```bash
python app.py
```
The ML microservice will boot on `http://localhost:8000`.

---

### 3️⃣ Set Up the React Native Mobile Client
Navigate to the `FoodApp` directory, install node dependencies, and set up your API URL configuration:

```bash
cd FoodApp
npm install
```

Configure your base API routes inside `src/config/api.js` to point to your backend server IP:
```javascript
export const BASE_URL = 'http://YOUR_LOCAL_IP_ADDRESS:5000';
```
*(Note: Replace `YOUR_LOCAL_IP_ADDRESS` with your actual local network IP so that your physical mobile device or emulator can communicate with the backend server).*

Run the Expo development server:
```bash
npx expo start
```
Scan the QR code displayed in your terminal using the **Expo Go** app on iOS/Android to run the app on your mobile device.

---

## 📈 ML Comparative Analysis

To select our production model, we trained multiple algorithms on identical features and analyzed their performance across three dimensions:

| Model | Size on Disk | Training Latency | Evaluation Metrics (RMSE) |
| :--- | :--- | :--- | :--- |
| **LightGBM** | ~139 KB | **Fastest** (Milliseconds) | **Excellent** (State-of-the-Art) |
| **XGBoost** | ~340 KB | Moderate | Excellent |
| **Random Forest** | ~863 KB | Heavy | Good |
| **Linear Regression** | ~1.4 KB | Extremely Fast | Poor (Non-linear limitations) |

**Conclusion:** **LightGBM** is selected as the primary forecasting engine due to its leaf-wise tree growth, minimal memory footprint, and high inference efficiency in microservice containers.

---

## 👥 Contributors
* **Rohit Kumar** - Backend API, JWT Security, & DB Architecture
* **Tushar Tyagi** - ML Pipelines, Feature Engineering, & Serialization
* **Avinash Kumar** - React Native UI/UX, Cart Reducers, & Stripe Integration
