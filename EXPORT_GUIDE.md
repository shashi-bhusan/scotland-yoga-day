# 📦 Export Guide for Cursor Setup

This guide shows exactly which files to export and how to set up the project in Cursor.

## 🎯 Files to Export (Essential Only)

### ✅ Must Copy (26 files)

```bash
# Root Configuration Files (9 files)
package.json
pnpm-lock.yaml
vite.config.ts
postcss.config.mjs
vercel.json
index.html
.gitignore
.npmrc
pnpm-workspace.yaml

# Source Code (4 files)
src/main.tsx
src/app/App.tsx
src/app/components/figma/ImageWithFallback.tsx

# Styles (4 files)
src/styles/index.css
src/styles/theme.css
src/styles/fonts.css
src/styles/tailwind.css

# Assets (2 files)
src/imports/image-0.png
src/imports/Scotland_Yoga_Day_Website.pdf

# Documentation (7 files - OPTIONAL)
README.md
DEPLOYMENT.md
QUICK_DEPLOY.md
VERCEL_SETUP.txt
PRE_DEPLOYMENT_CHECKLIST.md
PROJECT_STRUCTURE.md
EXPORT_GUIDE.md
```

### ❌ Do NOT Copy

- `node_modules/` folder (auto-installed)
- `dist/` folder (auto-generated on build)
- `__figma__entrypoint__.ts` (Figma-specific)
- `default_shadcn_theme.css` (not used)
- `plans/` folder
- `guidelines/` folder
- `src/app/components/ui/` (all 45 files - optional, only if you need shadcn components)

## 📂 Folder Structure to Create

```
your-project-folder/
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── postcss.config.mjs
├── vercel.json
├── index.html
├── .gitignore
├── .npmrc
├── pnpm-workspace.yaml
├── README.md
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       └── figma/
│   │           └── ImageWithFallback.tsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── theme.css
│   │   ├── fonts.css
│   │   └── tailwind.css
│   └── imports/
│       ├── image-0.png
│       └── Scotland_Yoga_Day_Website.pdf
```

## 🚀 Step-by-Step Export Process

### Method 1: Manual Copy (Recommended for Beginners)

1. **Create new folder**:
   ```bash
   mkdir scotland-yoga-day
   cd scotland-yoga-day
   ```

2. **Copy root files** (from `/workspaces/default/code/`):
   - package.json
   - pnpm-lock.yaml
   - vite.config.ts
   - postcss.config.mjs
   - vercel.json
   - index.html
   - .gitignore
   - .npmrc
   - pnpm-workspace.yaml
   - README.md

3. **Create `src` folder and copy**:
   ```bash
   mkdir -p src/app/components/figma
   mkdir -p src/styles
   mkdir -p src/imports
   ```

4. **Copy source files**:
   - `src/main.tsx`
   - `src/app/App.tsx`
   - `src/app/components/figma/ImageWithFallback.tsx`

5. **Copy style files**:
   - All files from `src/styles/`

6. **Copy assets**:
   - `src/imports/image-0.png` (your logo)
   - `src/imports/Scotland_Yoga_Day_Website.pdf` (optional)

### Method 2: Command Line (For Advanced Users)

If you have access to the filesystem via terminal:

```bash
# Navigate to source
cd /workspaces/default/code

# Create destination
mkdir -p ~/scotland-yoga-day

# Copy essential files
cp package.json pnpm-lock.yaml vite.config.ts postcss.config.mjs vercel.json \
   index.html .gitignore .npmrc pnpm-workspace.yaml README.md ~/scotland-yoga-day/

# Copy src directory (excluding node_modules)
cp -r src ~/scotland-yoga-day/

# Navigate to new project
cd ~/scotland-yoga-day
```

## 🔧 Setup in Cursor

### 1. Open Project in Cursor

```bash
# Open Cursor
cursor ~/scotland-yoga-day

# Or drag the folder into Cursor
```

### 2. Install Dependencies

Open terminal in Cursor (Ctrl+` or Cmd+`):

```bash
# Using pnpm (recommended)
pnpm install

# OR using npm
npm install

# OR using yarn
yarn install
```

This will install ALL dependencies including:
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons
- All other packages from package.json

### 3. Start Development Server

```bash
pnpm dev
# or
npm run dev
```

Your browser should open at `http://localhost:5173`

### 4. Verify Everything Works

Check that you see:
- ✅ Logo in navigation and hero
- ✅ Theme switcher button (top-right)
- ✅ Both themes working
- ✅ Smooth animations
- ✅ All sections rendering

## 📝 Key Files Explained

### `package.json`
Contains all dependencies and scripts. **Don't modify** unless adding new packages.

### `vite.config.ts`
Vite build configuration. Has special handling for `figma:asset` imports.

**IMPORTANT**: When copying to regular Vite project, you need to handle the logo import differently:

**Current (Figma-specific)**:
```typescript
import logoImage from 'figma:asset/520a70bc5e1c832169b3d9059fc77dd626b83e1d.png';
```

**Change to (Standard)**:
```typescript
import logoImage from './imports/image-0.png';
```

