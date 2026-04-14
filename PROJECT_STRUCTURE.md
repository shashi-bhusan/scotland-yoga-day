# 📁 Complete Project Structure & Asset Mapping

This document provides a complete mapping of all files in the Scotland Yoga Day project for easy export and setup in Cursor or any other editor.

## 📂 Directory Tree

```
scotland-yoga-day/
├── 📄 Configuration Files (Root)
│   ├── package.json              # Dependencies and scripts
│   ├── pnpm-lock.yaml            # Dependency lock file
│   ├── pnpm-workspace.yaml       # PNPM workspace config
│   ├── vite.config.ts            # Vite build configuration
│   ├── postcss.config.mjs        # PostCSS configuration
│   ├── vercel.json               # Vercel deployment config
│   ├── index.html                # HTML entry point
│   ├── .gitignore                # Git ignore rules
│   └── .npmrc                    # NPM configuration
│
├── 📚 Documentation Files (Root)
│   ├── README.md                 # Main project documentation
│   ├── DEPLOYMENT.md             # Full deployment guide
│   ├── QUICK_DEPLOY.md           # Quick deployment reference
│   ├── VERCEL_SETUP.txt          # Complete Vercel setup
│   ├── PRE_DEPLOYMENT_CHECKLIST.md # Pre-deploy checklist
│   ├── PROJECT_STRUCTURE.md      # This file
│   └── ATTRIBUTIONS.md           # Credits and attributions
│
├── 📂 src/
│   ├── 📄 main.tsx               # React entry point (renders App)
│   │
│   ├── 📂 app/
│   │   ├── App.tsx               # ⭐ MAIN APP COMPONENT (All content here)
│   │   │
│   │   └── 📂 components/
│   │       ├── 📂 figma/
│   │       │   └── ImageWithFallback.tsx  # Image component with fallback
│   │       │
│   │       └── 📂 ui/           # Shadcn UI components (pre-built)
│   │           ├── accordion.tsx
│   │           ├── alert-dialog.tsx
│   │           ├── alert.tsx
│   │           ├── aspect-ratio.tsx
│   │           ├── avatar.tsx
│   │           ├── badge.tsx
│   │           ├── breadcrumb.tsx
│   │           ├── button.tsx
│   │           ├── calendar.tsx
│   │           ├── card.tsx
│   │           ├── carousel.tsx
│   │           ├── chart.tsx
│   │           ├── checkbox.tsx
│   │           ├── collapsible.tsx
│   │           ├── command.tsx
│   │           ├── context-menu.tsx
│   │           ├── dialog.tsx
│   │           ├── drawer.tsx
│   │           ├── dropdown-menu.tsx
│   │           ├── form.tsx
│   │           ├── hover-card.tsx
│   │           ├── input-otp.tsx
│   │           ├── input.tsx
│   │           ├── label.tsx
│   │           ├── menubar.tsx
│   │           ├── navigation-menu.tsx
│   │           ├── pagination.tsx
│   │           ├── popover.tsx
│   │           ├── progress.tsx
│   │           ├── radio-group.tsx
│   │           ├── resizable.tsx
│   │           ├── scroll-area.tsx
│   │           ├── select.tsx
│   │           ├── separator.tsx
│   │           ├── sheet.tsx
│   │           ├── sidebar.tsx
│   │           ├── skeleton.tsx
│   │           ├── slider.tsx
│   │           ├── sonner.tsx
│   │           ├── switch.tsx
│   │           ├── table.tsx
│   │           ├── tabs.tsx
│   │           ├── textarea.tsx
│   │           ├── toggle-group.tsx
│   │           ├── toggle.tsx
│   │           └── tooltip.tsx
│   │
│   ├── 📂 styles/
│   │   ├── index.css             # Base styles and imports
│   │   ├── theme.css             # ⭐ THEME COLORS (Traditional & Modern)
│   │   ├── fonts.css             # Font imports
│   │   └── tailwind.css          # Tailwind base import
│   │
│   └── 📂 imports/
│       ├── image-0.png           # ⭐ LOGO FILE (Scotland Yoga Day logo)
│       └── Scotland_Yoga_Day_Website.pdf  # Original PDF reference
│
└── 📂 node_modules/              # Dependencies (auto-installed, don't copy)
```

## 🎯 Key Files for Customization

### 1. Content & Structure
**File**: `src/app/App.tsx`
- **What it contains**: ALL website content, structure, and functionality
- **Modify for**:
  - Text content (headlines, descriptions, body copy)
  - Section order and layout
  - Navigation menu items
  - Event details
  - Button labels and CTAs
  - Contact information

### 2. Colors & Themes
**File**: `src/styles/theme.css`
- **What it contains**: Color palettes for both theme variations
- **Modify for**:
  - Traditional theme colors (lines 38-47)
  - Modern theme colors (lines 50-59)
  - Primary, secondary, accent colors
  - Background and text colors
  - Border colors

### 3. Animations
**File**: `src/app/App.tsx`
- **Search for**: `motion.`, `initial=`, `animate=`, `transition=`, `whileHover=`
- **Modify for**:
  - Entrance animations (opacity, y-position)
  - Scroll animations (whileInView)
  - Hover effects (whileHover)
  - Timing and duration (transition)

