# 🎨 Customization Quick Reference

This guide shows exactly where to make common changes in Cursor.

## 📍 Key File Locations

| What to Change | File Path | Line Numbers |
|----------------|-----------|--------------|
| **Text Content** | `src/app/App.tsx` | Various |
| **Theme Colors** | `src/styles/theme.css` | 38-59 |
| **Animations** | `src/app/App.tsx` | Search "transition" |
| **Logo** | `src/imports/image-0.png` | Replace file |
| **Hero Image** | `src/app/App.tsx` | ~135 |

---

## 🔤 Changing Text Content

**File**: `src/app/App.tsx`

### Hero Title (Line ~148)
```typescript
<motion.h1 className="text-white mb-6">
  Scotland's International Yoga Day 2026  // ← CHANGE THIS
</motion.h1>
```

### Hero Description (Line ~156)
```typescript
<motion.p className="text-white/90 mb-8">
  From the Highlands to the Lowlands...  // ← CHANGE THIS
</motion.p>
```

### Navigation Items (Lines ~27-34)
```typescript
const navItems = [
  { name: 'Home', href: '#home' },           // ← MODIFY THESE
  { name: 'The Event', href: '#event' },
  { name: 'Corporate Wellness', href: '#corporate' },
  // ... add more or remove items
];
```

### Section Headings
**Search for** these in `App.tsx` and modify:

```typescript
"Elevating Scotland"              // Line ~186
"Our Three Pillars"               // Line ~211
"Align with Wellbeing"            // Line ~241
"Event Highlights"                // Line ~283
"Stay Informed"                   // Line ~315
```

### Button Text
**Search for** `<button` in `App.tsx`:

```typescript
// Line ~167
Scottish Hindu Foundation

// Line ~177
The Shankaracharya Foundation

// Line ~273
View Partnership Opportunities

// Line ~331
Subscribe
```

---

## 🎨 Changing Colors

**File**: `src/styles/theme.css`

### Traditional Theme (Lines 38-47)
```css
:root[data-theme="traditional"] {
  --background: #fdfcfd;
  --foreground: #2d3142;
  --primary: #6b4c9a;        /* 👈 Main purple color */
  --primary-foreground: #ffffff;
  --secondary: #7c8a99;      /* 👈 Slate grey */
  --secondary-foreground: #ffffff;
  --accent: #89ccc4;         /* 👈 Seafoam green */
  --accent-foreground: #1a1a1a;
  --muted: #f4f4f6;
  --muted-foreground: #6b7280;
  --border: rgba(107, 76, 154, 0.15);
}
```

### Modern Theme (Lines 50-59)
```css
:root[data-theme="modern"] {
  --background: #fffbf5;
  --foreground: #1f2937;
  --primary: #d97706;        /* 👈 Warm amber */
  --primary-foreground: #ffffff;
  --secondary: #ec6b5e;      /* 👈 Coral */
  --secondary-foreground: #ffffff;
  --accent: #06b6d4;         /* 👈 Turquoise */
  --accent-foreground: #ffffff;
  --muted: #fef3e2;
  --muted-foreground: #78716c;
  --border: rgba(217, 119, 6, 0.15);
}
```

**Color Guide**:
- `--primary`: Main brand color (buttons, headings)
- `--secondary`: Secondary brand color
- `--accent`: Accent color (icons, highlights)
- `--background`: Page background
- `--foreground`: Main text color
- `--muted`: Subtle backgrounds

---

## ✨ Changing Animations

**File**: `src/app/App.tsx`

### Hero Image Animation (Line ~128)
```typescript
<motion.div
  initial={{ scale: 1.1 }}        // 👈 Start zoomed in
  animate={{ scale: 1 }}          // 👈 Zoom out to normal
  transition={{ duration: 1.5, ease: 'easeOut' }}  // 👈 Speed
>
```

**Make it slower**: Change `duration: 1.5` to `duration: 3.0`  
**Make it faster**: Change `duration: 1.5` to `duration: 0.8`

### Hero Title Animation (Line ~148)
```typescript
<motion.h1
  initial={{ opacity: 0, y: 30 }}     // 👈 Start invisible, below
  animate={{ opacity: 1, y: 0 }}      // 👈 Fade in, move up
  transition={{ duration: 0.8, delay: 0.5 }}  // 👈 Timing
>
```

**Slide from further**: Change `y: 30` to `y: 60`  
**Add delay**: Change `delay: 0.5` to `delay: 1.0`

### Section Scroll Animations
**Search for**: `whileInView` in `App.tsx`

```typescript
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}         // 👈 Animate only once
  transition={{ duration: 0.8 }}
>
```

**Repeat animation**: Change `once: true` to `once: false`

### Card Hover Effects (Line ~220)
```typescript
<motion.div
  whileHover={{ y: -8 }}      // 👈 Lift up 8px on hover
>
```

**Lift more**: Change `y: -8` to `y: -16`  
**Add scale**: Add `scale: 1.05`

