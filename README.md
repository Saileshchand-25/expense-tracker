# 💰 Expense Tracker - React App

A beautiful, modern expense tracker built with pure HTML, CSS, and React.js (via CDN).

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- ✅ Track income and expenses
- ✅ Real-time balance calculation
- ✅ Search/filter transactions
- ✅ Color-coded transactions (Green for income, Red for expenses)
- ✅ Data persistence with localStorage
- ✅ Responsive design
- ✅ No build tools required!

## 📁 Project Structure

```
expense-tracker-app/
├── index.html          # Main application file
└── README.md           # This file
```

## 🚀 How to Run

### Method 1: Direct File Open (Easiest)
Simply double-click `index.html` or open it in your browser:
```
file:///path/to/expense-tracker-app/index.html
```

### Method 2: Python HTTP Server
```bash
cd expense-tracker-app
python3 -m http.server 8000
```
Then visit: http://localhost:8000

### Method 3: Node.js HTTP Server
```bash
cd expense-tracker-app
npx http-server -p 8000
```
Then visit: http://localhost:8000

### Method 4: PHP Server
```bash
cd expense-tracker-app
php -S localhost:8000
```
Then visit: http://localhost:8000

### Method 5: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🌐 Deploy to Web

### Deploy to Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `expense-tracker-app` folder
3. Your site is live!

### Deploy to Vercel (Free)
```bash
npm i -g vercel
cd expense-tracker-app
vercel
```

### Deploy to GitHub Pages
1. Create a new GitHub repository
2. Upload the files
3. Go to Settings > Pages
4. Select main branch and save
5. Your site will be live at: `https://username.github.io/repo-name`

### Deploy to Surge (Free)
```bash
npm install -g surge
cd expense-tracker-app
surge
```

## 💡 How to Use

1. **Add Income**: Enter description and positive amount (e.g., 5000)
2. **Add Expense**: Enter description and negative amount (e.g., -200)
3. **Search**: Type in the search box to filter transactions
4. **Remove**: Click "Remove" button on any transaction
5. **Data Persists**: Your data is saved automatically in browser storage

## 🎨 Customization

### Change Colors
Edit the CSS in `index.html`:
```css
/* Line 73: Income/Budget color */
.card-amount.income {
    color: #4CAF50;  /* Change this */
}

/* Line 68: Expense color */
.card-amount.expense {
    color: #f44336;  /* Change this */
}
```

### Change Currency Symbol
Replace all `₹` with your currency symbol in the HTML.

## 🔧 Tech Stack

- **React 18** - UI library (loaded via CDN)
- **Babel Standalone** - JSX transformation
- **LocalStorage API** - Data persistence
- **CSS3** - Modern styling
- **HTML5** - Semantic markup

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

## 📄 License

MIT License - feel free to use this project however you like!

## 🤝 Contributing

Feel free to fork and improve this project!

## 📧 Support

If you have any questions, feel free to open an issue.

---

**Made with ❤️ using React.js**
# expense-tracker
