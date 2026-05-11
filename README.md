# JMeter Functional Analyzer

A modern, web-based tool for analyzing JMeter CSV Aggregate Reports. This tool specializes in correlating failures between "Home" page requests and "CreateQuery" dataset requests, providing actionable insights into manufacturer-specific issues.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd jmeter-analyzer
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:
```bash
npm run dev
```
Once the server starts, open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

### Building for Production

To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist` directory. You can preview the production build locally with:
```bash
npm run preview
```

## 📊 Features

- **CSV Parsing**: Upload JMeter Aggregate Report CSV files directly in the browser.
- **KPI Dashboard**:
  - Total and Failed CreateQuery counts.
  - Identification of Manufacturers with 0% success rates.
  - Top repeated and top failing Dataset IDs.
  - Largest response identification by byte count.
- **Detailed Analytics Tables**:
  - **CreateQuery Failures**: Every dataset request that returned 100% errors.
  - **Home Failures**: Manufacturers whose Home page requests failed.
  - **Correlation Analysis**: Identifies manufacturers where both Home and CreateQuery failed vs. where only Home failed.
  - **Performance Monitoring**: Lists all requests exceeding 5 seconds in average response time.

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Parsing**: [PapaParse](https://www.papaparse.com/) for robust CSV processing.
- **Styling**: Vanilla CSS with modern aesthetics.

## 📂 Project Structure

- `src/logic/`: Contains the core analysis algorithms (`analyzer.js`) and CSV parsing logic.
- `src/components/`: Reusable React components for the UI (KPI cards, data tables, etc.).
- `src/styles/`: Global and component-specific CSS.
- `public/`: Static assets.

## 📄 License

This project is private. All rights reserved.
