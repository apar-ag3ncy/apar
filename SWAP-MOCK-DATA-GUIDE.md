# SWAP MOCK DATA GUIDE
**Replace Temporary Data with Your Real Client Information**

---

## 🔄 HOW TO SWAP YOUR REAL DATA IN

This guide shows you exactly how to replace mock data with your real client information when you're ready.

**Time to swap:** 30 minutes
**Code changes:** ZERO
**Downtime:** None (instant update on Vercel)

---

## 📋 YOUR DATA STRUCTURE

Your website uses two JSON files:

```typescript
// 1. PROJECTS (for gallery & featured projects)
content/projects.json

// 2. PORTFOLIO CLIENTS (for GSAP horizontal scroll)
content/portfolio-data.json
```

Both use the same JSON structure. Easy to manage!

---

## 🎯 EXACT STRUCTURE TO FOLLOW

### **Projects File** (content/projects.json)

```json
{
  "projects": [
    {
      "id": "unique-slug",              // lowercase, no spaces
      "title": "Project Name",          // Exact project name
      "category": "branding",           // branding|marketing|digital|ai
      "description": "Short summary",   // 1-2 sentences
      "year": 2024,                     // Year completed
      "images": [                       // Project images
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg"
      ],
      "featured": true,                 // Show on home? true/false
      "tags": ["tag1", "tag2"],         // Keywords
      "metrics": {                      // Results/outcomes
        "metric_name": "value",
        "another_metric": "value"
      }
    },
    // More projects...
  ]
}
```

### **Portfolio Clients File** (content/portfolio-data.json)

```json
{
  "portfolioClients": [
    {
      "id": "client-slug",              // lowercase, no spaces
      "name": "Client Name",            // Exact name
      "description": "About this client",  // Who they are
      "industry": "Industry Type",      // Their industry
      "logo": "url-to-logo",            // Logo image
      "works": [                        // Their projects (3-5)
        {
          "id": "work-1",               // unique ID
          "title": "Work Title",        // Project name
          "category": "branding",       // branding|marketing|digital|ai
          "description": "Description", // What you did
          "image": "url",               // Main project image
          "beforeAfter": {              // Optional
            "before": "url",
            "after": "url"
          },
          "metrics": {                  // Results
            "metric": "value"
          },
          "tags": ["tag1"]              // Keywords
        },
        // More works...
      ]
    },
    // More clients...
  ]
}
```

---

## 📸 HOW TO COLLECT YOUR DATA

### **For Each Project, Gather:**

1. **Project Title** - Exact name
2. **Category** - branding, marketing, digital, or ai
3. **Description** - What you did (1-2 sentences)
4. **Year** - When completed
5. **Images** - 2-3 project images (1000px+ width)
6. **Metrics** - Results (% increase, users gained, etc)
7. **Tags** - Keywords (optional)
8. **Featured** - Show on home? (pick your 3-4 best)

### **For Each Client, Gather:**

1. **Client Name** - Exact name
2. **Industry** - Their business area
3. **Description** - About them (1-2 sentences)
4. **Logo** - Client logo image
5. **Works** - 3-5 projects you did for them
   - Same structure as projects above

---

## 🖼️ IMAGE REQUIREMENTS

