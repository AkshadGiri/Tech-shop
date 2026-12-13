# ⚡ TechShop

**🔗 Live demo: https://react-tech-shop-kappa.vercel.app**

A modern, animated e-commerce demo built with **React 18, Redux Toolkit, React Router and Framer Motion**.

## Features
- Dark neon "glass" UI with animated gradient blobs, moving grid and a cursor glow
- Staggered headline reveal, parallax hero orbit, scroll progress bar, scroll-triggered reveals
- 3D tilt product cards, animated page transitions, spring-animated drawers
- **Guided walkthrough**: a first-visit welcome prompt and a 7-step spotlight tour (replay it from the **Tour** button; arrow keys and Esc work)
- Product search, brand pills, price slider, free-shipping toggle and sorting, with animated re-layout
- Quick-cart drawer, add-to-cart toasts, a free-shipping progress bar and a cart saved in localStorage
- Responsive, and honours `prefers-reduced-motion`

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Deploy
Import the repo on [Vercel](https://vercel.com/new). It detects Vite automatically, and `vercel.json` handles SPA routing.
