# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# SAWEB - Professional Web Development Landing Page

A modern, responsive landing page for SAWEB, a web development service brand. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Architecture**: Clean and maintainable React TypeScript codebase
- **Responsive Design**: Mobile-first approach that works on all devices
- **Smooth Animations**: Beautiful transitions and animations using Framer Motion
- **Professional UI**: Clean, trustworthy design showcasing high-quality web development
- **Performance Optimized**: Fast loading times and optimized for SEO

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Linting**: ESLint

## 📋 Sections

1. **Header**: Navigation with smooth scroll and mobile menu
2. **Hero**: Eye-catching intro with call-to-action buttons
3. **Services**: Comprehensive service offerings with features
4. **Portfolio Preview**: Showcase of recent projects
5. **About Us**: Company story, values, and statistics
6. **Call-to-Action**: Compelling section to drive conversions
7. **Footer**: Contact information and additional links

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful gradient overlays and text effects
- **Animated Elements**: Floating particles, scroll indicators, and hover effects
- **Professional Color Scheme**: Blue, purple, and yellow accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Cards & Components**: Consistent design language throughout

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd saweb
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173` (or the port shown in terminal)

## 📦 Build

To build the project for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🔧 Development

### Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── PortfolioPreview.tsx
│   ├── About.tsx
│   ├── CallToAction.tsx
│   └── Footer.tsx
├── pages/              # Page components
│   └── LandingPage.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main App component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

### Custom Styling

The project uses Tailwind CSS v4 with custom CSS variables for brand colors:

- `--brand-primary`: Main blue color
- `--brand-secondary`: Darker blue
- `--brand-accent`: Orange/yellow accent
- `--text-primary`: Dark gray for text
- `--text-secondary`: Light gray for secondary text

### Animation System

Framer Motion is used throughout for:

- Page transitions and scroll animations
- Hover effects on interactive elements
- Staggered animations for lists and grids
- Background particle effects

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Performance

- Lazy loading for images
- Optimized animations with Framer Motion
- Efficient re-renders with React best practices
- Tailwind CSS purged for minimal bundle size

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

For any questions or support, please contact:

- Email: hello@saweb.dev
- Website: [SAWEB](https://saweb.dev)
