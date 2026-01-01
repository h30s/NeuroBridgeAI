# PWA Icons - Generation Guide

## Required Icons

The NeuroBridge AI PWA needs the following icons:

### 1. pwa-192x192.png
- **Size:** 192×192 pixels
- **Format:** PNG
- **Purpose:** Android app icon, PWA install prompt
- **Design:** Brain/neural network icon with purple gradient (#667eea to #4F46E5)

### 2. pwa-512x512.png
- **Size:** 512×512 pixels
- **Format:** PNG
- **Purpose:** Android splash screen, app icon (high res)
- **Design:** Same as 192x192 but higher resolution

### 3. apple-touch-icon.png
- **Size:** 180×180 pixels
- **Format:** PNG
- **Purpose:** iOS home screen icon
- **Design:** Brain icon optimized for iOS (proper padding)

### 4. favicon.ico
- **Sizes:** 16×16, 32×32, 48×48 (multi-size ICO)
- **Format:** ICO
- **Purpose:** Browser tab icon
- **Design:** Simplified brain icon

## Design Guidelines

### Color Scheme
- **Primary Gradient:** #667eea (purple) → #4F46E5 (indigo)
- **Background:** Rounded square with subtle shadow
- **Icon:** Stylized brain with neural connections
- **Style:** Modern, flat, minimal

### Visual Elements
- Brain should appear connected (symbolizing communication)
- Neural network paths/connections
- Clean, professional aesthetic
- Medical/assistive technology appropriate

## Generation Options

### Option 1: Online Tools (Recommended)
Use these free tools:
- **Realfavicongenerator.net** - Upload 512x512, generates all sizes
- **PWA Asset Generator** - npx pwa-asset-generator
- **Favicon.io** - Simple favicon generator

### Option 2: Design Tools
- **Figma** - Create vector design, export all sizes
- **Canva** - Use brain template, customize colors
- **Adobe Illustrator** - Professional vector design

### Option 3: AI Generation
Try these prompts in image generators:
```
A modern, professional app icon for a medical/assistive technology 
application. Stylized brain icon with neural network connections, 
vibrant purple (#667eea) to indigo (#4F46E5) gradient background, 
clean minimal design, flat style, rounded square, 512x512 pixels
```

## Quick Setup with PWA Asset Generator

```bash
# Install the generator
npm install -g pwa-asset-generator

# Generate all icons from a single source (once you have a 512x512 image)
pwa-asset-generator source-icon.png ./public --icon-only

# This will create:
# - Multiple sizes for Android/iOS
# - favicon.ico
# - Updates manifest.json automatically
```

## Manual Placement

Once generated, place files in:
```
public/
├── favicon.ico
├── pwa-192x192.png
├── pwa-512x512.png
└── apple-touch-icon.png
```

## Verification

After adding icons:
1. Run `npm run build`
2. Check `dist/` folder for icons
3. Test PWA install on mobile
4. Verify favicon appears in browser tab

## Temporary Solution

For now, we have 1 generated icon. You can:
1. Use pwa_icon_192_*.png from .gemini artifacts folder
2. Scale it to different sizes using online tools
3. Convert to ICO for favicon

## References

- [PWA Icon Guidelines](https://web.dev/add-manifest/)
- [Apple Touch Icon Specs](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [Favicon Best Practices](https://developers.google.com/web/fundamentals/design-and-ux/browser-customization/)
