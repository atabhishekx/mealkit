# ✅ Setup Verification Checklist

Use this to verify your project is correctly set up before running.

## 📋 Pre-Installation

- [ ] Node.js installed (run `node --version` - should be v14+)
- [ ] MongoDB Atlas account created
- [ ] MongoDB cluster created (FREE M0 tier)
- [ ] Database user created (mealkit / MealKit@2024)
- [ ] IP address whitelisted (0.0.0.0/0)
- [ ] Connection string copied from MongoDB Atlas

---

## 📁 File Structure

```
meal-kit-website/
├── ✅ models/
│   ├── User.js
│   ├── Product.js
│   └── Order.js
├── ✅ routes/
│   ├── auth.js
│   ├── products.js
│   └── orders.js
├── ✅ views/
│   ├── index.html
│   ├── cart.html
│   ├── orders.html
│   └── auth.html
├── ✅ public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── auth.js
│   └── images/
├── ✅ server.js
├── ✅ package.json
├── ✅ .env.example
├── ✅ .gitignore
├── ✅ README.md
├── ✅ QUICK_START.md
├── ✅ MONGODB_SETUP.md
└── ✅ SETUP_CHECKLIST.md (this file)
```

---

## 🔧 Configuration Steps

- [ ] **npm install** completed
- [ ] **.env file created** (copy from .env.example)
- [ ] **MONGODB_URI** added to .env
- [ ] **PORT** set to 5000
- [ ] **SESSION_SECRET** set to random string
- [ ] **.env file NOT committed to git**

---

## 🚀 Launch Verification

Run: `npm run dev`

Expected outputs:
- [ ] No console errors
- [ ] Server listening on port 5000
- [ ] "✅ MongoDB connected successfully"
- [ ] "📦 Seeding sample meal kits..."
- [ ] "✅ Sample data seeded successfully!"

---

## 🌐 Browser Test

Navigate to: **http://localhost:5000**

Expected features working:
- [ ] Homepage loads with hero section
- [ ] Navbar visible with MealKit logo
- [ ] 6 meal kits displayed in grid
- [ ] Filter buttons work (All, Vegetarian, Non-Veg, Vegan)
- [ ] "View Recipe" buttons open modals
- [ ] Cart count updates on navbar
- [ ] "Add Kit" buttons add items to cart

---

## 🛒 Shopping Flow Test

1. [ ] Click "Add Kit" on any meal
2. [ ] Notification appears: "added to cart! 🎉"
3. [ ] Cart count increments in navbar
4. [ ] Click "Cart" in navbar
5. [ ] Item appears in cart with quantity controls
6. [ ] Can adjust quantity
7. [ ] Order summary shows total price
8. [ ] Can remove items

---

## 🔐 Authentication Test

1. [ ] Click "Login" button
2. [ ] Auth page loads with login/signup forms
3. [ ] Fill signup form with new account
4. [ ] Click "Sign Up"
5. [ ] Redirects to homepage
6. [ ] Navbar shows username instead of "Login"
7. [ ] Click username → shows "Logout?" prompt

---

## 📦 Order Test

1. [ ] Add meal kits to cart
2. [ ] Navigate to /cart
3. [ ] Fill delivery address
4. [ ] Click "Proceed to Checkout"
5. [ ] Notification: "Order placed successfully! 🎉"
6. [ ] Redirected to /orders page
7. [ ] Order appears with status "PENDING"
8. [ ] Shows order items and total

---

## 🎨 UI/UX Verification

- [ ] Colors are soft green & beige
- [ ] Cards have shadow effects
- [ ] Hover effects work smoothly
- [ ] Animations are visible
- [ ] Mobile responsive (test on F12 responsive mode)
- [ ] No console errors (F12 → Console)
- [ ] Fast page load times

---

## 🗄️ Database Verification

### Option 1: MongoDB Compass

1. [ ] Download MongoDB Compass
2. [ ] Connect with connection string
3. [ ] Database "meal-kit" exists
4. [ ] Collections visible:
   - [ ] products (6 items)
   - [ ] users (1+ items after signup)
   - [ ] orders (1+ items after checkout)

### Option 2: MongoDB Atlas UI

1. [ ] Log into MongoDB Atlas
2. [ ] Click Collections
3. [ ] See all data in real-time

---

## 📱 Responsive Test

Test on different screen sizes (DevTools Ctrl+Shift+M):

- [ ] Desktop (1200px+): Works perfectly
- [ ] Tablet (768px-1199px): Grid adjusts, menu works
- [ ] Mobile (< 768px): 1 column, hamburger menu

---

## 🐛 Troubleshooting Checklist

If something doesn't work:

### MongoDB Connection Error
- [ ] Check MONGODB_URI in .env
- [ ] Verify username/password are correct
- [ ] Check IP address whitelist
- [ ] Try connecting with MongoDB Compass

### npm install fails
- [ ] Delete node_modules folder
- [ ] Run: `npm cache clean --force`
- [ ] Run: `npm install` again

### Port 5000 already in use
- [ ] Change PORT in .env
- [ ] Kill process using port 5000
- [ ] Or use different port (5001, 5002, etc)

### Items not showing in cart
- [ ] Open DevTools (F12)
- [ ] Check Console for errors
- [ ] Clear localStorage: type in console: `localStorage.clear()`
- [ ] Refresh page

### Cannot add products
- [ ] Check browser console for errors
- [ ] Verify API endpoints: http://localhost:5000/api/products
- [ ] Check server logs for API errors

---

## 🎉 All Systems Go?

If all checkboxes are checked, you're ready to:

✅ Share the project  
✅ Make customizations  
✅ Deploy to production  
✅ Add new features  

---

## 📞 Still Stuck?

1. Check `README.md` for detailed documentation
2. Check `QUICK_START.md` for quick fixes
3. Check `MONGODB_SETUP.md` for database issues
4. Review browser console (F12)
5. Review server logs in terminal

---

**Happy Coding! 🍱**