**All images should be:**
- ✅ JPG or PNG format
- ✅ At least 1000px wide
- ✅ Optimized (use TinyPNG or similar)
- ✅ Hosted online (Vercel's CDN, AWS, etc.)

**Best practices:**
- Use HTTPS URLs only
- Format: `https://yourdomain.com/images/project-name.jpg`
- Or use: Vercel's automatic image optimization
- Or use: Cloudinary free tier

---

## 🚀 3-STEP SWAP PROCESS

### **Step 1: Prepare Your Data**

Create your JSON files with this structure:

```bash
# Create your files
touch my-projects.json
touch my-clients.json

# Or edit existing ones in your project:
content/projects.json
content/portfolio-data.json
```

### **Step 2: Test Locally**

Before deploying, test your website locally:

```bash
# Copy your data into content/
cp my-projects.json content/projects.json
cp my-clients.json content/portfolio-data.json

# Start dev server
npm run dev

# Visit http://localhost:3000 and verify
# Check all pages load
# Test portfolio scroll
# Verify images appear
```

### **Step 3: Deploy to Vercel**

```bash
# Commit your changes
git add content/
git commit -m "Add real client data"
git push origin main

# Vercel auto-deploys
# Your site updates automatically!
```

---

## 📝 QUICK TEMPLATE

Copy this template and fill in your data:

```json
{
  "projects": [
    {
      "id": "client-name-project-1",
      "title": "[YOUR PROJECT NAME]",
      "category": "[branding|marketing|digital|ai]",
      "description": "[What you created, 1-2 sentences]",
      "year": [YEAR],
      "images": [
        "[YOUR IMAGE URL 1]",
        "[YOUR IMAGE URL 2]"
      ],
      "featured": [true/false],
      "tags": ["[tag1]", "[tag2]"],
      "metrics": {
        "[metric1]": "[value1]",
        "[metric2]": "[value2]"
      }
    }
  ],
  "portfolioClients": [
    {
      "id": "[client-slug]",
      "name": "[CLIENT NAME]",
      "description": "[Who they are, 1-2 sentences]",
      "industry": "[INDUSTRY]",
      "logo": "[LOGO URL]",
      "works": [
        {
          "id": "work-1",
          "title": "[WORK TITLE]",
          "category": "[branding|marketing|digital|ai]",
          "description": "[What you did]",
          "image": "[PROJECT IMAGE URL]",
          "beforeAfter": {
            "before": "[BEFORE IMAGE URL]",
            "after": "[AFTER IMAGE URL]"
          },
          "metrics": {
            "[metric]": "[value]"
          },
          "tags": ["[tag1]"]
        }
      ]
    }
  ]
}
```

---

## 🔍 VALIDATION CHECKLIST

Before deploying, verify:

### **For each project:**
- [ ] ID is unique and lowercase (no spaces)
- [ ] Title is clear and professional
- [ ] Category is one of: branding, marketing, digital, ai
- [ ] Description is 1-2 sentences
- [ ] Year is reasonable (2020-2024)
- [ ] Images are HTTPS URLs
- [ ] Images actually load (test in browser)
- [ ] Metrics have meaningful values
- [ ] Featured is true/false only

### **For each client:**
- [ ] ID is unique and lowercase (no spaces)
- [ ] Name is exact client name
- [ ] Industry is clear
- [ ] Logo URL works
- [ ] Has 3-5 works
- [ ] Each work follows project structure above

### **Overall:**
- [ ] Valid JSON (test with `jsonlint.com`)
- [ ] No duplicate IDs
- [ ] All URLs are HTTPS
- [ ] All images accessible
- [ ] File saved as `projects.json` and `portfolio-data.json`

---

## ✅ JSON VALIDATION

**Before deploying, validate your JSON:**

### **Option 1: Online Validator**
Visit https://jsonlint.com and paste your JSON. It will catch errors.

### **Option 2: In VS Code**
1. Open your JSON file
2. Right-click → Format Document
3. If it breaks, there's a syntax error
4. Fix and try again

### **Option 3: Node.js**
```bash
# In terminal:
node -e "const json = require('./content/projects.json'); console.log(JSON.stringify(json, null, 2))"
```

---

## 🎯 COMMON ERRORS & FIXES

### **Error: "Cannot read property 'map'"**
**Fix:** Ensure your JSON file is valid. Check:
- Commas between objects
- No trailing commas after last item
- All quotes properly closed

### **Error: Images not loading**
**Fix:** 
- Use HTTPS URLs only (not HTTP)
- Verify URL in browser first
- Check file actually exists at that URL

### **Error: Routes not updating**
**Fix:**
- Clear browser cache
- Hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Check Vercel deployment completed

### **Error: Old data still showing**
**Fix:**
- Ensure you saved the JSON file
- Ensure you committed and pushed to Git
- Wait 30 seconds for Vercel to rebuild
- Do hard refresh in browser

---

## 📊 EXAMPLE: SWAPPING 1 CLIENT

### **Your Data:**

Client: "Acme Corp - Brand Redesign"
- Worked on logo, website, brand guidelines
- Increased brand recognition by 45%
- Completed in 2023

### **Mock Data (before):**
```json
{
  "id": "client-startups",
  "name": "TechStart Co.",
  "description": "Branding and go-to-market strategy for Series A tech startup"
}
```

### **Your Data (after):**
```json
{
  "id": "client-acme",
  "name": "Acme Corp",
  "description": "Complete brand redesign for Fortune 500 tech company"
}
```

**That's it! Just replace the values. Structure stays the same.**

---

## 🔄 PARTIAL SWAP

You don't need to replace everything at once!

```
Timeline:
Week 1: Website launches with mock data
Week 2: Swap in Client A (real data)
Week 3: Swap in Clients B, C (real data)
Week 4: Replace all projects with real ones
...
```

**Just update what you have ready. Structure never changes.**

---

## 💾 FILE LOCATIONS

When you create your Next.js project:

```
apar-website/
├── content/
│   ├── projects.json          ← Your projects gallery
│   ├── portfolio-data.json    ← Your GSAP portfolio
│   └── services.json          (optional)
├── public/
│   └── images/
│       ├── project1.jpg
│       ├── project2.jpg
│       └── ...
└── ...
```

---

## 🌐 HOSTING YOUR IMAGES

Three options:

### **Option 1: Vercel (Easiest)**
```
1. Create /public/images/ folder
2. Upload images there
3. Reference as: /images/project.jpg
4. Automatic optimization!
```

### **Option 2: Cloudinary (Free tier)**
```
1. Sign up at cloudinary.com
2. Upload your images
3. Copy the URL
4. Use in your JSON
```

### **Option 3: AWS S3 (Scalable)**
```
1. Create S3 bucket
2. Upload images
3. Copy URL
4. Use in your JSON
```

**Recommended:** Vercel (comes with your hosting)

---

## 🎬 EXAMPLE: FULL SWAP

Here's what a complete swap looks like:

**Before (mock):**
```json
{
  "projects": [
    { "id": "branding-saas", "title": "SaaS Platform Brand Identity" },
    { "id": "marketing-ecommerce", "title": "E-commerce Marketing Campaign" }
  ]
}
```

**After (your real work):**
```json
{
  "projects": [
    { 
      "id": "logo-design-xyz", 
      "title": "XYZ Corp Logo Design",
      "description": "Modern logo for fintech startup",
      "year": 2024,
      "images": ["https://mysite.com/xyz-logo.jpg"],
      "metrics": { "client_satisfaction": "10/10" }
    },
    { 
      "id": "branding-campaign-abc", 
      "title": "ABC Brand Campaign",
      "description": "Multi-channel brand campaign",
      "year": 2023,
      "images": ["https://mysite.com/abc-campaign.jpg"],
      "metrics": { "engagement": "+300%" }
    }
  ]
}
```

**Same structure. Just your data. Deploy and you're done.**

---

## 🚀 DEPLOYMENT CHECKLIST

Before you deploy:

1. [ ] JSON is valid (no syntax errors)
2. [ ] All IDs are unique
3. [ ] All URLs are HTTPS
4. [ ] All images load correctly
5. [ ] Data tested locally (`npm run dev`)
6. [ ] Files saved to correct location (`content/`)
7. [ ] Git committed: `git add content/ && git commit -m "Update client data"`
8. [ ] Git pushed: `git push origin main`
9. [ ] Wait for Vercel build (30 seconds)
10. [ ] Hard refresh browser (Cmd+Shift+R)
11. [ ] Verify all pages load correctly
12. [ ] Check portfolio scroll works

---

## 🎯 TIMELINE FOR CONTENT SWAP

```
Day 1-14: Website launches with MOCK DATA
         (fully functional, beautiful design)

Week 3-4: Gather YOUR CLIENT DATA
         (collect projects, images, metrics)

Week 4: SWAP in your data
       (30 min swap, automatic deployment)

Result: Website with YOUR work, same design
```

---

## 📞 QUESTIONS?

**Q: Do I need all clients at once?**
A: No! Swap them in one at a time.

**Q: Can I keep some mock data?**
A: Yes! Mix real and mock as needed.

**Q: What if I don't have images?**
A: Add them later. Mock images work fine for now.

**Q: Do I need to change code?**
A: No! Same JSON structure, no code changes.

**Q: How often can I update?**
A: Anytime. Update JSON, deploy, done.

**Q: Will it affect performance?**
A: No. Same optimization whether mock or real.

---

## ✨ THE BEST PART

**Build now. Add content later. Zero disruption.**

You get a beautiful, fully functional website running immediately. Then, whenever your real client content is ready, you swap it in seamlessly. No rebuilding. No code changes. Just data replacement.

**That's the power of proper architecture.** 🚀

---

**Ready to swap when you have your data? Just follow the 3 steps above! For now, enjoy building with mock data. 🎉**
