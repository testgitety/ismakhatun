# Browser Error Troubleshooting

## Common Issues & Solutions

### Issue 1: Module Import Errors
If you see errors like "Cannot find module" or import errors:

**Check:** All component files exist in `src/components/`
**Files needed:**
- Header.jsx
- Hero.jsx
- Projects.jsx
- ProfessionalProjects.jsx
- Skills.jsx
- TestPlans.jsx
- ContentCreation.jsx
- Education.jsx
- Contact.jsx
- Footer.jsx

### Issue 2: Missing Dependencies
**Error:** Package not found

**Solution:**
```bash
cd client
npm install
```

### Issue 3: Tailwind CSS Not Loading
**Symptom:** Page loads but no styling

**Check:**
1. `tailwind.config.js` exists
2. `postcss.config.js` exists
3. `index.css` has Tailwind directives

### Issue 4: Port Issues
**Error:** Address already in use

**Solution:** Server started on port 5175 instead of 5173

**Access:** http://localhost:5175

### Issue 5: React Hot Toast Error
If you see toast-related errors:

**Solution:**
```bash
cd client
npm install react-hot-toast
```

## Steps to Debug

1. **Open Browser Console** (F12)
2. **Check for red error messages**
3. **Note the exact error text**
4. **Check Network tab for failed requests**

## Quick Fixes

### Clear Cache and Restart
```bash
# Stop dev server (Ctrl+C)
cd client
rm -rf node_modules/.vite
npm run dev
```

### Reinstall Dependencies
```bash
cd client
rm -rf node_modules
npm install
npm run dev
```

## What to Share

Please provide:
1. ✅ Exact error message from browser
2. ✅ Console errors (red text in browser F12 console)
3. ✅ Screenshot of the error (if possible)
