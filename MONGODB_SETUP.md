# MongoDB Atlas Setup Guide

Complete step-by-step guide to set up MongoDB Atlas for your food delivery app.

## 📋 Table of Contents
1. [Create MongoDB Atlas Account](#1-create-account)
2. [Create a Cluster](#2-create-cluster)
3. [Set Up Database User](#3-set-up-database-user)
4. [Get Connection String](#4-get-connection-string)
5. [Configure IP Whitelist](#5-configure-ip-whitelist)
6. [Test Your Connection](#6-test-connection)
7. [Run Seed Script](#7-run-seed-script)

---

## 1. Create Account

### Step 1.1: Sign Up
1. Open [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** button
3. Sign up with email or Google/GitHub account
4. Verify your email

### Step 1.2: Create Organization (Optional)
- You can use the default organization or create a new one
- For personal projects, default is fine

---

## 2. Create Cluster

### Step 2.1: Create New Project
1. After login, click **"New Project"**
2. Enter project name (e.g., "Food Delivery App")
3. Click **"Create Project"**

### Step 2.2: Build Your Cluster
1. Click **"Build a Cluster"**
2. Choose the **Free Tier (M0)** - it's fully free!

   ![Free Tier Option](https://img.mongodb.com/web/media/en/atlas-pricing-free.png)

3. Select your preferred cloud provider and region:
   - **Provider**: AWS, Azure, or Google Cloud (all have free tier)
   - **Region**: Choose closest to your location for best performance
   
4. Click **"Create Cluster"**

**⏳ Wait 3-5 minutes** while MongoDB creates your cluster

---

## 3. Set Up Database User

Once your cluster is created:

### Step 3.1: Create Admin User
1. On the left sidebar, go to **"Database Access"**
2. Click **"+ Add New Database User"**
3. Enter credentials:
   - **Username**: `admin` (or your preferred name)
   - **Password**: Create a strong password (e.g., `MyPassword123!`)
   
   > 💾 **Save this password!** You'll need it for the connection string

4. Choose **"Built-in Role"** → **"Atlas admin"**
5. Click **"Add User"**

### Step 3.2: Verify User Created
You should see your user listed in the Database Access page

---

## 4. Get Connection String

### Step 4.1: Access Clusters View
1. Go to **"Clusters"** (or "Database Deployments")
2. Find your cluster
3. Click the **"Connect"** button

### Step 4.2: Get Connection String
1. Click **"Drivers"** in the modal
2. **Driver**: Select **Node.js**
3. **Version**: Select latest version (or any version)
4. Copy the connection string

**Example connection string:**
```
mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/test?retryWrites=true&w=majority
```

### Step 4.3: Replace Placeholders
In the copied string, replace:
- `<password>` → Your database user password
- `<username>` → Your database username
- `test` → `food_delivery` (or your database name)

**Final string should look like:**
```
mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/food_delivery?retryWrites=true&w=majority
```

---

## 5. Configure IP Whitelist

This allows your application to connect to the cluster.

### Step 5.1: Access Network Access
1. Go to **"Network Access"** on the left sidebar
2. Click **"+ Add IP Address"**

### Step 5.2: Add IP Address

**Option A: For Development (Allow Anywhere)**
- Click **"Allow Access from Anywhere"**
- This allows any IP to connect (only for dev, not production!)
- Click **"Confirm"**

**Option B: For Security (Whitelist Specific IP)**
- Enter your IP address (find it at [whatismyipaddress.com](https://whatismyipaddress.com))
- Click **"Add Entry"**
- Click **"Confirm"**

> **Note**: If you're on a home network, your IP might change. For development, "Allow Anywhere" is easier.

After a few seconds, you should see a green checkmark ✓

---

## 6. Test Connection

### Step 6.1: Create .env File

Create a file named `.env` in your project root:

```env
MONGODB_URI=mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/food_delivery?retryWrites=true&w=majority
NODE_ENV=development
```

Replace with your actual connection string!

### Step 6.2: Install Dependencies

```bash
npm install
```

### Step 6.3: Test Connection

```bash
node test-connection.js
```

**Success output:**
```
🔍 Testing MongoDB Connection...

✓ Connection Successful!

📊 Collection Statistics:
  - Users: 0
  - Restaurants: 0
  - Food Items: 0
  - Orders: 0

✅ Database connection is working correctly!

💡 Next Steps:
   1. If collections are empty, run: npm run seed
   2. Ready to build your backend API!
```

**If you get an error**, see the [Troubleshooting](#troubleshooting) section below.

---

## 7. Run Seed Script

Now that your database connection is working, populate it with sample data:

```bash
npm run seed
```

**Success output:**
```
📊 Starting database seeding...

🗑️  Clearing existing data...
✓ Collections cleared
👤 Creating admin user...
✓ Admin user created
  Email: admin@gmail.com
  Role: admin

🏪 Creating restaurants...
✓ 2 restaurants created

🍽️  Creating food items...
✓ 6 food items created

==================================================
✅ DATABASE SEEDING COMPLETED SUCCESSFULLY
==================================================

📋 Summary:
  ✓ 1 Admin User created
  ✓ 2 Restaurants created
  ✓ 6 Food Items created

💾 Database is ready for use!

🔌 Database connection closed
```

---

## 🔍 View Your Data

### Option 1: MongoDB Compass (GUI)
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Paste your connection string
3. Click **"Connect"**
4. Browse your `food_delivery` database and collections

### Option 2: MongoDB Atlas Web UI
1. Go to **"Clusters"** → **"Collections"**
2. Click your database (`food_delivery`)
3. Browse and view all data

---

## 🔄 Environment Variables 

Edit your `.env` file to match your setup:

```env
# Your MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

# Environment
NODE_ENV=development
```

---

## ❓ Troubleshooting

### Error: "ECONNREFUSED" or "connect ECONNREFUSED 127.0.0.1:27017"
**Problem:** Connection string is trying to connect to localhost instead of MongoDB Atlas

**Solution:**
- Check `.env` file exists
- Verify `MONGODB_URI` starts with `mongodb+srv://`
- Re-copy connection string from MongoDB Atlas

### Error: "MongoNetworkError: connect ECONNREFUSED"
**Problem:** MongoDB Atlas cluster is not running or IP not whitelisted

**Solution:**
1. Go to **"Clusters"** → Check cluster status is **"Active"** (green)
2. Go to **"Network Access"** → Verify your IP is whitelisted
3. Try clicking **"Allow Access from Anywhere"** temporarily

### Error: "bad auth" or "Authentication failed"
**Problem:** Wrong username or password in connection string

**Solution:**
1. Go to **"Database Access"**
2. Note the correct username
3. Click the **"Edit"** button on your user
4. Click **"Edit Password"** and reset password
5. Update `.env` with new password

### Error: "not authorized to execute command"
**Problem:** Database user doesn't have proper permissions

**Solution:**
1. Go to **"Database Access"**
2. Click **"Edit"** on your user
3. Change **"Built-in Role"** to **"Atlas admin"**
4. Click **"Update User"**

### Connection times out after a few seconds
**Problem:** Network latency or firewall issues

**Solution:**
1. Try with **"Allow Access from Anywhere"** first
2. Check your internet connection
3. Try a different MongoDB Atlas region (create new cluster in different region)

### Cluster goes to sleep/pauses
**Problem:** Free tier clusters auto-pause after 15 days of inactivity

**Solution:**
1. Click the cluster to wake it up
2. Or click **"Upgrade"** to M2 tier (paid, doesn't pause)
3. For development, don't worry - it will auto-resume

---

## 💡 Tips & Best Practices

### 1. Save Your Credentials
- Write down your `username` and `password`
- Store connection string somewhere safe (not in git!)

### 2. Use .env for Secrets
```env
# ✅ Good - Use environment variables
MONGODB_URI=mongodb+srv://username:password@...

# ❌ Bad - Don't hardcode in code
const db = "mongodb+srv://username:password@..."
```

### 3. Monitor Free Tier Limits
- **Storage**: Max 512 MB
- **Connections**: Up to 100 concurrent
- **Operations**: Unlimited
- **Pause**: Auto-pauses after 15 days inactivity

### 4. Regular Backups
- MongoDB Atlas auto-backs up daily
- Download data regularly during development

### 5. Security
- Use strong database passwords
- Whitelist only necessary IPs in production
- Never commit `.env` file to git

---

## 🎯 Next Steps

Once your database is set up and seeded:

1. ✅ Environment is ready
2. ✅ Database is populated with sample data
3. ✅ Mongoose models are defined
4. 🚀 Ready to build your Express API!

Now create your routes, controllers, and API endpoints!

---

## 📚 Useful Links

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Atlas FAQ](https://www.mongodb.com/docs/atlas/faqs/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Connection String Format](https://docs.mongodb.com/manual/reference/connection-string/)

---

**Questions?** Check the main README.md for more information!
