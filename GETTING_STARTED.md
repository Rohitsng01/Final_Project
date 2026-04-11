# Getting Started - Step by Step

Complete walkthrough from installation to having a fully seeded database.

## ⏱️ Total Time: ~20 minutes

---

## Phase 1: Local Setup (5 minutes)

### Step 1: Install Node.js (if not already installed)
[Download Node.js](https://nodejs.org/) - Choose LTS version

Verify installation:
```bash
node --version
npm --version
```

### Step 2: Navigate to Project Folder

Replace with your actual path:
```bash
cd c:\Users\rs271\Desktop\Final\ Project\Final_Project
```

Or open folder in VS Code.

### Step 3: Install Dependencies

```bash
npm install
```

Wait for installation to complete. You should see:
```
added 50 packages in 15s
```

---

## Phase 2: MongoDB Atlas Setup (10 minutes)

### Step 4: Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"**
3. Sign up with email or GitHub account
4. Verify email
5. Log in

### Step 5: Create Your Database Cluster

1. Click **"Build a Database"**
2. Choose **"Free M0"** tier (fully free forever!)
3. Select your cloud provider and region:
   - **AWS** / **Azure** / **Google Cloud** - all work
   - **Region**: Pick one closest to you
4. Click **"Create Deployment"**
5. **Wait 3-5 minutes** while cluster is created

### Step 6: Create Database User

Once cluster is created:

1. Go to **"Database Access"** (left sidebar)
2. Click **"+ Add New Database User"**
3. Enter:
   - **Username**: `admin`
   - **Password**: Create a strong one (e.g., `MyPassword123!`)
   
   **Important**: Save this password somewhere! You'll need it in the next step.

4. Role: Choose **"Atlas admin"**
5. Click **"Add User"**

### Step 7: Get Your Connection String

1. Go to **"Clusters"** (left sidebar)
2. Click **"Connect"** button
3. Click **"Drivers"**
4. Choose **"Node.js"** driver
5. **Copy** the connection string

It will look like:
```
mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/test?retryWrites=true&w=majority
```

### Step 8: Configure IP Whitelist

1. Go to **"Network Access"** (left sidebar)
2. Click **"+ Add IP Address"**
3. For development, click **"Allow Access from Anywhere"**
4. Click **"Confirm"**

(This makes it easy for development. In production, whitelist specific IPs)

---

## Phase 3: Local Configuration (2 minutes)

### Step 9: Create .env File

In your project folder, create a file named `.env`:

**Windows (Command Prompt):**
```bash
copy .env.example .env
```

**Mac/Linux (Terminal):**
```bash
cp .env.example .env
```

### Step 10: Add Your Connection String

Open `.env` file in VS Code and replace the MONGODB_URI:

**Before:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food_delivery?retryWrites=true&w=majority
```

**After** (your actual connection string with password replaced):
```env
MONGODB_URI=mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/food_delivery?retryWrites=true&w=majority
NODE_ENV=development
```

**Important changes:**
- Replace `MyPassword123` with the password you created for your database user
- Replace `cluster0.abc123.mongodb.net` with your actual cluster address
- Change `test` to `food_delivery` in the connection string

---

## Phase 4: Test Connection (3 minutes)

### Step 11: Test Your Database Connection

Run this command:
```bash
node test-connection.js
```

### Expected Output ✓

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

### If You Get an Error ❌

**Error**: `MONGODB_URI environment variable is not set`
- Solution: Make sure `.env` file exists and has MONGODB_URI

**Error**: `MongoNetworkError: connect ECONNREFUSED`
- Solution: Check MongoDB Atlas Network Access whitelist

**Error**: `Authentication failed`
- Solution: Check username/password in connection string

See **Troubleshooting** section in README.md for more help.

---

## Phase 5: Seed Database (1 minute)

### Step 12: Populate Database with Sample Data

```bash
npm run seed
```

### Expected Output ✓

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
    - Email: admin@gmail.com
    - Password: Rohit@12345
  ✓ 2 Restaurants created
    - Spice Kitchen
    - Sweet Cravings
  ✓ 6 Food Items created
    1. Butter Chicken Tiffin (₹250)
    2. Paneer Tikka Masala (₹220)
    3. Biryani Special (₹300)
    4. Gulab Jamun (₹120)
    5. Vanilla Ice Cream Sundae (₹150)
    6. Mango Ice Cream Cone (₹100)

💾 Database is ready for use!

🔌 Database connection closed
```

---

## ✅ Success! Database is Ready

Your MongoDB database is now:
- ✅ Connected to MongoDB Atlas
- ✅ Populated with sample data
- ✅ Ready for backend development

### What You Now Have:

**Admin User:**
- Email: `admin@gmail.com`
- Password: `Rohit@12345`

**2 Restaurants:**
- Spice Kitchen (4.5 rating)
- Sweet Cravings (4.8 rating)

**6 Food Items:**
- 3 from Spice Kitchen (tiffin items)
- 3 from Sweet Cravings (sweets & ice cream)

---

## 🔍 View Your Data

### Option 1: MongoDB Atlas Web UI (Easiest)

1. Go to [mongodb.com](https://mongodb.com) and log in
2. Go to your cluster
3. Click **"Collections"**
4. Browse all your data in the web interface

### Option 2: MongoDB Compass (Desktop App)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Open it
3. Paste your connection string from `.env`
4. Click **"Connect"**
5. Browse your `food_delivery` database

---

## 📚 Project Structure

```
Final_Project/
├── config/
│   └── db.js                 # Database connection
├── models/
│   ├── index.js
│   ├── User.js               # User schema
│   ├── Restaurant.js         # Restaurant schema
│   ├── FoodItem.js           # Food item schema
│   └── Order.js              # Order schema
├── seed/
│   └── seed.js               # Sample data script
├── .env                      # Your connection string (created)
├── .env.example              # Template
├── .gitignore
├── package.json
├── test-connection.js        # Connection test
├── README.md                 # Full documentation
├── MONGODB_SETUP.md          # Atlas setup guide
└── QUICK_REFERENCE.md        # Quick commands
```

---

## 🚀 What's Next?

Now that your database is set up, you can:

1. **Build Express API** - Create routes for CRUD operations
2. **Add Authentication** - User login/signup endpoints
3. **Order Management** - Create, update, cancel orders
4. **Search & Filtering** - Find restaurants, food items, etc.

Your models are already created and ready to use!

---

## 📖 Documentation

| File | What It Contains |
|------|-----------------|
| **README.md** | Complete documentation, all schemas, best practices |
| **MONGODB_SETUP.md** | Detailed MongoDB Atlas setup with screenshots |
| **QUICK_REFERENCE.md** | Quick commands and common operations |
| **This File** | Step-by-step getting started guide |

---

## 💡 Useful Commands

```bash
# Test connection to MongoDB
node test-connection.js

# Seed/reseed database
npm run seed

# View models
cat models/User.js
cat models/Restaurant.js
cat models/FoodItem.js
cat models/Order.js

# Edit connection string
notepad .env
```

---

## 🆘 Common Issues & Solutions

| Problem | Solution |
|---------|----------|
| `.env` file not found | Check it exists in same folder as `package.json` |
| Connection times out | Whitelist IP in Network Access (or use "Allow Anywhere") |
| "Bad auth" error | Check username/password in connection string matches user in MongoDB |
| Seed script fails | Make sure connection test passes first |
| Can't see data in Compass | Verify connection string and try "Allow Anywhere" whitelist |

---

## 🎉 Congratulations!

You now have:
- ✅ MongoDB Atlas cluster created
- ✅ Database user configured
- ✅ Connection string saved in `.env`
- ✅ Database seeded with sample data
- ✅ All Mongoose models ready to use

**Your database infrastructure is complete!**

---

## 📞 Help & Resources

- **MongoDB Docs**: https://docs.mongodb.com/
- **Mongoose Docs**: https://mongoosejs.com/
- **MongoDB Atlas Tutorial**: https://docs.atlas.mongodb.com/getting-started/
- **Node.js Driver**: https://docs.mongodb.com/drivers/node/

---

**Ready to build your backend? Start creating Express routes!** 🚀
