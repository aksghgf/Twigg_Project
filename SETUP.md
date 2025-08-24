# 🚀 Quick Setup Guide

## Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

## Step-by-Step Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
The application will automatically open in your default browser at:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure
```
├── src/
│   ├── main.jsx          # React entry point
│   └── index.css         # TailwindCSS styles
├── App.jsx               # Main App component
├── PortfolioPerformance.jsx  # Portfolio component
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # TailwindCSS configuration
└── postcss.config.js     # PostCSS configuration
```

## Features You'll See
- 📊 Portfolio Summary with totals
- 📈 Asset table with sorting
- 🛠️ Buy simulation form
- 📱 Responsive design
- 🎨 Modern UI with TailwindCSS

## Troubleshooting

### If you get dependency errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

### If the dev server doesn't start:
```bash
npm run dev -- --host
```

### For Windows users:
```bash
npm run dev
```
Then manually open: http://localhost:3000

## Ready to Use! 🎉
The portfolio tracker is now running and ready for you to:
- View your sample portfolio data
- Sort assets by different criteria
- Simulate buying new assets
- See real-time calculations