### 4. Logo & Images
**Asset**: `src/imports/image-0.png` (Logo)
- **Used in**: Navigation bar and hero section
- **Replace**: Simply replace this file with your new logo
- **Import in App.tsx**: Line 5 - `import logoImage from 'figma:asset/...'`

## 📦 Assets Inventory

### Images
1. **Logo**: `src/imports/image-0.png`
   - Format: PNG
   - Used: Navigation + Hero
   - Size: Variable (auto-scales)

2. **Hero Background**: External Unsplash URL
   - URL: In `src/app/App.tsx` line ~135
   - Can be replaced with local image

### Documents
1. **PDF Reference**: `src/imports/Scotland_Yoga_Day_Website.pdf`
   - Original design reference
   - Not used in live site

## 🚀 Export & Setup Instructions

### Step 1: Export All Files

Create a new folder and copy these essential files:

```bash
# Create project folder
mkdir scotland-yoga-day
cd scotland-yoga-day

# Copy these files/folders:
✅ package.json
✅ pnpm-lock.yaml (or package-lock.json if using npm)
✅ vite.config.ts
✅ postcss.config.mjs
✅ vercel.json
✅ index.html
✅ .gitignore
✅ .npmrc
✅ src/ (entire folder)
✅ README.md (optional)
```

### Step 2: Setup in Cursor

1. **Open Cursor** and select "Open Folder"
2. **Navigate** to your `scotland-yoga-day` folder
3. **Install dependencies**:
   ```bash
   pnpm install
   # or
   npm install
   ```

4. **Start development server**:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open browser** at `http://localhost:5173`

### Step 3: Common Modifications

#### Change Text Content
1. Open `src/app/App.tsx` in Cursor
2. Find the section you want to modify (use Ctrl+F / Cmd+F)
3. Edit the text directly in JSX

**Example - Change hero headline**:
```typescript
// Line ~143
<motion.h1 className="text-white mb-6">
  Scotland's International Yoga Day 2026  // ← Change this
</motion.h1>
```

#### Change Colors
1. Open `src/styles/theme.css`
2. Modify hex color values

**Example - Change Traditional primary color**:
```css
/* Line 41 */
:root[data-theme="traditional"] {
  --primary: #6b4c9a;  /* ← Change this purple */
}
```

#### Change Animations
1. Open `src/app/App.tsx`
2. Find `motion.` components
3. Modify animation properties

**Example - Change hero animation speed**:
```typescript
// Line ~128
transition={{ duration: 1.5, ease: 'easeOut' }}
// Change to:
transition={{ duration: 2.5, ease: 'easeOut' }}  // Slower
```

#### Add/Remove Sections
1. Open `src/app/App.tsx`
2. Find the `<section>` you want to modify
3. Copy/paste/delete entire section blocks

**Example - Section structure**:
```typescript
<section id="event" className="py-24 px-6">
  {/* Section content here */}
</section>
```

## 🎨 Quick Reference: Where to Find Things

| What You Want to Change | File | Line/Section |
|------------------------|------|--------------|
| Website title | `src/app/App.tsx` | Line ~143 |
| Logo | Replace `src/imports/image-0.png` | - |
| Hero image | `src/app/App.tsx` | Line ~135 |
| Navigation items | `src/app/App.tsx` | Lines ~27-34 |
| Theme colors | `src/styles/theme.css` | Lines 38-59 |
| Three Pillars content | `src/app/App.tsx` | Lines ~36-49 |
| Event highlights | `src/app/App.tsx` | Lines ~51-74 |
| Footer text | `src/app/App.tsx` | Lines ~300+ |
| Animations speed | `src/app/App.tsx` | Search `transition` |
| Button styles | `src/app/App.tsx` | Search `button` |

## 🔧 File Dependencies

### Critical Files (Don't Delete)
- ✅ `package.json` - Dependencies
- ✅ `vite.config.ts` - Build config
- ✅ `index.html` - Entry HTML
- ✅ `src/main.tsx` - React entry
- ✅ `src/app/App.tsx` - Main app
- ✅ `src/styles/*.css` - All CSS files

### Optional Files (Safe to Delete)
- ❌ Documentation `.md` files
- ❌ `VERCEL_SETUP.txt`
- ❌ `src/imports/*.pdf`

## 💡 Pro Tips for Cursor

1. **Use AI Chat**: Highlight code and ask Cursor to modify it
2. **Quick Search**: Cmd/Ctrl + P to find files fast
3. **Multi-cursor**: Alt/Option + Click for multiple edits
4. **Format Code**: Shift + Alt + F to auto-format
5. **Preview Changes**: Keep `pnpm dev` running to see live updates

## 🆘 Troubleshooting

**Build fails?**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Import errors?**
- Check file paths are correct
- Ensure all files copied from `src/` folder

**Styles not working?**
- Verify all CSS files in `src/styles/` are present
- Check imports in `src/main.tsx`

## 📞 Need Help?

Refer to:
- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guide
- Cursor AI - Ask questions directly in editor

---

**Last Updated**: April 2026
**Project Version**: 1.0.0
