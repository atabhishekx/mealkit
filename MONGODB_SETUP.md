# MongoDB Atlas Setup Guide

## Step-by-Step Visual Guide

### 1. Create Free MongoDB Cluster

**URL:** https://www.mongodb.com/cloud/atlas

1. Click "Sign Up" button
2. Fill form (email, password, name)
3. Verify email
4. Click "Create an Organization"
5. Name: "MealKit Project"
6. Continue → Create Project
7. Click the "Build a Database" button
8. Choose **FREE (M0)** tier
9. Select **AWS** provider
10. Pick region (e.g., **ap-south-1** for India)
11. Click **Create Cluster**
    - Wait 5-10 minutes for deployment

---

### 2. Create Database User

**Sidebar → Database Access**

1. Click **Add New Database User**
2. Fill fields:
   ```
   Username: mealkit
   Password: MealKit@2024
   ```
3. Set role: **Atlas admin**
4. Click **Add User**

**Save credentials securely!**

---

### 3. Allow Network Access

**Sidebar → Network Access**

1. Click **Add IP Address**
2. Select **Allow Access from Anywhere** (0.0.0.0/0)
3. Click **Confirm**

⚠️ *For production, restrict to your IP*

---

### 4. Get Connection String

**Clusters page → Click "Connect"**

Select: **Connect your application**

```
mongodb+srv://mealkit:MealKit@2024@cluster0.xxxxx.mongodb.net/meal-kit?retryWrites=true&w=majority
```

---

### 5. Add to .env

Create file named `.env` in project root:

```
MONGODB_URI=mongodb+srv://mealkit:MealKit@2024@cluster0.xxxxx.mongodb.net/meal-kit?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
SESSION_SECRET=your_random_secret_key_here
```

---

## ✅ Test Connection

```bash
npm install
npm run dev
```

Look for:
```
✅ MongoDB connected successfully
```

---

## 🎉 Done!

Your database is now connected to the application.

All sample meal data will auto-seed on first run!

---

## 📱 View Data (Optional)

### Using MongoDB Compass

1. Download: https://www.mongodb.com/products/compass
2. Click "New Connection"
3. Paste your connection string
4. Click "Connect"
5. Navigate to `meal-kit` database
6. Browse collections: `products`, `users`, `orders`

### Using MongoDB Atlas

In Atlas dashboard:
- Collections tab → View data
- Real-time query results
- No installation needed

---

## 🔐 Security Tips

- ✅ Never share `.env` file
- ✅ Never commit `.env` to GitHub
- ✅ Keep passwords secure
- ✅ For production: Use IP whitelist instead of 0.0.0.0/0
- ✅ Rotate credentials periodically

---

Need help? See `README.md` for troubleshooting!
