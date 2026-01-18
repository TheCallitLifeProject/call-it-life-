# Call It Life v0.3.2 - Quick Start Guide

## 30-Second Overview

**Call It Life** is a social network for authentic vulnerability. Users select "Dark Matters" (challenges) and "Light Matters" (joys) to find meaningful connections. Features 8-trophy accolade system, voice messaging, premium paywall, and glossy purple-to-cyan gradient UI.

---

## 5-Minute Setup

### 1. Fix Emoji Issue (REQUIRED!)

```bash
# Open in VS Code
code .

# Press Ctrl+Shift+H (or Cmd+Shift+H on Mac)
# Enable regex (click .* button)
# Find: [\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]+
# Replace: (empty)
# Click "Replace All"
```

### 2. Delete Toxic Files

```bash
rm -f .npmrc
```

### 3. Install & Run

```bash
npm install
npm run dev
```

**App runs at**: http://localhost:5173

---

## Deploy to Vercel (10 Minutes)

### 1. Remove Emojis (see above)

### 2. Push to GitHub

```bash
git init
git config core.quotepath false
git config core.safecrlf false
git add -A
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### 3. Deploy on Vercel

1. Go to vercel.com/new
2. Import your GitHub repo
3. Framework: **Vite**
4. Build command: `rm -rf node_modules/.vite && npm run build`
5. Add these environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click "Deploy"

**Done!** App is live in 2-5 minutes.

---

## Upload to AI Editor (Cursor/Windsurf/etc.)

### Quick Fix

```bash
# 1. Delete .npmrc
rm -f .npmrc

# 2. Remove emojis (VS Code Find & Replace - see above)

# 3. Create clean ZIP
zip -r call-it-life-clean.zip . -x "node_modules/*" -x ".git/*" -x "dist/*"

# 4. Upload call-it-life-clean.zip to your AI editor
```

**See**: `AI_EDITOR_UPLOAD_FIX.md` for detailed instructions.

---

## Key Files

| File | Purpose |
|------|---------|
| `README.md` | Full project documentation |
| `DEPLOYMENT_CHECKLIST.md` | Step-by-step deployment guide |
| `GIT_SAFE_WORKFLOW.md` | Git troubleshooting for emoji issues |
| `EMOJI_REMOVAL_GUIDE.md` | Detailed emoji cleanup instructions |
| `AI_EDITOR_UPLOAD_FIX.md` | Fix ZIP upload failures |

---

## Project Structure

```
/
├── components/          # All React components
│   ├── ui/             # 45 shadcn/ui components
│   ├── onboarding/     # 17 onboarding screens
│   └── *.tsx           # 31 main app components
├── data/               # Types, mock data, algorithms
├── utils/              # Auth, storage, Supabase client
├── supabase/           # Server functions (Hono)
├── styles/             # Tailwind CSS + globals
├── imports/            # 35 Figma assets (trophies)
└── App.tsx             # Main app entry
```

---

## Features

### Onboarding (17 Screens)
1. Welcome
2. Dark Matters selection
3. Light Matters selection
4. Why are you here
5. Connection preferences
6. Sign up / Login

### Main Views
- **Discover**: Swipeable feed
- **Constellation**: Visual match map
- **Connections**: Your network
- **Messages**: Chat + voice
- **Profile**: Your profile
- **Trophies**: Collection (premium)
- **Settings**: Account & privacy

### 8 Trophies
1. Wise Owl
2. Unsung Hero
3. Rising Phoenix
4. Hype Master
5. Heart of Gold
6. Idea Machine
7. Laughter Legend
8. Limit Breaker

---

## Tech Stack

- **React 18** + TypeScript
- **Vite** (build tool)
- **Tailwind CSS v4** (styling)
- **Supabase** (auth/database)
- **Hono** (server functions)
- **Lucide React** (icons)
- **Motion** (animations)
- **shadcn/ui** (45 components)

---

## Storage Modes

Switchable in Settings > Developer:

1. **localStorage** (default) - Browser only
2. **Supabase** - Cloud storage
3. **Hybrid** - Supabase with localStorage fallback

---

## Common Issues

### Build Fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Git Commit Fails
See `GIT_SAFE_WORKFLOW.md`

### ZIP Upload Fails
See `AI_EDITOR_UPLOAD_FIX.md`

### App Shows Blank Screen
- Check browser console
- Verify environment variables
- Test with `npm run dev` first

---

## Environment Variables

For Vercel deployment, add these:

```
SUPABASE_URL=https://ggfgnbbyfodeilxazbwi.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Testing Checklist

After deployment:

- [ ] Onboarding completes
- [ ] Login/signup works
- [ ] Discover view shows users
- [ ] Profile loads
- [ ] Messages work
- [ ] Settings accessible
- [ ] Premium modal opens

---

## Need Help?

1. **Check documentation files** (listed at top)
2. **Test locally first** (`npm run dev`)
3. **Check browser console** for errors
4. **Verify environment variables**

---

## Next Steps After Deployment

1. Test on mobile devices
2. Share with beta testers
3. Gather feedback
4. Replace mock data with real API
5. Add analytics

---

**Version**: 0.3.2  
**Build**: Production-ready  
**Status**: Deployable

**Your app is complete and ready to ship!** 🚀

---

## One-Liner Deploy

```bash
rm -f .npmrc && npm install && npm run build && git init && git add -A && git commit -m "Initial" && git push origin main
```

*(After setting up Git remote and removing emojis)*
