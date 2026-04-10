# Bumgal1 Florist Website

A beautiful, modern florist website built with React, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Page** - Engaging hero section with services and benefits
- 📅 **Events Page** - Showcase upcoming workshops and special occasions
- 🖼️ **Gallery Page** - Dynamic image gallery with category filtering
- 📝 **Blog Page** - Share tips, trends, and floral inspiration
- ℹ️ **About Page** - Company origin story, philosophy, values, and team
- 📧 **Contact Page** - Contact form with business information

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool
- **Lucide React** - Beautiful icons

## Design Features

- Elegant typography with Cormorant Garamond and Jost fonts
- Nature-inspired color palette (sage, forest green, cream, terracotta)
- Smooth animations and transitions
- Fully responsive design
- Mobile-friendly navigation

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
florist-website/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Events.tsx
│   │   ├── Gallery.tsx
│   │   ├── Blog.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## Customization

### Colors

Edit the color palette in `tailwind.config.js`:

```js
colors: {
  sage: '#8B9B7E',
  forest: '#2D3E2C',
  cream: '#F7F3E9',
  blush: '#E8C5B5',
  terracotta: '#D4825C',
  charcoal: '#2C2C2C',
}
```

### Fonts

Change fonts in `src/index.css` by updating the Google Fonts import.

### Content

Update content directly in the page components located in `src/pages/`.

## License

© 2026 Bumgal1. All rights reserved.