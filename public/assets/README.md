# Placingnes Logo Asset

## ✅ Current Status

A **temporary SVG logo** has been created and is currently in use:
- File: `placingnes-logo.svg`
- Design: Red circular logo with white "P" (based on company branding)

## 🎯 To Use Your Official Logo

**Option 1: Replace the SVG**
1. Export your official logo as SVG
2. Replace `/public/assets/placingnes-logo.svg` with your file
3. Keep the same filename: `placingnes-logo.svg`

**Option 2: Use PNG Format**
1. Export your logo as PNG (transparent background recommended)
2. Save it as `/public/assets/placingnes-logo.png`
3. Update the import in components to use `.png` instead of `.svg`

## 📐 Logo Specifications

- **Format:** PNG (transparent) or SVG (preferred for scalability)
- **Recommended Size:** 512x512 pixels or higher
- **Aspect Ratio:** Square (1:1)
- **Design:** The red circular Placingnes logo from company documents

## 🎨 Where the Logo Appears

1. **Loader Screen** - Centered, animated pulse effect, shows for 2 seconds
2. **Navbar** - 32x32px (mobile) to 40x40px (desktop), left of "PLACINGNES"
3. **Footer** - 48x48px, part of the brand logo display

## 🔧 Technical Details

**Current Implementation:**
- Loader: `/src/components/Loader.jsx` (line 25)
- Navbar/Footer: `/src/components/BrandLogo.jsx` (line 32)

**Files Using the Logo:**
- `src/components/Loader.jsx`
- `src/components/BrandLogo.jsx`

## ✨ Features

- Automatic responsive sizing
- Graceful fallback if image fails to load
- Optimized loading performance
- Accessibility compliant (alt text included)

---

**Current File:** `placingnes-logo.svg` ✅ Active
**Ready to replace with official logo** when available

