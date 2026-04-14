# 🚀 START HERE - Scotland Yoga Day Project

Welcome! This document will guide you through everything you need to export this project and set it up in Cursor.

---

## 📚 Quick Navigation

**New to this project? Read in this order:**

1. **📄 FILES_TO_COPY.txt** ← Start here! Simple checklist of what to copy
2. **📖 EXPORT_GUIDE.md** ← Step-by-step setup instructions  
3. **🎨 CUSTOMIZATION_QUICK_REFERENCE.md** ← How to modify text, colors, animations
4. **📂 PROJECT_STRUCTURE.md** ← Complete file mapping and structure
5. **📘 README.md** ← Project overview and features

**Ready to deploy?**

6. **⚡ QUICK_DEPLOY.md** ← TL;DR deployment (5 minutes)
7. **🚢 DEPLOYMENT.md** ← Full deployment guide
8. **✅ PRE_DEPLOYMENT_CHECKLIST.md** ← Verify before deploying

---

## ⚡ Super Quick Start (10 Minutes)

### Step 1: Export Files (3 min)
1. Create folder: `scotland-yoga-day`
2. Copy these essential files:
   - All root files (9 config files)
   - Entire `src/` folder
3. See **FILES_TO_COPY.txt** for complete list

### Step 2: Setup in Cursor (5 min)
```bash
cd scotland-yoga-day
pnpm install
```

**IMPORTANT FIX**: In `src/app/App.tsx` line 5, change:
```typescript
// FROM:
import logoImage from 'figma:asset/520a70bc5e1c832169b3d9059fc77dd626b83e1d.png';

// TO:
import logoImage from '../imports/image-0.png';
```

### Step 3: Run (1 min)
```bash
pnpm dev
```
Open: http://localhost:5173

### Step 4: Deploy (1 min)
```bash
vercel --prod
```

**Done!** 🎉

---

## 📦 What You're Getting

### ✨ Features
- **Two Theme Variations**:
  - Traditional Elegance (Purple, Slate, Seafoam)
  - Modern Vitality (Amber, Coral, Turquoise)
- **Live Theme Switcher** (top-right button)
- **Smooth Animations** (Framer Motion)
- **Fully Responsive** (mobile, tablet, desktop)
- **Production Ready** (deployable to Vercel)

### 📁 Project Size
- **Essential Files**: 18 files (~500 KB)
- **With Docs**: 26 files (~520 KB)
- **After `pnpm install`**: ~300 MB (with dependencies)

### 🛠️ Tech Stack
- React 18.3.1
- Vite 6.3.5
- Tailwind CSS 4.1.12
- Framer Motion 12.23.24
- TypeScript

---

## 🎯 Most Important Files

| File | What It Does | When to Edit |
|------|--------------|--------------|
| **src/app/App.tsx** | 🌟 Main website code | Change text, layout, content |
| **src/styles/theme.css** | 🎨 Theme colors | Change colors for both themes |
| **src/imports/image-0.png** | 🖼️ Logo | Replace with your logo |
| **package.json** | 📦 Dependencies | Rarely (only for new packages) |
| **vite.config.ts** | ⚙️ Build config | Very rarely |

---

## 🎨 Common Tasks

### Task 1: Change Text
1. Open `src/app/App.tsx` in Cursor
2. Press `Cmd/Ctrl + F` to search
3. Find text and edit
4. Save (auto-reloads in browser)

**See**: CUSTOMIZATION_QUICK_REFERENCE.md

### Task 2: Change Colors
1. Open `src/styles/theme.css`
2. Find your theme (Traditional or Modern)
3. Modify hex color values
4. Save

**See**: CUSTOMIZATION_QUICK_REFERENCE.md (lines 38-59 guide)

### Task 3: Change Animations
1. Open `src/app/App.tsx`
2. Search for `transition={{`
3. Modify `duration` and `delay` values
4. Save

**See**: CUSTOMIZATION_QUICK_REFERENCE.md (animation section)

### Task 4: Replace Logo
1. Replace `src/imports/image-0.png` with your file
2. Keep same filename OR update import in App.tsx
3. Save and refresh browser

**See**: CUSTOMIZATION_QUICK_REFERENCE.md (images section)

### Task 5: Add New Section
1. Open `src/app/App.tsx`
2. Copy an existing `<section>` block
3. Paste where you want it
4. Modify content
5. Save

