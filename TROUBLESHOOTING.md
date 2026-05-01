# 🔧 Troubleshooting Guide

Solutions to common issues with DevPortfolio.

## 🚨 Backend Issues

### Problem: "npm: command not found"

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart your terminal/command prompt
3. Run `npm install` again

---

### Problem: "Cannot find module 'express'"

**Solution:**
```bash
# Clear node_modules and reinstall
rm -r node_modules          # Mac/Linux
rmdir /s node_modules      # Windows

# Reinstall
npm install
```

---

### Problem: "Port 3000 already in use"

**Solution 1: Use a different port**
```bash
# Edit .env file
PORT=3001
```
Then restart: `npm start`

**Solution 2: Kill process on port 3000**

Windows:
```bash
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

Mac/Linux:
```bash
lsof -i :3000
kill -9 [PID]
```

---

### Problem: Server starts but says "Cannot GET /"

**Solution:**
1. Make sure you're accessing `http://localhost:3000`
2. Check that `index.html` is in the root directory
3. Restart server: `npm start`

---

### Problem: "npm start" does nothing or hangs

**Solution:**
```bash
# Press Ctrl+C to stop
# Then try:
npm install
npm start

# Or check for errors:
node server.js
```

---

## 🎨 Frontend Issues

### Problem: Styles not loading (page looks broken)

**Solution 1: Clear browser cache**
- Windows: `Ctrl+Shift+Delete`
- Mac: `Cmd+Shift+Delete`
- Select "All time" → Clear

**Solution 2: Check CSS file location**
```
Root directory should have:
✅ style.css
✅ main.js
✅ index.html
```

**Solution 3: Check Bootstrap CDN**
- Open DevTools (F12)
- Go to Network tab
- Check if Bootstrap CSS loads (green checkmark)

---

### Problem: Welcome popup not showing

**Solution 1: Check localStorage**
- Open DevTools (F12)
- Go to Application → Local Storage
- Find and delete the entry for your domain
- Refresh page

**Solution 2: Check if JavaScript is enabled**
- DevTools → Console
- No red errors?
- Refresh page

---

### Problem: Images not displaying

**Solution 1: Check internet connection**
- Images are from Unsplash (requires internet)
- If offline, replace URLs with local paths

**Solution 2: Replace image URL**
In `index.html` or project pages, change:
```html
<!-- From Unsplash (needs internet): -->
<img src="https://images.unsplash.com/..." alt="...">

<!-- To local file: -->
<img src="images/my-image.jpg" alt="...">
```

---

### Problem: Animations not playing

**Solution:**
1. Check browser compatibility (modern browser required)
2. Open DevTools → Performance
3. Check if CSS transitions are running
4. Clear cache and refresh

---

## 📱 Responsive Design Issues

### Problem: Site not responsive on mobile

**Solution:**
1. Check meta viewport tag in `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
2. Open DevTools (F12)
3. Click device toggle (top-left)
4. Refresh page

---

### Problem: Text too small on mobile

**Solution:**
1. Check DevTools device settings
2. Zoom level should be 100%
3. Meta viewport should be present

---

## 📧 Contact Form Issues

### Problem: Form doesn't submit

**Solution 1: Check if server is running**
```bash
# Terminal 1: Start server
npm start

# Terminal 2: Test API
curl http://localhost:3000/api/health
```

**Solution 2: Check browser console**
1. Open DevTools (F12)
2. Go to Console tab
3. Look for red errors
4. Take screenshot and report error message

**Solution 3: Check CORS settings**
In `server.js`, line 10 should have:
```javascript
app.use(cors());
```

---

### Problem: Form data not saving

**Solution:**
1. Check if `logs/` directory exists
2. If not, server will create it automatically
3. Restart server: `npm start`
4. Submit form again

Check if file was created:
```bash
ls logs/           # Mac/Linux
dir logs           # Windows
```

---

## 🔗 Link Issues

### Problem: Project links don't work

**Solution:**
1. Check file paths in `index.html` (around line 150)
2. Should be: `href="pages/project-1.html"`
3. Make sure files exist: `pages/project-1.html`
4. Check for typos in filenames

---

### Problem: "Back to Projects" link doesn't work

**Solution:**
In `pages/project-1.html`, check line with:
```html
<a href="../index.html#projects" class="back-link">
```
- `../` goes up one level
- `#projects` jumps to projects section

