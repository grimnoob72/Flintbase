# FlintBase - Business Dashboard & Analytics

FlintBase is a **minimal, zero-config** business dashboard and analytics system designed for SaaS founders, investors, and business owners. It provides deep insights into business health, profitability, and growth trends with a clean, Apple-style UI.

## ✨ Features

- 📊 **Multi-Business Tracking**: Manage multiple business profiles from a single dashboard.
- 📈 **Visual Analytics**: Interactive Line, Bar, and Pie charts to track revenue and profit trends.
- ⚡ **Health Score (0–100)**: Real-time business performance indicator based on profitability and growth.
- 📈 **Investor Dashboard**: specialized view for pitching with **Burn Rate**, **LTV**, **CAC**, and **Unit Economics**.
- 🤖 **AI-like Insights**: Automated warnings and suggestions for low margins or high expenses.
- 🎯 **Goals System**: Set profit targets and track progress with "Goal Achieved" milestones.
- 📄 **Professional Reports**: Generate and download PDF performance summaries.
- 📥 **Data Management**: Full CSV Import/Export support for bulk data handling.
- 🌓 **Dark/Light Mode**: Beautiful, minimal UI that adapts to your preference.
- 🖥️ **Desktop App**: Standalone Windows EXE for a native desktop experience.

## 🚀 Quick Start (Zero Config)

FlintBase now uses **Local Storage** for data persistence. This means you can start tracking immediately without setting up any databases or payment gateways.

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## 🖥️ FlintBase Desktop App (EXE)

You can run FlintBase as a standalone desktop application.

### How to Build the EXE:
1. Navigate to the app folder:
   ```bash
   cd "Flintbase App"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the portable EXE:
   ```bash
   npm run build
   ```
4. Find your generated `.exe` file in `Flintbase App/dist`.

> **Tip**: The web version also includes a "Download App" button on the login page for easy access.

## 🌍 Hosting on Netlify

### 🚀 Recommended: GitHub Integration (Easiest)
If `npm run build` does not work on your computer, use this method. Netlify will build the project for you on its servers.

1.  **Upload to GitHub**: Create a repository and upload all your project files there.
2.  **Connect to Netlify**: Go to [Netlify](https://www.netlify.com/), click "Add new site" -> "Import an existing project", and select your GitHub repo.
3.  **Done**: Netlify will detect the `netlify.toml` file and deploy your site automatically.

### ⚡ Alternative: Netlify Drop (Requires Local Build)
Use this only if you can successfully run `npm run build` locally:
2. Connect the repository to [Netlify](https://www.netlify.com/).
3. Netlify will automatically use the `netlify.toml` settings to deploy your site.

## 🛠️ Next Steps & Roadmap

- **Predictive AI**: Moving from rule-based to LLM-powered (OpenAI/Gemini) financial forecasting.
- **Third-Party Sync**: Automatic data import from Stripe, Shopify, or Tally.
- **Mobile App**: Wrapping the core with Capacitor/React Native for iOS and Android.

## 📄 License
MIT
