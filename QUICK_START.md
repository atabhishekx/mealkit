# ⚡ QUICK START GUIDE

## 🚀 Get Running in 5 Minutes

### 1. Install Node.js & MongoDB Setup

**Get Node.js:**
- Download from https://nodejs.org/ (LTS version)
- Install and verify: `node --version`

**MongoDB Atlas (Cloud):**
- Sign up: https://www.mongodb.com/cloud/atlas
- Create FREE cluster (M0 Sandbox)
- Create user: `mealkit` / `MealKit@2024`
- Get connection string

---

### 2. Configure Project

```bash
# Open terminal in project folder
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb+srv://mealkit:MealKit@2024@cluster0.xxxxx.mongodb.net/meal-kit?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
SESSION_SECRET=mysecretkey123
```

---

### 3. Start Server

```bash
npm run dev
```

Wait for:
```
✅ MongoDB connected successfully
📦 Seeding sample meal kits...
✅ Sample data seeded successfully!
```

---

### 4. Open Website

**👉 http://localhost:5000**

---

## 📝 What You Can Do

✅ Browse 6 meal kits with beautiful cards  
✅ Filter by category (Veg/Non-Veg/Vegan)  
✅ View recipes with detailed steps  
✅ Add items to cart  
✅ Sign up / Login  
✅ Place orders  
✅ Track order history  

---

## 🎨 Design Features

- 🌿 Soft green & beige colors
- 🎭 Smooth hover animations
- 📱 Mobile responsive
- ✨ Modern card layouts
- 🎯 Clean typography

---

## 🛠 Troubleshooting

**MongoDB not connecting?**
- Check `.env` file has correct connection string
- Verify IP whitelisting in MongoDB Atlas
- Test credentials are correct

**Port already in use?**
- Change PORT in `.env` to 5001

**npm install fails?**
- Delete `node_modules` folder
- Run: `npm cache clean --force`
- Try: `npm install` again

---

## 📚 Full Guide

See `README.md` for:
- Detailed setup instructions
- API documentation
- Customization guide
- Technology stack info

---

**Enjoy! 🍱**
