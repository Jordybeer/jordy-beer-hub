# Jordy.beer Hub

A modern, Apple-inspired link hub for all Jordy.beer subdomains. Built with Next.js 14, Tailwind CSS, and smooth animations.

## Features

- 🎨 Apple-inspired minimalist design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🌓 Automatic dark/light mode support
- ✨ Smooth animations and hover effects
- 🎯 Clean, glassmorphic cards
- 🚀 Optimized performance with Next.js 14
- 🎨 Animated particle background

## Subdomains

- **FX** - Effects & Visual Tools
- **Tools** - Utility Collection
- **Trade** - Trading Platform
- **Tracker** - Data Monitoring
- **Data** - Analytics Dashboard
- **ADC** - Advanced Development Console
- **Jobs** - Career Opportunities

## Getting Started

### Installation

```bash
npm install
# or
yarn install
```

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Deployment

This project is optimized for deployment on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Jordybeer/jordy-beer-hub)

## Customization

### Adding/Removing Links

Edit the `links` array in `app/page.tsx`:

```typescript
const links = [
  {
    id: 'your-id',
    title: 'Your Title',
    description: 'Your Description',
    url: 'https://subdomain.jordy.beer',
    gradient: 'from-color-500 to-color-500',
    icon: '🎯',
  },
  // ...
]
```

### Customizing Colors

Tailwind gradient classes are used throughout. Modify the `gradient` property in each link object or extend the theme in `tailwind.config.ts`.

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Animations**: Custom CSS + Canvas API

## License

MIT
