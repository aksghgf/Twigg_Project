# 📊 Portfolio Performance Tracker

A comprehensive React application for tracking investment portfolio performance, analyzing gains/losses, and simulating new purchases. Built with React, TailwindCSS, and Vite.

## 🚀 Live Demo

**[View Live Demo on Netlify](https://your-app-name.netlify.app)**

## ✨ Features

### 📈 Portfolio Management
- **Real-time calculations** for stocks and mutual funds
- **Portfolio summary** with total value, invested amount, and overall gain/loss
- **Color-coded performance** indicators (green for gains, red for losses)

### 🛠️ Interactive Features
- **Dynamic sorting** by symbol, gain %, gain/loss ($), or current value
- **Buy simulation** form to add new assets
- **Responsive design** that works on desktop and mobile
- **Real-time updates** when adding new investments

### 📊 Asset Types Supported
- **Stocks**: Shares with purchase price and current price
- **Mutual Funds**: Units with NAV and current price
- **Extensible architecture** for future asset types

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TailwindCSS** - Styling
- **Vite** - Build tool and dev server
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Installation

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/portfolio-performance-tracker.git
   cd portfolio-performance-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🚀 Deployment

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy options:**
   - **Drag & Drop**: Drag the `dist` folder to Netlify
   - **Git Integration**: Connect your GitHub repo to Netlify
   - **CLI**: Use `netlify deploy --prod --dir=dist`

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

## 📁 Project Structure

```
portfolio-performance-tracker/
├── src/
│   ├── main.jsx          # React entry point
│   └── index.css         # TailwindCSS styles
├── App.jsx               # Main App component
├── PortfolioPerformance.jsx  # Portfolio component
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # TailwindCSS configuration
├── postcss.config.js     # PostCSS configuration
└── README.md             # Project documentation
```

## 🎯 Usage Examples

### Sample Portfolio Data
```javascript
const portfolioData = [
  { symbol: 'AAPL', shares: 10, purchasePrice: 150, currentPrice: 175 },
  { symbol: 'GOOGL', shares: 5, purchasePrice: 2500, currentPrice: 2700 },
  { symbol: 'TSLA', shares: 8, purchasePrice: 800, currentPrice: 750 },
  { symbol: 'HDFC AMC', type: 'MF', units: 8, nav: 8, currentPrice: 11 },
];
```

### Adding New Assets
1. Select asset type (Stock or Mutual Fund)
2. Enter symbol (e.g., "MSFT")
3. Enter quantity (shares or units)
4. Enter purchase price (or NAV for mutual funds)
5. Click "Buy" to add to portfolio

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

##  Customization

### Adding New Asset Types
1. Update `calculatePerformance()` function
2. Modify form fields in buy simulation
3. Update table rendering logic

### Styling
All styling uses TailwindCSS classes. Modify colors, layout, and typography by changing the className attributes.

##  Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Bundled with [Vite](https://vitejs.dev/)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

⭐ **Star this repository if you found it helpful!**