---

### Problem: Footer links return 404

**Solution:**
1. Create missing topic files:
```bash
# Copy template
copy pages\topic-1.html pages\topic-2.html
copy pages\topic-1.html pages\topic-3.html
# etc.
```

2. Or update footer links in `index.html` to point to existing files

---

## 🐛 Browser Console Errors

### Error: "Uncaught TypeError: Cannot read property 'xyz' of null"

**Solution:**
1. Check if element exists in HTML
2. Check element ID/class name matches
3. Make sure JavaScript runs after HTML loads
4. Check browser console for line number

---

### Error: "Failed to fetch from /api/..."

**Solution:**
1. Check if backend server is running: `npm start`
2. Check port is 3000: `netstat -ano | findstr :3000`
3. Check API endpoint exists in `server.js`
4. Check CORS is enabled in `server.js`

---

### Error: "Uncaught SyntaxError in main.js"

**Solution:**
1. Open `main.js` in editor
2. Check for missing semicolons or brackets
3. Line number shown in console
4. Fix the syntax error
5. Refresh browser

---

## 📊 Performance Issues

### Problem: Page loads slowly

**Solution:**
1. Check internet connection (Unsplash images)
2. Use local images instead
3. Optimize image sizes (compress)
4. Check DevTools Network tab
5. Look for slow requests

---

### Problem: Animations lag or stutter

**Solution:**
1. Reduce number of simultaneous animations
2. Check hardware acceleration: DevTools → Settings → Rendering
3. Use `transform: translate()` instead of `left/top`
4. Close background applications

---

## 🚀 Deployment Issues

### Problem: Deployed site doesn't work

**Solution:**
1. Check environment variables in hosting platform
2. Update `API_URL` in `.env` if needed
3. Check all dependencies are listed in `package.json`
4. Ensure `PORT` can be changed (for hosted environments)
5. Check logs for errors

---

## 🆘 Still Having Issues?

### Debug Steps:
1. **Open Developer Tools** (F12)
2. **Check Console tab** for red error messages
3. **Note the error message exactly**
4. **Check line numbers** shown in error
5. **Screenshot the error**

### What to Check:
- ✅ Node.js installed: `node --version`
- ✅ npm installed: `npm --version`
- ✅ Dependencies installed: `npm install`
- ✅ Server running: `npm start`
- ✅ Port available: `netstat -ano | findstr :3000`
- ✅ Files exist: `ls pages/`
- ✅ Browser cache cleared
- ✅ Modern browser (Chrome, Firefox, Safari, Edge)

### Files to Check:
1. `index.html` - Structure correct?
2. `style.css` - CSS loads?
3. `main.js` - JavaScript loads?
4. `server.js` - Backend starts?
5. `.env` - Config correct?
6. `package.json` - Dependencies listed?

---

## 📞 Support Resources

- **Documentation:** `README.md`
- **Quick Start:** `QUICKSTART.md`
- **Page Creation:** `PAGES_CREATION_GUIDE.md`
- **Bootstrap Docs:** https://getbootstrap.com/docs/
- **Node.js Docs:** https://nodejs.org/docs/
- **Express Docs:** https://expressjs.com/

---

## ✅ Verification Checklist

Before presenting, verify:

- [ ] `npm install` completes without errors
- [ ] `npm start` shows "Server running on port 3000"
- [ ] Browser opens to `http://localhost:3000` without errors
- [ ] Welcome popup appears
- [ ] Projects section shows 30 cards
- [ ] Hovering over cards shows effects
- [ ] Clicking "View Details" opens project page
- [ ] Footer links navigate to topic pages
- [ ] Contact form can be filled and submitted
- [ ] No red errors in DevTools Console
- [ ] Page is responsive (F12 → Device toggle)
- [ ] All images load
- [ ] Animations play smoothly

---

**Last Updated:** 2026-04-29  
**Status:** ✅ Complete Troubleshooting Guide  

**If issue persists:** Check the specific section above for your problem!
