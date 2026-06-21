# VIVA PREPARATION GUIDE: AI/ML Powered Food Delivery System
*Academic Project Viva Reference Guide — MCA Program, Galgotias University*

---

## 1. PROJECT OVERVIEW & METADATA
* **Project Title:** AI/ML Powered Food Delivery System
* **Academic Context:** Master of Computer Application (MCA) Final Project, Session 2025-26
* **University:** School of Computer Applications and Technology, Galgotias University, Greater Noida
* **Supervisor:** Dr. Amit Kumar Pandey (Professor)
* **Team Members:** 
  1. Tushar Tyagi [24scse2240018]
  2. Rohit Kumar [24scse2240093]
  3. Avinash Kumar [24scse2240049]

---

## 2. THE SYSTEM ARCHITECTURE (HOW EVERYTHING CONNECTS)

The project uses a **three-tier microservices architecture** that decouples the frontend user interface, the central business logic backend, and the intensive machine learning computation:

```mermaid
graph TD
    A[React Native Mobile Client] <-->|HTTP REST / Axios| B[Node.js / Express Backend Server :5000]
    B <-->|MongoDB Driver / Mongoose| C[(MongoDB Atlas Database)]
    B <-->|HTTP API Calls / Axios| D[Python Flask ML Service :8000]
    D <-->|Loads Model file.pkl| E[Serialized ML Models]
```

### Flow of Data:
1. **User Action:** A customer orders food on the **React Native App**. The request is sent securely using **Axios** (including a JWT token in the headers for authentication).
2. **Backend Logic:** The **Node.js/Express Server** receives the request. It validates the JWT token, runs business logic, and interacts with **MongoDB** (to create/update orders, users, and carts).
3. **ML Forecasting & Recommendations:** When the Admin Dashboard needs to forecast meal demand for a specific restaurant and category in the coming weeks, the Node.js server forwards the requests to the **Python Flask ML Service** (running on port 8000).
4. **Flask Response:** The Python Flask service processes the inputs, transforms them using feature engineering, runs predictions using the serialized machine learning model, and returns the forecasted demand.
5. **Payment Handling:** Payments are completed securely by sending tokenized details directly to the **Stripe Payment Gateway**, keeping our backend out of PCI-compliance scope.

---

## 3. DEEP DIVE: THE MACHINE LEARNING SERVICE

### A. The Core Objective
The machine learning component is designed for **Food Demand Forecasting**. The goal is to predict the number of orders (`num_orders`) a restaurant center (`center_id`) will receive for a specific meal (`meal_id`) in a given week. 

**Why is this important?**
* **For Restaurants:** Helps optimize inventory, reduce food spoilage, and manage kitchen staff schedules.
* **For Delivery Platform:** Helps in dispatching delivery riders to high-demand areas in advance, reducing wait times and ensuring faster delivery.

---

