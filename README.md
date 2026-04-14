# Scotland's International Yoga Day 2026 🧘‍♀️

A beautiful, responsive website celebrating Scotland's International Yoga Day with two distinct theme variations.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3.1-61dafb)
![Vite](https://img.shields.io/badge/Vite-6.3.5-646cff)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1.12-38bdf8)

## 🎨 Two Theme Variations

### Theme 1: Traditional Elegance
- **Primary**: Deep Thistle Purple (#6b4c9a)
- **Secondary**: Slate Grey (#7c8a99)  
- **Accent**: Soft Seafoam Green (#89ccc4)
- **Mood**: Professional, calming, heritage-inspired

### Theme 2: Modern Vitality
- **Primary**: Warm Amber (#d97706)
- **Secondary**: Coral (#ec6b5e)
- **Accent**: Turquoise (#06b6d4)
- **Mood**: Energetic, contemporary, vibrant

**Switch between themes** using the button in the top-right corner!

## ✨ Features

- 🎭 Two complete theme variations with live switching
- 🎬 Smooth scroll animations with Framer Motion
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎨 Tailwind CSS 4 for styling
- 🖼️ High-quality imagery from Unsplash
- ♿ Accessible and SEO-friendly
- 🔧 TypeScript for type safety

## 📦 Tech Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.12
- **Animation**: Motion (Framer Motion) 12.23.24
- **Icons**: Lucide React
- **Language**: TypeScript

## 🚀 Quick Deploy to Vercel

### Method 1: Vercel CLI (5 minutes)

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd /workspaces/default/code

# Login and deploy
vercel login
vercel --prod
```

### Method 2: GitHub + Vercel

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/scotland-yoga-day.git
git push -u origin main

# Then go to vercel.com and import your repo
```

**See detailed instructions in:**
- `QUICK_DEPLOY.md` - Quick reference
- `DEPLOYMENT.md` - Full deployment guide
- `VERCEL_SETUP.txt` - Complete setup instructions
- `PRE_DEPLOYMENT_CHECKLIST.md` - Pre-deploy checklist

## 🧪 Test Locally

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open http://localhost:5173
```

## 📂 Project Structure

```
/
├── index.html                    # Entry HTML
├── src/
│   ├── main.tsx                 # React entry point
│   ├── app/
│   │   ├── App.tsx             # Main app with both themes
│   │   └── components/          # React components
│   ├── styles/
│   │   ├── theme.css           # Theme variables
│   │   ├── index.css           # Base styles
│   │   ├── fonts.css           # Font imports
│   │   └── tailwind.css        # Tailwind base
│   └── imports/                 # Assets (PDF, images)
├── vercel.json                  # Vercel config
├── vite.config.ts              # Vite config
└── package.json                # Dependencies
```

## 📄 Page Sections

1. **Hero** - Full-bleed image with event title and CTAs
2. **Elevating Scotland** - Event overview and mission
3. **Three Pillars** - Community, Workplace Wellness, Fun
4. **Corporate Wellness** - Sponsorship opportunities
5. **Event Highlights** - Four main event types
6. **Footer** - Email signup and contact info

## 🎨 Design Features

- **Full-bleed hero** with real yoga imagery
- **Sticky navigation** with scroll-triggered opacity
- **Motion animations** on scroll and hover
- **Icon-driven sections** using Lucide React
- **Interactive cards** with hover states
- **Theme persistence** via data attributes
- **Smooth transitions** between all states

## 🌐 After Deployment

Your site will be live at: `https://your-project-name.vercel.app`

Features included:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Continuous deployment
- ✅ Preview deployments
- ✅ Analytics (optional)

## 🛠️ Development

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 📝 License

Private project - All rights reserved

## 👏 Credits

- **Images**: Unsplash contributors
- **Icons**: Lucide Icons
- **Fonts**: System fonts
- **Hosting**: Vercel

---

**Questions?** Check the deployment guides in the project root:
- `QUICK_DEPLOY.md`
- `DEPLOYMENT.md`
- `VERCEL_SETUP.txt`
- `PRE_DEPLOYMENT_CHECKLIST.md`
