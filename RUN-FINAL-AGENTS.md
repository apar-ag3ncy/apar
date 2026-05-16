# RUN THE FINAL 3 AGENTS - COMPLETE YOUR WEBSITE
**You have GSAP done. Now finish everything with 3 prompts.**

---

## 🎯 YOU HAVE 3 PROMPTS READY

1. **COMPONENTS-COMPLETE-PROMPT.txt** - Write all 18 components
2. **PAGES-COMPLETE-PROMPT.txt** - Write all 8 pages  
3. **ASSETS-COMPLETE-PROMPT.txt** - Create A-letter GIF + component

---

## 🚀 AGENT 5: COMPONENTS (Run this NOW)

**In your project directory, run:**

```bash
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/COMPONENTS-COMPLETE-PROMPT.txt)"
```

**What happens:**
- Claude generates ALL 18 components
- Files write directly to `components/` folder
- Each component is complete, typed, ready to use
- ~60 minutes to complete

**While waiting, continue to next agent...**

---

## 📄 AGENT 6: PAGES (Run this while Agent 5 is working)

**In your project directory, run:**

```bash
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/PAGES-COMPLETE-PROMPT.txt)"
```

**What happens:**
- Claude generates ALL 8 pages
- Files write directly to `app/` folder
- Home, portfolio, projects, detail pages all done
- Routes working, SEO included
- ~45 minutes to complete

---

## 🎁 AGENT 7: ASSETS (Run while others are working)

**In your project directory, run:**

```bash
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/ASSETS-COMPLETE-PROMPT.txt)"
```

**What happens:**
- Claude creates A-letter animated GIF
- Creates React component wrapper
- Files go to `public/animations/` and `components/`
- ~30 minutes to complete

---

## ⏱️ TOTAL TIME

```
Agent 5 (Components): 60 minutes
Agent 6 (Pages):      45 minutes (can run in parallel)
Agent 7 (Assets):     30 minutes (can run in parallel)
────────────────────────────
TOTAL: ~60 minutes (running in parallel)
```

---

## 🎯 THE MAGIC COMMAND

Run all 3 at once (open 3 separate terminals):

### **Terminal 1:**
```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/COMPONENTS-COMPLETE-PROMPT.txt)"
```

### **Terminal 2:**
```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/PAGES-COMPLETE-PROMPT.txt)"
```

### **Terminal 3:**
```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/ASSETS-COMPLETE-PROMPT.txt)"
```

**All 3 run simultaneously. Everything done in ~60 minutes.**

---

## ✅ AFTER ALL 3 AGENTS COMPLETE

### **Step 1: Copy mock data**

```bash
cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/projects.json
cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/portfolio-data.json
```

### **Step 2: Install GSAP (if not already done)**

```bash
npm install gsap
```

### **Step 3: Start dev server**

```bash
npm run dev
```

### **Step 4: Visit website**

```
http://localhost:3000
```

---

## 🎉 WHAT YOU'LL SEE

- ✅ Home page with hero animation
- ✅ Navigation with animated A-letter logo
- ✅ Services showcase
- ✅ Featured projects
- ✅ Portfolio page with GSAP horizontal scroll
- ✅ Projects gallery with filtering
- ✅ Project detail pages
- ✅ All routes working
- ✅ Mobile responsive
- ✅ Zero console errors

---

## 🚀 FINAL CHECKLIST

```
[ ] Run Agent 5 (Components)
[ ] Run Agent 6 (Pages)
[ ] Run Agent 7 (Assets)
[ ] Wait for all to complete (~60 minutes)
[ ] Copy mock data to content/
[ ] npm install gsap
[ ] npm run dev
[ ] Visit http://localhost:3000
[ ] Verify everything works
[ ] Celebrate! 🎉
```

---

## 💡 IF SOMETHING DOESN'T WORK

**"Module not found"**
- Wait for all agents to finish
- Check file paths in imports
- Restart dev server: `npm run dev`

**"GSAP not found"**
- Run: `npm install gsap`

**"Image not loading"**
- Make sure mock data is in `content/` folder
- Clear browser cache
- Restart dev server

**"Routes not working"**
- Make sure all page files are in `app/` folder
- Restart dev server
- Check dynamic route syntax

---

## 🎯 THAT'S IT!

**3 prompts. 60 minutes. Complete website.**

Run them now. Don't wait. Everything gets written directly.

---

**GO! Run the commands above and your website will be done! 🚀**
