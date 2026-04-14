# Deploying Scotland Yoga Day Website to Vercel

This guide will help you deploy the Scotland's International Yoga Day website to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (free tier works perfectly)
- Git installed on your computer

## Step-by-Step Deployment Instructions

### Option 1: Deploy via Vercel CLI (Fastest)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Navigate to your project directory**:
   ```bash
   cd /workspaces/default/code
   ```

3. **Login to Vercel**:
   ```bash
   vercel login
   ```

4. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? `scotland-yoga-day` (or your preferred name)
   - In which directory is your code located? `./`
   - Want to override settings? **N**

5. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via GitHub + Vercel Dashboard

1. **Initialize Git repository** (if not already done):
   ```bash
   cd /workspaces/default/code
   git init
   git add .
   git commit -m "Initial commit: Scotland Yoga Day website"
   ```

2. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Name it `scotland-yoga-day` (or your preferred name)
   - Don't initialize with README, .gitignore, or license
   - Click "Create repository"

3. **Push your code to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/scotland-yoga-day.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy on Vercel**:
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: **Vite**
     - Build Command: `pnpm build`
     - Output Directory: `dist`
     - Install Command: `pnpm install`
   - Click "Deploy"

5. **Wait for deployment** (usually takes 1-2 minutes)

6. **Access your live site**:
   - Vercel will provide a URL like: `https://scotland-yoga-day.vercel.app`
   - You can also add a custom domain in Vercel settings

## Project Structure

```
/workspaces/default/code/
├── index.html              # Entry HTML file
├── src/
│   ├── main.tsx           # React entry point
│   ├── app/
│   │   ├── App.tsx        # Main application component
│   │   └── components/    # React components
│   ├── styles/
│   │   ├── index.css      # Base styles
│   │   ├── theme.css      # Theme variables (Traditional & Modern)
│   │   ├── fonts.css      # Font imports
│   │   └── tailwind.css   # Tailwind base
│   └── imports/           # Assets (PDF, images)
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
└── vercel.json            # Vercel configuration

## Features

✅ Two theme variations (Traditional Elegance & Modern Vitality)
✅ Smooth scroll animations with Framer Motion
✅ Fully responsive design
✅ Interactive theme switcher
✅ Optimized for performance
✅ SEO-friendly

## Environment Variables

No environment variables needed for this deployment.

## Troubleshooting

### Build fails on Vercel

1. Check that all dependencies are in `package.json`
2. Verify `pnpm-lock.yaml` is committed
3. Check Vercel build logs for specific errors

### Images not loading

- All images use Unsplash URLs - ensure your deployment has internet access
- Check browser console for CORS or loading errors

### Theme not switching

- Clear browser cache
- Check browser console for JavaScript errors

## Custom Domain Setup (Optional)

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow Vercel's DNS configuration instructions

## Support

For issues with:
- Vercel deployment: https://vercel.com/docs
- Project code: Check the main documentation

---

**Estimated deployment time**: 5-10 minutes
**Cost**: Free on Vercel's hobby tier