### B. What is the Dataset? Where did we get the data?
* **Origin of Data Structure:** The features and structure are modeled directly after the **Kaggle Food Demand Forecasting dataset** (provided by Genpact). This is a well-known benchmark dataset representing real-world distribution center demand, meal characteristics, and operational coordinates.
* **Code-Level Data Pipeline:** To ensure the project is self-contained, lightweight, and easily deployable for demonstration, we wrote a training script ([train_all_models.py](file:///c:/Users/rs271/Desktop/Final%20Project/Final_Project/backend/ml_service/train_all_models.py)) that generates **synthetic training data**.
* **How the Synthetic Data is Formulated:**
  * It creates 500 rows of data.
  * It models real-world behaviors mathematically:
    * *Price vs. Demand:* Decreasing the checkout price increases demand ($\text{demand} \propto \frac{1}{\text{price}}$).
    * *Promotions:* Emailer promotions or homepage features boost demand linearly.
    * *Operating Area:* A larger operating area of the kitchen (`op_area`) boosts capacity and demand.
    * *Seasonality:* Weekly seasonality is simulated using trigonometric values ($\sin$ and $\cos$ of the week index).
    * *Variance:* Random noise is added using a Normal (Gaussian) distribution to simulate unpredictable customer behaviors.

---

### C. Why did we use multiple Models? (And why focus on 4-5 models?)
We implemented and trained **5 models** in our code:
1. **LightGBM** (`food_demand_model.pkl` / `lightgbm_model.pkl`)
2. **XGBoost** (`xgboost_model.pkl`)
3. **Random Forest** (`random_forest_model.pkl`)
4. **Decision Tree** (`decision_tree_model.pkl`)
5. **Linear Regression** (`linear_regression_model.pkl`)

**Why multiple models?**
In academic research and real-world system design, we do not simply select an algorithm arbitrarily. We perform a **Comparative Analysis**. By training multiple models, we compare them across three performance dimensions:
* **Training Latency:** How fast does the model train?
* **Prediction Accuracy:** Which model gets closest to actual demand (measured in Mean Squared Error / RMSE)?
* **Computational Footprint:** Which model takes less memory and disk storage?

---

### D. The Differences Between Each Model (Explained simply)

| Model Name | Type | How It Works | Key Characteristics | Advantages | Disadvantages |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Linear Regression** | Simple Parametric Baseline | Fits a straight-line equation ($y = mx + c$) to represent relationship between features and orders. | Base benchmark; assumes relationships are completely linear. | Extremely fast, uses minimal memory, highly interpretable. | Cannot capture complex, non-linear patterns (e.g., promotions combined with seasonality). |
| **Decision Tree** | Single Non-Parametric Tree | Splits data repeatedly at logical checkpoints (e.g., "Is price > $150?") to create leaf nodes. | Basic tree; splits data in a hierarchical branch system. | Easy to visualize, handles mixed data types and non-linear patterns. | High tendency to overfit on training data (high variance). |
| **Random Forest** | Ensemble - Bagging (Bootstrap Aggregation) | Trains hundreds of independent Decision Trees on random subsets of data/features, and **averages** their predictions. | Parallel learning; reduces variance by grouping multiple weak learners. | Highly accurate, robust to noise, prevents overfitting. | Slow prediction time, large file size (pkl file is ~860KB, the largest of all models). |
| **XGBoost (Extreme Gradient Boosting)** | Ensemble - Boosting | Trees are grown **sequentially** (one after another). Each new tree is trained to correct the errors (residuals) made by previous trees. | Level-wise growth; builds trees depth-by-depth. | Highly optimized, supports regularization (prevents overfitting), exceptional accuracy. | Can be computationally heavy to train on massive datasets; requires parameter tuning. |
| **LightGBM (Light Gradient Boosting Machine)** | Optimized Ensemble - Boosting | Like XGBoost, it is a sequential boosting model, but it grows trees **leaf-wise (best-first)**. It uses histogram-based training. | Developed by Microsoft. Grows leaf nodes that reduce loss the most. | **Best overall performance:** Extremely fast training speed, uses very low memory (~140KB), and achieves high accuracy. | Can overfit on very small datasets if parameters aren't controlled. |

---

### D1. Conceptual Breakdown: What do these 4 models *ACTUALLY* do?
*Use these easy-to-understand real-life analogies to explain the models during your viva if the examiner asks:*

1. **Decision Tree (The "20 Questions" Game):**
   * **What it actually does:** It splits the dataset into smaller subsets by asking yes/no questions about the features (e.g., *"Is the price > 200?"*, *"Is it a weekend?"*, *"Is the cuisine Indian?"*). It keeps splitting until it reaches a final number of orders.
   * **Analogy:** Think of it like a flow-chart. If you go right, you answer one question; if left, another. It is simple but rigid. It memorizes the rules too perfectly (overfitting) and struggles with new situations.

2. **Random Forest (The "Council of Experts" - Bagging):**
   * **What it actually does:** Instead of relying on a single flow-chart (Decision Tree), it trains a **council of 100 independent Decision Trees**. Each tree is trained on a random selection of data and features. When a prediction is requested, all 100 trees vote/predict, and we take the **average**.
   * **Analogy:** Imagine asking 100 different food critics how many orders a restaurant will get, and taking their average answer. Because they vote as a group, the mistakes of individual trees are neutralized. This prevents overfitting and makes the model highly stable.

3. **XGBoost - Extreme Gradient Boosting (The "Mistake-Correcting Students"):**
   * **What it actually does:** It builds decision trees **sequentially** (one after another). The first tree makes a prediction, which has some errors. The second tree is trained specifically to predict and correct the *errors* of the first tree. The third tree corrects the errors of the second, and so on.
   * **Analogy:** Think of a student writing a test. A teacher grades it and marks the mistakes. The next student looks at *only* the mistakes and fixes them. A third student fixes any remaining mistakes. In the end, combining their work gives a nearly perfect score. It is highly accurate but can be slow on very large datasets.

4. **LightGBM - Light Gradient Boosting Machine (The "Smarter, Fast Student"):**
   * **What it actually does:** It works like XGBoost (sequential learning), but Microsoft optimized it for speed and memory. Traditional boosting builds trees layer-by-layer (depth-wise). LightGBM builds trees leaf-by-leaf (leaf-wise)—it only splits nodes that have the highest errors and ignores the rest. It also groups continuous values into buckets (histograms) to make mathematical splits much faster.
   * **Analogy:** Imagine the mistake-correcting student who only reviews the hardest chapters they got wrong, rather than re-reading the entire syllabus. It focuses purely on the leaf nodes with the biggest errors, making it **extremely fast** (Lightweight) and memory efficient.

---

### D2. Core Python ML Libraries: What do they *ACTUALLY* do?
*If the examiner asks "What is the purpose of NumPy or Pandas in your code?", answer with these exact definitions:*

1. **NumPy (Numerical Python):**
   * **What it does:** It handles high-dimensional mathematical calculations and numeric arrays.
   * **Why we used it:** 
     * To run quick trigonometric calculations (`np.sin` and `np.cos`) on weeks to capture continuous cycles.
     * To apply logarithmic scaling (`np.log1p`) to checkout price and order targets to stabilize model gradients.
     * To reverse the log scale back to normal order quantities using exponentiation (`np.expm1`).

2. **Pandas (Python Data Analysis Library):**
   * **What it does:** It is used for reading, cleaning, and structuring tabular data using a container called a **DataFrame** (which is like a programmatic Excel table/sheet with rows and columns).
   * **Why we used it:** We used Pandas to structure our raw variables (prices, week, promotions) into a clean, 21-column row format expected by our models before running predictions.

3. **Scikit-Learn (sklearn):**
   * **What it does:** It is Python's standard library for classical machine learning algorithms, tools, and evaluations.
   * **Why we used it:** 
     * It provides the algorithmic code to train our **Decision Tree Regressor**, **Random Forest Regressor**, and **Linear Regression** models.
     * It provides helper utilities to split data and calculate performance metrics (like MSE).

4. **LightGBM (lightgbm):**
   * **What it does:** A separate, dedicated library developed by Microsoft for fast gradient boosting.
   * **Why we used it:** It provides the `LGBMRegressor` class. We imported it to build our primary, lightweight, and high-performance demand forecasting model.

5. **XGBoost (xgboost):**
   * **What it does:** A specialized library built for gradient-boosted decision trees.
   * **Why we used it:** It provides the `XGBRegressor` class to build sequential boosting models to compare against LightGBM.

6. **Joblib (joblib):**
   * **What it does:** A utility library to save and load large Python objects (like NumPy arrays and trained model objects) to and from physical files.
   * **Why we used it:** To serialize (save) our trained models as `.pkl` files and deserialize (load) them instantly inside our Flask server (`app.py`) for real-time predictions.

---

### E. Feature Engineering: What features did we create?
We map **9 raw inputs** (restaurant name, meal category, week, month, prices, promotional indicators) into **21 distinct features** before sending them to the model:
1. **Temporal Features:**
   * `week_sin` & `week_cos`: Because week numbers (1 to 52) are cyclical, representing them as standard integers loses the boundary relationship (week 52 is right next to week 1). Transforming them using $\sin(2\pi \cdot \text{week}/52)$ and $\cos(2\pi \cdot \text{week}/52)$ maps time onto a continuous circle.
2. **Pricing & Discount Features:**
   * `discount_amount`: $\text{base\_price} - \text{checkout\_price}$
   * `discount_pct`: Percentage discount relative to base price.
   * `is_discounted`: Binary indicator ($1$ or $0$) representing if a discount exists.
   * `price_per_area`: Checkout price divided by the operating area of the kitchen.
3. **Promotional Scores:**
   * `promo_score`: Sum of `emailer_for_promotion` and `homepage_featured` to capture combined marketing intensity.
4. **Categorical Encodings:**
   * `category_enc`, `cuisine_enc`, `center_type_enc`: Encodes textual fields into numerical representations so the mathematical models can digest them.

---

## 4. TOP 25 VIVA QUESTIONS & EXCELLENT ANSWERS

### Category 1: Project Overview & Architecture

#### Q1: Tell me briefly about your project. What is the main problem it solves?
> **Answer:** Our project is an **AI/ML-Powered Food Delivery System**. It addresses the limitations of standard delivery applications—specifically:
> 1. Inefficient kitchen preparation and resource wasting (solved by ML demand forecasting).
> 2. Delayed driver assignments (solved by assigning nearby active drivers).
> 3. Fragmented stakeholder workflows (unified via distinct views for customers, restaurant admins, and delivery partners).

#### Q2: What is the role of each team member in this project?
> **Answer:** Our group divided the tasks systematically:
> * **Tushar Tyagi:** Worked on the Python Machine Learning Service, including training models (LightGBM, XGBoost, etc.), model serialization, feature engineering, and setting up the Flask prediction API.
> * **Rohit Kumar:** Focused on the Backend API development using Node.js, Express, and MongoDB, handling JWT authentication, schemas, and Axios request proxies.
> * **Avinash Kumar:** Focused on the Frontend Mobile Application using React Native, building the context APIs, screens, and integrating Stripe payments.

#### Q3: Why did you choose React Native for the frontend instead of Flutter or standard Web?
> **Answer:** React Native allows us to build cross-platform mobile applications (Android & iOS) from a single JavaScript codebase. Because it uses native components, it provides a smooth, native UI/UX. Combined with **Expo**, it accelerates the development and build lifecycle.

#### Q4: Why is there a separate Node.js server and a Python Flask server? Why not do everything in Node.js or Python?
> **Answer:** This represents the **Separation of Concerns** principle. 
> * **Node.js** is excellent for I/O-bound tasks, user requests, real-time events, and database operations.
> * **Python** is the industry standard for CPU-bound tasks, math, data processing, and machine learning because of packages like `numpy`, `pandas`, `scikit-learn`, and `lightgbm`.
> By separating them, our ML predictions don't block the main application server, making the entire platform highly scalable and resilient.

#### Q5: How do the Node.js server and the Python Flask service talk to each other?
> **Answer:** They communicate via **RESTful HTTP API calls**. When a request comes to the Node.js backend requesting a prediction (e.g., `/api/ml/predict-demand`), the Node.js controller uses **Axios** to send a `POST` request with a JSON body to the Python Flask service running on `http://localhost:8000/predict-demand`. The Python service returns a JSON response containing the forecast, which the Node.js server forwards to the frontend client.

---

### Category 2: Machine Learning Deep-Dive

#### Q6: Why did you use LightGBM as your primary forecasting model?
> **Answer:** LightGBM (developed by Microsoft) has three huge advantages over traditional models:
> 1. **Speed:** It uses histogram-based algorithms and leaf-wise growth, which reduces training time dramatically.
> 2. **Low Memory:** It serializes into a tiny model file (~140KB), making it highly optimized for microservice containers.
> 3. **High Accuracy:** It yields state-of-the-art results for tabular data, outperforming standard decision trees and linear regression.

#### Q7: What is the difference between Bagging and Boosting? Which models in your project use them?
> **Answer:** 
> * **Bagging (Bootstrap Aggregating):** Trains multiple base estimators (like Decision Trees) *independently and in parallel* on random subsets of the data, and averages their predictions. **Random Forest** uses Bagging.
> * **Boosting:** Trains estimators *sequentially (one after another)*. Each new estimator focuses on correcting the errors (residuals) of the previous models. **XGBoost** and **LightGBM** use Boosting.

#### Q8: What does 'pkl' mean in decision_tree_model.pkl? How do you save and load models in Python?
> **Answer:** The `.pkl` extension stands for a **Pickle** file, which is Python's standard serialization format. We use the **`joblib`** library to serialize (save) the trained scikit-learn or LightGBM model object from RAM onto the hard disk. When the Flask server starts, it calls `joblib.load()` to deserialize the file back into an active Python model object.

#### Q9: What is the difference between Random Forest and XGBoost in terms of file size in your project?
> **Answer:** Random Forest is an ensemble of independent, deep decision trees, which makes the serialized model file very large (in our project, `random_forest_model.pkl` is about **863 KB**). XGBoost and LightGBM sequentially build shallow trees focused on errors, resulting in much smaller files (`xgboost_model.pkl` is **340 KB** and `lightgbm_model.pkl` is only **139 KB**).

#### Q10: Where did you get the dataset to train these models?
> **Answer:** The feature layout is modeled after the **Kaggle Food Demand Forecasting dataset**. In our codebase, we generate a synthetic dataset representing 500 records of centers, meals, prices, and promotions. The targets are calculated using mathematical relationships to reflect real demand patterns (e.g., negative correlation with checkout price, positive correlation with promotions).

#### Q11: What is the benefit of using synthetic data rather than downloading a 5GB CSV file during deployment?
> **Answer:** In commercial software development and academic demonstrations, using a synthetic dataset that models the identical mathematical distribution allows the training pipeline to be fully reproducible, lightweight, and executable on any target machine instantly without setting up heavy storage environments.

#### Q12: Explain the significance of the target variable `log_num_orders` instead of predicting raw `num_orders` directly.
> **Answer:** Real-world order demand is highly right-skewed—most days have standard order volumes, but occasionally there are massive spikes (outliers). Predicting raw numbers can bias regression models toward outliers. By applying a log transformation ($y_{\text{log}} = \log(y + 1)$), we compress the scale, making the target distribution closer to normal (Gaussian), which stabilizes the training gradients. We convert it back to normal numbers using the exponential function minus one (`np.expm1(prediction)`) during inference.

#### Q13: What is Feature Engineering? Give examples of features you engineered.
> **Answer:** Feature engineering is the process of using domain knowledge to create new input features from raw data to help ML models predict more accurately. In our project:
> 1. We transformed the cyclical `week` column into `week_sin` and `week_cos` to preserve seasonal cycles.
> 2. We created `discount_pct` and `discount_amount` by combining `checkout_price` and `base_price`.
> 3. We combined two promotion flags (`emailer_for_promotion` and `homepage_featured`) into a single `promo_score`.

#### Q14: How do you handle a scenario where a user inputs a brand new restaurant that was not in your training dataset?
> **Answer:** We implemented a robust fallback system in [ml_utils.py](file:///c:/Users/rs271/Desktop/Final%20Project/Final_Project/backend/ml_service/ml_utils.py). If a restaurant is not pre-mapped, we use a deterministic MD5-hashing utility (`get_deterministic_id`) that hashes the name and generates a stable `center_id`, `op_area`, and `region_code` within bounded ranges. This ensures the model always receives valid numeric inputs without crashing.

#### Q15: What happens if your Python ML microservice crashes? Will your whole app stop working?
> **Answer:** No. We designed a **Simulation Fallback** mechanism in our Flask server. If the pickle files fail to load or the ML engine encounters a runtime inference error, the app falls back to a mathematical simulator (`run_simulation_fallback`) that calculates forecasted demand using seasonality, category baseline popularity multipliers, and model-specific variance factors. This guarantees **high-availability and zero service downtime**.

---

### Category 3: Database & Backend Design

#### Q16: Why did you choose MongoDB instead of a relational database like MySQL or PostgreSQL?
> **Answer:** Food delivery systems handle highly dynamic, hierarchical structures. For example, menus can have varying items, add-ons, and sizes. Using MongoDB (a document database) allows us to save cart checkouts and order items as nested JSON objects directly within a single document. This eliminates complex multi-table JOIN queries, increasing read/write speed for transactional order flows.

#### Q17: What are the main collections in your MongoDB database?
> **Answer:** We have 5 core collections:
> 1. **Users:** Handles customer, driver, and admin profiles (names, hashed passwords, phones, roles).
> 2. **Restaurants:** Stores restaurant coordinates, names, delivery times, and ratings.
> 3. **FoodItems:** Stores food names, descriptions, prices, categories, and foreign-key links to their restaurant.
> 4. **Orders:** Keeps track of ordering transactions, item arrays, total payment, status, and dates.
> 5. **Categories:** Stores menu grouping metrics (Pizza, Burger, etc.).

#### Q18: What is Mongoose? Why did you use it?
> **Answer:** Mongoose is an **Object Data Modeling (ODM)** library for MongoDB and Node.js. Although MongoDB is schema-less, Mongoose allows us to define rigid schemas with strict validation, default values, and data relationships at the application level. It also handles model indexing and populating references (like `.populate('restaurant')`).

#### Q19: Explain how JWT authentication works in your application.
> **Answer:** We use **JSON Web Tokens (JWT)**:
> 1. When a user logs in, the server validates their credentials. If valid, it signs a token using a server-side secret key (`JWT_SECRET`) containing the payload (userId, role).
> 2. This token is returned to the React Native app, which stores it securely.
> 3. For every protected request (like placing an order), the client sends the token in the HTTP `Authorization` header.
> 4. The backend uses authentication middleware to decode the token and verify the user's session.

#### Q20: How are passwords stored securely in the database?
> **Answer:** We never store plain text passwords. We use the **`bcryptjs`** library. We generate a "salt" (10 rounds of cryptographic complexity) and combine it with the password to create a secure hash. During login, bcrypt compares the hashed string with the input password to verify identity.

---

### Category 4: Payments & Security

#### Q21: How does payment integration work in your app?
> **Answer:** We integrated **Stripe**. 
> 1. The client clicks checkout and triggers payment initiation.
> 2. Node.js backend communicates with Stripe API to create a `PaymentIntent` representing the price.
> 3. Stripe returns a client secret token.
> 4. The client uses Stripe's SDK to complete the transaction directly with Stripe's servers.
> 5. Once payment succeeds, the order status is updated in MongoDB to "confirmed".

#### Q22: Why did you use Stripe's PaymentIntent instead of just saving credit card numbers in your database?
> **Answer:** Storing credit card details makes us subject to strict regulatory compliance standards called **PCI-DSS (Payment Card Industry Data Security Standard)**. By routing payments directly through Stripe using tokens, card data never touches our server, removing security liabilities while protecting customer information.

#### Q23: How do you handle authorization or Role-Based Access Control (RBAC)?
> **Answer:** We added custom middleware (`roleCheck.js` / check roles). When a route is accessed (e.g., viewing admin sales analytics), the middleware checks the decoded JWT token payload. If the user's role is not `'admin'`, the server blocks the request immediately and returns a `403 Forbidden` response.

---

### Category 5: Real-world Logistics & Routing

#### Q24: How does driver assignment work?
> **Answer:** The system uses a proximity-based assignment model. When an order is confirmed, the system queries the `DeliveryPartners` collection for riders who are active and nearby. It assigns the driver with the lowest workload, ensuring fair distribution and shorter pickup travel distance.

#### Q25: If you had 6 months more, what future enhancements would you build?
> **Answer:** I would implement:
> 1. **WebSockets (Socket.io):** For real-time, bi-directional GPS driver tracking on the map (instead of polling APIs).
> 2. **Deep Learning:** Use LSTM (Long Short-Term Memory) networks to forecast order volumes across multiple sequence timesteps.
> 3. **Redis Caching:** Cache frequently accessed restaurant menus to reduce database reads and decrease screen load times to under 100ms.

---

## 5. CHEAT SHEET: HOW TO CRACK THE VIVA

1. **Be Confident & Honest:** If you don't know the exact math of a model, explain its high-level concepts (e.g. "boosting is correcting sequential tree errors").
2. **Focus on the Flow:** Know how your React Native screens talk to your Node.js controllers, and how Node.js talks to the Flask ML APIs.
3. **Know the exact parameters:** If asked what inputs you feed the ML model, memorize these core parameters: *Restaurant (mapped to center details), Category (mapped to meal details), Checkout Price, Base Price, Promotion indicators, and the Week number.*
4. **LightGBM is the Winner:** If they ask which model is best, answer: **LightGBM**. It trained in milliseconds, produced minimal errors (MSE), and had a tiny memory file footprint compared to Random Forest.
5. **NoSQL Advantage:** Be ready to defend MongoDB. Explain how embedding arrays of order items directly in a single JSON document is much faster than running multiple joins in relational SQL databases.
