# Clarinova Global Solutions Website

A modern, professional fintech website built with React and Vite.

## Features

- **Modern UI/UX**: Dark mode aesthetic with glassmorphism effects.
- **Mobile First**: Fully responsive design for all devices.
- **Dynamic Content**: All text content is stored in JSON files for easy updates.
- **SEO Optimized**: Meta tags and titles for every page.
- **Fast Performance**: Built with Vite.

## Setup Instructions

1.  **Prerequisites**: Ensure you have Node.js installed.
2.  **Install Dependencies**:
    ```bash
    npm install
    # If using React 19 with incompatible packages:
    npm install --legacy-peer-deps
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  **Build for Production**:
    ```bash
    npm run build
    ```

## Customization

### Content
Edit the JSON files in `src/data/` to update text, contact info, and lists.
- `company.json`: Global info like phone, email, and supported platforms.
- `about.json`, `vision.json`, etc.: Page-specific content.

### Styling
- `src/styles/global.css`: Global variables (colors, fonts) and reset styles.
- `src/components/Layout.css`: Header and Footer styles.
- `src/pages/Home.css`: Homepage specific styles.

### Logo
To update the logo, modify `src/components/Logo.jsx` or replace it with an image file.

## Technologies
- React
- React Router DOM
- React Helmet Async (for SEO)
- Lucide React (for Icons)
- Vite
"# Website-Source-Code-for-Clarinova" 
