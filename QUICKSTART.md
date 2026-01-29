# 🚀 Quick Start Guide

## Run Locally (Easiest!)

### Option 1: Using the start script
```bash
cd /home/sailesh/Music/expense-tracker-app
./start.sh
```

### Option 2: Python Server
```bash
cd /home/sailesh/Music/expense-tracker-app
python3 -m http.server 8000
```
Then open: http://localhost:8000

### Option 3: Direct File
Just double-click `index.html` or run:
```bash
xdg-open /home/sailesh/Music/expense-tracker-app/index.html
```

---

## Deploy to Internet (Free!)

### 🌐 Netlify (Recommended - Easiest)
1. Go to https://app.netlify.com/drop
2. Drag the `expense-tracker-app` folder
3. Done! You get a free URL like: `https://your-app.netlify.app`

### 🔺 Vercel
```bash
npm i -g vercel
cd expense-tracker-app
vercel --prod
```

### 📄 GitHub Pages
```bash
cd expense-tracker-app
git init
git add .
git commit -m "Initial commit"
gh repo create expense-tracker --public --source=. --push
# Enable Pages in repo settings
```

### ⚡ Surge
```bash
npm install -g surge
cd expense-tracker-app  
surge
```

---

## 📁 Your Folder Location
```
/home/sailesh/Music/expense-tracker-app/
├── index.html  ← Main app (open this!)
├── README.md   ← Full documentation
└── start.sh    ← Quick start script
```

---

## ✨ Features
- ✅ Add income/expenses
- ✅ Real-time calculations
- ✅ Search transactions
- ✅ Color-coded (green=income, red=expense)
- ✅ Data saves automatically
- ✅ Works offline
- ✅ No installation needed!

---

**Need help? Check README.md for detailed instructions!**
