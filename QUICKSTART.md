# 🚀 Quick Start Guide

Get your DevPortfolio running in 2 minutes!

## Prerequisites
- Node.js installed (v14+) → [Download](https://nodejs.org/)
- Code editor (VS Code recommended)

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Start the Server
```bash
npm start
```

You'll see:
```
✅ Server running on http://localhost:3000
```

## Step 3: Open in Browser
```
http://localhost:3000
```

## 🎯 What to See

### ✅ Working Features
1. **Welcome Popup** - Should appear on first visit (click X to close)
2. **Portfolio Section** - 30 project cards with images
3. **Navigation** - Smooth scrolling between sections
4. **Project Links** - Click "View Details" to see project pages
5. **Contact Form** - Fill out and submit (check console for API response)
6. **Footer Links** - Click topic links (currently topic-1 is available)

### 📡 API Endpoints
Test these in browser:
- Health check: http://localhost:3000/api/health
- Projects: http://localhost:3000/api/projects

## 🐛 If Something Doesn't Work

### Port Already in Use?
Edit `.env` and change:
```
PORT=3001
```
Then restart server.

### Styles not loading?
- Press `Ctrl+Shift+Delete` to clear browser cache
- Reload page

### Backend not connecting?
Check if server is running:
```bash
npm start
```

Check for errors in terminal output.

## 📚 What's Included

| File | Purpose |
|------|---------|
| `index.html` | Main portfolio page |
| `style.css` | All styling & animations |
| `main.js` | Frontend interactivity |
| `server.js` | Backend server |
| `package.json` | Dependencies |

## 🎨 Customization Quick Tips

### Change Colors
Edit `style.css` lines 1-5:
```css
--primary-color: #667eea;
--secondary-color: #764ba2;
```

### Update Project Names
Edit `index.html` project section (around line 150)

### Change Welcome Message
Edit `main.js` line ~50

## 📞 Development Mode

For auto-reload during development:
```bash
npm run dev
```

## ✨ Next Steps

1. **Create remaining pages** - See `PAGES_CREATION_GUIDE.md`
2. **Customize content** - Update project descriptions
3. **Test on mobile** - Press F12, click device toggle
4. **Test form submission** - Fill contact form and submit
5. **Deploy** - Use Heroku, Vercel, or similar

## 🎓 Learning Resources

Inside your project:
- 📖 `README.md` - Full documentation
- 📋 `PAGES_CREATION_GUIDE.md` - How to create pages
- 💻 `pages/project-1.html` - Project page example
- 📝 `pages/topic-1.html` - Topic page example

## 🏆 Presentation Checklist

Before presenting:
- [ ] Server is running (`npm start`)
- [ ] Welcome popup appears
- [ ] Click a project card → Goes to project page
- [ ] Contact form works → Check browser console
- [ ] Click footer link → Goes to topic page
- [ ] Hover effects work → Cards lift, buttons glow
- [ ] Mobile view works → Press F12, toggle device

## 💡 Pro Tips

1. **Show animations slowly** - Scroll smoothly to let animations play
2. **Test contact form** - Shows backend integration
3. **Open DevTools** - Show network requests in Console tab
4. **Show responsive design** - Use F12 device toolbar
5. **Mention skills demonstrated** - Bootstrap, CSS, JavaScript, Node.js

## 📊 Project Structure

```
apps website/
├── index.html          ← Main page
├── style.css           ← Styling
├── main.js             ← Frontend code
├── server.js           ← Backend
├── package.json        ← Dependencies
├── .env                ← Config
│
├── pages/
│   ├── project-1.html  ← Example project
│   ├── project-2.html  ← Example project
│   ├── topic-1.html    ← Example topic
│   └── template.html   ← Base template
│
└── README.md           ← Full documentation
```

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change PORT in .env |
| npm not found | Install Node.js |
| Style not loading | Clear browser cache |
| Images not showing | Check internet connection |
| Form not submitting | Check backend is running |

---

**Status:** ✅ Ready to Present  
**Time to Deploy:** ~5-10 minutes  
**Difficulty:** ⭐ Easy - Just run npm install + npm start  

**Happy coding! 🎉**