### Button Animations (Lines ~170, 177)
```typescript
<button
  whileHover={{ scale: 1.05 }}   // 👈 Grow 5% on hover
  whileTap={{ scale: 0.95 }}     // 👈 Shrink 5% on click
>
```

---

## 🖼️ Changing Images

### Replace Logo

**Option 1**: Replace the file
1. Replace `src/imports/image-0.png` with your logo
2. Keep the same filename

**Option 2**: Use different file
1. Add your logo to `src/imports/` (e.g., `my-logo.png`)
2. Update import in `App.tsx` line 5:
   ```typescript
   import logoImage from '../imports/my-logo.png';
   ```

### Change Hero Background Image (Line ~135)

**Current**:
```typescript
<ImageWithFallback
  src="https://images.unsplash.com/photo-1738084843875..."
  alt="Yoga practice at sunrise"
/>
```

**Change to your image**:
```typescript
<ImageWithFallback
  src="https://your-image-url.com/image.jpg"
  alt="Your description"
/>
```

**Or use local image**:
1. Add image to `src/imports/hero.jpg`
2. Import at top of `App.tsx`:
   ```typescript
   import heroImage from '../imports/hero.jpg';
   ```
3. Use in component:
   ```typescript
   <ImageWithFallback src={heroImage} alt="..." />
   ```

---

## 📐 Changing Layout

### Add New Section

1. Find an existing `<section>` in `App.tsx`
2. Copy the entire block
3. Paste where you want the new section
4. Modify content

**Example Template**:
```typescript
<section id="new-section" className="py-24 px-6">
  <div className="max-w-7xl mx-auto">
    <h2 style={{ fontSize: '3rem', fontWeight: 700 }}>
      Your New Section Title
    </h2>
    <p style={{ fontSize: '1.2rem' }}>
      Your content here...
    </p>
  </div>
</section>
```

### Change Section Order

In `App.tsx`, cut and paste entire `<section>` blocks to reorder

### Remove Section

Delete the entire `<section>` block from `App.tsx`

---

## 🔘 Changing Buttons

**File**: `src/app/App.tsx`

### Primary Button Style (Line ~170)
```typescript
<button
  className="px-8 py-4 rounded-lg text-white"
  style={{ 
    backgroundColor: 'var(--primary)',  // 👈 Uses theme color
    fontSize: '1.1rem', 
    fontWeight: 600 
  }}
>
  Button Text
</button>
```

**Change size**: Modify `px-8 py-4`  
**Change roundness**: Modify `rounded-lg`  
**Change font size**: Modify `fontSize: '1.1rem'`

### Secondary Button Style (Line ~177)
```typescript
<button
  style={{
    backgroundColor: 'white',
    color: 'var(--primary)',
  }}
>
  Secondary Button
</button>
```

---

## 📱 Responsive Sizing

### Responsive Text (Line ~148)
```typescript
style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
```

**Breakdown**:
- `2.5rem` = Minimum size (mobile)
- `6vw` = Flexible size (scales with viewport)
- `5rem` = Maximum size (desktop)

**Make larger**: Change to `clamp(3rem, 8vw, 6rem)`  
**Make smaller**: Change to `clamp(2rem, 4vw, 4rem)`

---

## 🎯 Quick Fixes

### Logo Not Showing?
**Fix**: Update import in `src/app/App.tsx` line 5:
```typescript
// Change from:
import logoImage from 'figma:asset/520a70bc5e1c832169b3d9059fc77dd626b83e1d.png';

// To:
import logoImage from '../imports/image-0.png';
```

### Colors Not Changing?
1. Make sure you're editing `src/styles/theme.css`
2. Check you're modifying the right theme (`traditional` or `modern`)
3. Clear browser cache (Cmd/Ctrl + Shift + R)

### Animations Too Fast/Slow?
Search for `transition={{` in `App.tsx` and modify `duration`:
- Slower: Increase number (e.g., `2.0`)
- Faster: Decrease number (e.g., `0.5`)

---

## 📋 Common Search Terms

Use `Cmd/Ctrl + F` in `App.tsx` to find:

| Search For | To Change |
|------------|-----------|
| `Scotland's International` | Main title |
| `const navItems` | Navigation menu |
| `const pillars` | Three pillars content |
| `const events` | Event highlights |
| `transition={{` | Animation speed |
| `whileHover` | Hover effects |
| `<button` | All buttons |
| `<h2` | Section headings |
| `backgroundColor:` | Inline colors |

---

## 💡 Pro Tips

1. **Live Preview**: Keep `pnpm dev` running to see changes instantly
2. **Use AI**: Highlight code in Cursor, ask AI to modify it
3. **Format Code**: Press `Shift + Alt + F` to auto-format
4. **Multi-cursor**: `Alt/Option + Click` to edit multiple lines
5. **Quick File**: `Cmd/Ctrl + P` to quickly open files

---

**Need more help?** See:
- `EXPORT_GUIDE.md` - Complete setup guide
- `PROJECT_STRUCTURE.md` - Full file mapping
- Cursor AI Chat - Ask questions in editor (Cmd/Ctrl + L)