### `src/main.tsx`
React entry point. Imports App and CSS files. **Rarely needs modification**.

### `src/app/App.tsx`
**MAIN FILE** - Contains entire website. Modify this for:
- Content changes
- Layout changes
- Adding/removing sections
- Animation tweaks

### `src/styles/theme.css`
Theme colors for Traditional and Modern variations. Modify for color changes.

### `src/imports/image-0.png`
Your logo. Replace this file to change the logo.

## 🎨 Common Modifications in Cursor

### Change Text

1. Open `src/app/App.tsx`
2. Press `Cmd/Ctrl + F` to search
3. Search for the text you want to change
4. Edit directly

**Example**: Change "Scotland's International Yoga Day 2026"
```typescript
// Line ~148
<motion.h1>
  Scotland's International Yoga Day 2026  // ← Edit here
</motion.h1>
```

### Change Colors

1. Open `src/styles/theme.css`
2. Find the theme you want to modify
3. Change hex color values

**Traditional Theme** (lines 38-47):
```css
:root[data-theme="traditional"] {
  --primary: #6b4c9a;      /* Purple */
  --secondary: #7c8a99;    /* Grey */
  --accent: #89ccc4;       /* Seafoam */
}
```

**Modern Theme** (lines 50-59):
```css
:root[data-theme="modern"] {
  --primary: #d97706;      /* Amber */
  --secondary: #ec6b5e;    /* Coral */
  --accent: #06b6d4;       /* Turquoise */
}
```

### Change Animations

In `src/app/App.tsx`, find `motion.` components:

**Slower animations**:
```typescript
transition={{ duration: 2.0, delay: 0.5 }}
```

**Faster animations**:
```typescript
transition={{ duration: 0.4, delay: 0.1 }}
```

**Different entrance**:
```typescript
initial={{ opacity: 0, y: 60 }}    // Start from further down
animate={{ opacity: 1, y: 0 }}      // Animate to position
```

### Replace Logo

1. Replace `src/imports/image-0.png` with your new logo
2. Keep the same filename OR
3. Update import in `src/app/App.tsx`:

```typescript
// Line 5
import logoImage from 'figma:asset/your-new-filename.png';
```

### Change Hero Image

In `src/app/App.tsx` around line 135:

```typescript
<ImageWithFallback
  src="YOUR_NEW_IMAGE_URL"  // ← Change this
  alt="Your description"
  className="w-full h-full object-cover"
/>
```

## 🐛 Common Issues & Fixes

### Issue: `figma:asset` import error

**Error**: `Cannot find module 'figma:asset/...'`

**Fix**: Update the import path in `src/app/App.tsx`:

```typescript
// Change from:
import logoImage from 'figma:asset/520a70bc5e1c832169b3d9059fc77dd626b83e1d.png';

// To:
import logoImage from '../imports/image-0.png';
```

### Issue: Styles not loading

**Fix**: Check that `src/main.tsx` has all imports:

```typescript
import './styles/index.css';
import './styles/theme.css';
import './styles/fonts.css';
```

### Issue: Module not found errors

**Fix**: Reinstall dependencies:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Issue: Port already in use

**Fix**: Use different port:

```bash
pnpm dev -- --port 3000
```

## 💡 Cursor Pro Tips

### 1. Use AI to Modify Code

Highlight any code block → Right-click → "Chat with AI"

**Example prompts**:
- "Change this animation to be slower"
- "Update this text to be more professional"
- "Add a new section below this one"
- "Change these colors to use blue instead"

### 2. Multi-file Search

`Cmd/Ctrl + Shift + F` to search across all files

### 3. Quick File Navigation

`Cmd/Ctrl + P` then type filename

### 4. Format on Save

Settings → Format on Save → Enable

### 5. Live Preview

Keep `pnpm dev` running in terminal. Changes auto-reload in browser.

## 📋 Checklist Before Starting

- [ ] All essential files copied
- [ ] `src/` folder structure created correctly
- [ ] Dependencies installed (`pnpm install`)
- [ ] Dev server runs without errors (`pnpm dev`)
- [ ] Website loads at http://localhost:5173
- [ ] Logo appears in navigation and hero
- [ ] Theme switcher works
- [ ] All sections visible
- [ ] Animations working smoothly

## 🎓 Learning Resources

### Files to Read First
1. `README.md` - Project overview
2. `src/app/App.tsx` - Main code
3. `src/styles/theme.css` - Colors

### What Each Tool Does
- **Vite**: Build tool (fast dev server)
- **React**: UI library
- **Tailwind**: CSS framework
- **Framer Motion**: Animations
- **Lucide**: Icons

### Useful Commands

```bash
# Start development
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Install new package
pnpm add package-name
```

## 🆘 Getting Help

1. **Cursor AI Chat**: Press `Cmd/Ctrl + L`
2. **File Issues**: Check PROJECT_STRUCTURE.md
3. **Deployment**: Read DEPLOYMENT.md
4. **Vite Docs**: https://vitejs.dev
5. **React Docs**: https://react.dev

---

**Ready to start?** Follow the export steps above and you'll be editing in Cursor within 10 minutes! 🚀
