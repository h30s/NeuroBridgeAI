# Deployment Guide - NeuroBridge AI

## Quick Deploy to Vercel (Recommended - 5 minutes)

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Azure credentials ready

### Steps

1. **Push to GitHub** (if not already done)
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Deploy to Vercel**

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Option B: Using Vercel Dashboard**
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Framework preset: Vite
5. Add environment variables (see below)
6. Click "Deploy"

3. **Configure Environment Variables**

In Vercel Dashboard → Project Settings → Environment Variables, add:

```
VITE_AZURE_OPENAI_ENDPOINT = your-openai-endpoint
VITE_AZURE_OPENAI_KEY = your-api-key
VITE_AZURE_OPENAI_DEPLOYMENT = your-deployment-name
VITE_AZURE_SPEECH_KEY = your-speech-key
VITE_AZURE_SPEECH_REGION = your-region (e.g., eastus)
```

4. **Redeploy** (if needed)
```bash
vercel --prod
```

5. **Get Your URL**
- Your app will be live at: `https://neurobridge-ai.vercel.app`
- Copy this URL for your Imagine Cup submission!

---

## Alternative: Azure Static Web Apps

### Steps

1. **Install Azure CLI**
```bash
# Windows
winget install Microsoft.AzureCLI

# Or download from: https://aka.ms/installazurecliwindows
```

2. **Login to Azure**
```bash
az login
```

3. **Create Static Web App**
```bash
az staticwebapp create \
  --name neurobridge-ai \
  --resource-group <your-resource-group> \
  --source . \
  --location "East US 2" \
  --branch main \
  --app-location "/" \
  --output-location "dist" \
  --login-with-github
```

4. **Configure Environment Variables**
```bash
az staticwebapp appsettings set \
  --name neurobridge-ai \
  --setting-names \
    VITE_AZURE_OPENAI_ENDPOINT=<value> \
    VITE_AZURE_OPENAI_KEY=<value> \
    VITE_AZURE_OPENAI_DEPLOYMENT=<value> \
    VITE_AZURE_SPEECH_KEY=<value> \
    VITE_AZURE_SPEECH_REGION=<value>
```

---

## Testing Your Deployment

### 1. Verify Core Features
- [ ] Symbol board loads correctly
- [ ] Speech synthesis works (demo mode if no Azure keys)
- [ ] Gesture mode camera permission prompt
- [ ] Analytics dashboard opens
- [ ] PWA install prompt appears

### 2. Test on Mobile
- [ ] Visit on Android Chrome → Install PWA
- [ ] Visit on iOS Safari → Add to Home Screen
- [ ] Test offline mode (disable internet)

### 3. Performance Check
- [ ] Run Lighthouse audit (should be >90 score)
- [ ] Check initial load time (<3 seconds)
- [ ] Verify PWA installability

---

## Troubleshooting

### Build Fails
- Check `package.json` scripts are correct
- Ensure all dependencies installed: `npm install`
- Test local build: `npm run build`

### Environment Variables Not Working
- Prefix must be `VITE_` for client-side access
- Redeploy after adding variables
- Check browser console for undefined variables

### PWA Not Installing
- Ensure HTTPS (Vercel provides automatically)
- Check `manifest.webmanifest` is generated
- Verify service worker registered (DevTools → Application)

---

## Post-Deployment Checklist

- [ ] Test live URL on desktop
- [ ] Test live URL on mobile
- [ ] Install PWA on Android/iOS
- [ ] Share URL with friend for testing
- [ ] Take screenshots for pitch deck
- [ ] Record demo video using live URL
- [ ] Add deployment URL to README
- [ ] Submit URL to Imagine Cup portal

---

**Deployment URL:** `https://_____.vercel.app`

Update this after deployment for easy reference!