**See**: CUSTOMIZATION_QUICK_REFERENCE.md (layout section)

---

## 📚 Documentation Guide

### For Beginners

**Start with these (in order)**:
1. FILES_TO_COPY.txt - What files to export
2. EXPORT_GUIDE.md - How to set up in Cursor
3. CUSTOMIZATION_QUICK_REFERENCE.md - How to make changes

### For Developers

**Jump to these**:
1. PROJECT_STRUCTURE.md - Complete file mapping
2. README.md - Technical overview
3. package.json - Dependencies list

### For Deployment

**Read these before deploying**:
1. PRE_DEPLOYMENT_CHECKLIST.md - Verify everything
2. QUICK_DEPLOY.md - Fast deployment
3. DEPLOYMENT.md - Detailed deployment guide

---

## 🔧 Troubleshooting

### Logo Not Showing?
**Cause**: `figma:asset` import only works in Figma Make

**Fix**: Change import in `src/app/App.tsx` line 5:
```typescript
import logoImage from '../imports/image-0.png';
```

### Styles Not Working?
**Cause**: CSS files not imported

**Fix**: Check `src/main.tsx` has:
```typescript
import './styles/index.css';
import './styles/theme.css';
import './styles/fonts.css';
```

### Build Errors?
**Cause**: Missing dependencies or corrupt lock file

**Fix**:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Can't Run Dev Server?
**Cause**: Port 5173 already in use

**Fix**:
```bash
pnpm dev -- --port 3000
```

---

## 💡 Cursor AI Tips

### Quick Edits
1. Highlight code
2. Press `Cmd/Ctrl + K`
3. Type what you want to change
4. Accept or reject changes

### Ask Questions
1. Press `Cmd/Ctrl + L`
2. Ask: "How do I change the hero title?"
3. Follow AI instructions

### Multi-Edit
1. Hold `Alt/Option`
2. Click multiple locations
3. Type once, edit all

---

## 📞 Help Resources

| Issue | Check This Document |
|-------|---------------------|
| What files to copy? | FILES_TO_COPY.txt |
| How to set up in Cursor? | EXPORT_GUIDE.md |
| How to change text/colors? | CUSTOMIZATION_QUICK_REFERENCE.md |
| Where is X file? | PROJECT_STRUCTURE.md |
| How to deploy? | QUICK_DEPLOY.md or DEPLOYMENT.md |
| Logo not working? | EXPORT_GUIDE.md (Common Issues) |
| Need project info? | README.md |

---

## ✅ Pre-Export Checklist

Before copying files, verify:

- [ ] You have Cursor installed
- [ ] You have Node.js installed (for `pnpm`)
- [ ] You have a Vercel account (for deployment)
- [ ] You've read FILES_TO_COPY.txt
- [ ] You know where to paste the files

---

## ✅ Post-Export Checklist

After copying to Cursor:

- [ ] All files copied (26 total with docs)
- [ ] Folder structure matches FILES_TO_COPY.txt
- [ ] Fixed logo import in App.tsx (line 5)
- [ ] Ran `pnpm install` successfully
- [ ] Ran `pnpm dev` successfully
- [ ] Website loads at localhost:5173
- [ ] Logo appears in nav and hero
- [ ] Theme switcher works
- [ ] Animations work smoothly

---

## 🎯 Your Next Steps

**Right Now:**
1. ✅ Read FILES_TO_COPY.txt
2. ✅ Export files using EXPORT_GUIDE.md
3. ✅ Fix logo import
4. ✅ Run `pnpm install` and `pnpm dev`

**After It Works:**
5. ✅ Read CUSTOMIZATION_QUICK_REFERENCE.md
6. ✅ Make your first edit (change hero title)
7. ✅ Change theme colors to match your brand
8. ✅ Replace logo with yours

**When Ready:**
9. ✅ Read QUICK_DEPLOY.md
10. ✅ Deploy to Vercel
11. ✅ Share your live URL!

---

## 🚀 Let's Get Started!

**👉 Open FILES_TO_COPY.txt next**

This file lists exactly what to copy and where. It's your complete export checklist.

**Questions?** Check the documentation guide above or ask Cursor AI!

---

**Project**: Scotland's International Yoga Day 2026  
**Version**: 1.0.0  
**Last Updated**: April 2026  
**Built with**: ❤️ using React + Vite + Tailwind + Framer Motion

🧘‍♀️ **Namaste!**
