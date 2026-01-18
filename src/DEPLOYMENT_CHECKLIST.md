# Call It Life v0.3.2 - Deployment Checklist

## Pre-Deployment Steps

### 1. Download Project from Figma Make
- [ ] Download ZIP file
- [ ] Extract to local folder
- [ ] Open in VS Code or preferred editor

### 2. Remove Corrupting Files (CRITICAL!)
```bash
# Delete auto-generated .npmrc
rm -f .npmrc

# Verify .gitignore is in place
cat .gitignore | grep ".npmrc"
```

### 3. Fix Unicode/Emoji Issues

**Option A: Quick Fix (5 minutes)**
```bash
# Open in VS Code
# Press Ctrl+Shift+H (Find & Replace)
# Enable regex (click .* button)
# Find: [\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]+
# Replace: (empty)
# Click "Replace All"
```

**Option B: Manual Fix (30 minutes)**
- Follow `EMOJI_REMOVAL_GUIDE.md` for detailed instructions
- Replace emojis with Lucide React icons

### 4. Install Dependencies
```bash
npm install
```

### 5. Test Build Locally
```bash
npm run build
```

If build fails, check for:
- Missing dependencies
- Syntax errors
- Import path issues

---

## Git Setup

### 1. Initialize Git with Safe Config
```bash
cd your-project-folder
git init
git config core.quotepath false
git config core.safecrlf false
git config core.autocrlf false
```

### 2. Verify .gitignore and .gitattributes Exist
```bash
ls -la | grep git
```

Should show:
- `.git/` (folder)
- `.gitignore` (file)
- `.gitattributes` (file)

### 3. Stage All Files
```bash
git add -A
```

### 4. Commit
```bash
git -c core.safecrlf=false commit -m "Initial commit - Call It Life v0.3.2"
```

### 5. Create GitHub Repo
1. Go to github.com/new
2. Name: `call-it-life` (or your choice)
3. Make it Private
4. **Do NOT** initialize with README
5. Copy the repository URL

### 6. Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## Vercel Deployment

### 1. Connect to Vercel
1. Go to vercel.com
2. Click "New Project"
3. Import Git Repository
4. Select your GitHub repo

### 2. Configure Build Settings

**Framework Preset**: Vite

**Build Command**:
```bash
rm -rf node_modules/.vite && npm run build
```

**Output Directory**: `dist`

**Install Command**: `npm install`

### 3. Add Environment Variables

Go to "Environment Variables" section and add:

```
SUPABASE_URL=https://ggfgnbbyfodeilxazbwi.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnZmduYmJ5Zm9kZWlseGF6YndpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzY0Njk3ODAsImV4cCI6MjA1MjA0NTc4MH0.uo5VIICLxsZVaxxUYYDGmgWjm4M29_D_A-I8tFN8HuU
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnZmduYmJ5Zm9kZWlseGF6YndpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNjQ2OTc4MCwiZXhwIjoyMDUyMDQ1NzgwfQ.2DdGNq-Gt_EQQKOmHYOJ8Ql1ERG1TjNMdqq0MtzO2FI
```

**Important**: Mark all as "Production", "Preview", and "Development"

### 4. Deploy
Click "Deploy"

Wait 2-5 minutes for build to complete.

### 5. Verify Deployment
1. Visit your deployment URL
2. Test onboarding flow
3. Test login/signup
4. Check Settings > Developer > Test Connection

---

## Post-Deployment

### 1. Custom Domain (Optional)
1. Go to Vercel project settings
2. Domains tab
3. Add custom domain
4. Follow DNS instructions

### 2. Monitor Errors
- Check Vercel dashboard for build errors
- Check browser console for runtime errors
- Test on mobile devices

### 3. Share with Others
Your app is now live! Share the Vercel URL.

---

## Common Issues & Solutions

### Issue: Build Fails with "Module not found"
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Git commit fails with "binary file" error
**Solution**: See `GIT_SAFE_WORKFLOW.md`

### Issue: ZIP upload to AI editor fails
**Solution**: See `EMOJI_REMOVAL_GUIDE.md`

### Issue: Supabase connection fails
**Solution**:
1. Verify environment variables are correct
2. Check Supabase project is active
3. Verify KV store table exists

### Issue: App loads but shows blank screen
**Solution**:
1. Check browser console for errors
2. Verify all imports are correct
3. Check `figma:asset` imports are working

---

## Testing Checklist

After deployment, test these features:

### Onboarding
- [ ] Welcome screen loads
- [ ] Can select Dark Matters
- [ ] Can select Light Matters
- [ ] Can complete "Why are you here"
- [ ] Can sign up with email
- [ ] Can log in with existing account

### Main App
- [ ] Discover view shows mock users
- [ ] Constellation view renders
- [ ] Can view user profiles
- [ ] Can open trophy modal
- [ ] Messages view works
- [ ] Settings loads
- [ ] Can log out

### Premium Features
- [ ] Pricing modal opens
- [ ] Premium badge shows (after mock purchase)
- [ ] All trophies unlock

---

## Success! 

Your app is deployed and running. 

**Next Steps:**
1. Test thoroughly
2. Share with beta testers
3. Gather feedback
4. Iterate on features

---

**Need Help?**
- Check `README.md` for project overview
- Check `GIT_SAFE_WORKFLOW.md` for Git issues
- Check `EMOJI_REMOVAL_GUIDE.md` for Unicode issues

**Version**: 0.3.2
**Last Updated**: January 2026
