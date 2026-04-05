# Deployment Guide - ConnectHub Landing Page

This guide covers deploying your stunning ConnectHub landing page to production.

## 🚀 Quick Deploy to Popular Platforms

### 1. Vercel (Recommended - Easiest)

#### Prerequisites:
- Vercel account (free at vercel.com)
- GitHub account

#### Steps:
1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/social-media.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com/new)
3. Click "Import Git Repository"
4. Select your GitHub repo
5. Click "Deploy"

#### Environment Variables:
- No additional ENV vars needed for this static site

#### Build Settings (Auto-detected):
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

---

### 2. Netlify

#### Prerequisites:
- Netlify account (free at netlify.com)
- GitHub account

#### Steps:
1. Go to [netlify.com](https://app.netlify.com/signup)
2. Click "Connect to Git"
3. Select GitHub and authenticate
4. Choose your repository
5. Deploy settings auto-fill:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

### 3. GitHub Pages

#### Steps:
1. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/social-media/',  // Your repo name
     plugins: [react()],
   })
   ```

2. Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       
       steps:
         - uses: actions/checkout@v3
         
         - name: Use Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'
         
         - run: npm install
         - run: npm run build
         
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. Go to repo Settings → Pages → Source: gh-pages

---

### 4. AWS S3 + CloudFront

#### Prerequisites:
- AWS account with S3 and CloudFront access

#### Steps:
1. Create S3 bucket:
   ```bash
   aws s3 mb s3://connecthub-landing --region us-east-1
   ```

2. Enable static website hosting in S3 console

3. Build and deploy:
   ```bash
   npm run build
   aws s3 sync dist/ s3://connecthub-landing/
   ```

4. Create CloudFront distribution for the S3 bucket

5. Update Route 53 (if using custom domain)

---

### 5. Firebase Hosting

#### Prerequisites:
- Firebase account
- Firebase CLI installed: `npm install -g firebase-tools`

#### Steps:
1. Initialize Firebase:
   ```bash
   firebase init
   # Choose: Hosting
   # Public directory: dist
   # Single-page app: Yes
   ```

2. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

---

## 🔧 Pre-Deployment Checklist

- [ ] All links are functional
- [ ] Images are optimized
- [ ] No console errors (F12 → Console)
- [ ] Mobile responsive (test on multiple devices)
- [ ] Page loads under 3 seconds
- [ ] SEO meta tags are set (update `index.html`)
- [ ] Analytics code added (Google Analytics, etc.)
- [ ] Custom domain ready (if using)
- [ ] HTTPS enabled (all platforms auto-enable)
- [ ] Environment variables set (if any)

## 🔍 Performance Optimization

### Build Optimization:
```bash
npm run build
# Check dist folder size
ls -lah dist/
```

### Image Optimization:
- Replace placeholder gradients with optimized SVGs if needed
- Use modern image formats (WebP)
- Compress assets

### Code Splitting:
Already optimized with Vite's automatic code splitting.

---

## 📊 Analytics Setup

### Add Google Analytics:

Update `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your Google Analytics ID.

---

## 🌐 Custom Domain Setup

### For Vercel:
1. Go to Project Settings → Domains
2. Enter your domain
3. Update DNS records at your registrar

### For Netlify:
1. Go to Settings → Domain management
2. Add custom domain
3. Update DNS settings

### DNS Configuration Example (GoDaddy/Namecheap):
- **CNAME**: www → your-deployment-url.com
- **A Record**: @ → IP address provided by platform

---

## 🔐 Security Best Practices

- [ ] Enable HTTPS (auto on all platforms)
- [ ] Add security headers
- [ ] Regular dependency updates: `npm update`
- [ ] Use environment variables for sensitive data
- [ ] Enable DDoS protection (CloudFlare, Akamai)

---

## 📈 Monitoring & Maintenance

### Setup Monitoring:
- **Uptime**: UptimeRobot (free), PingCom
- **Performance**: Google PageSpeed Insights
- **Error Tracking**: Sentry, Rollbar
- **Analytics**: Google Analytics, Mixpanel

### Regular Updates:
```bash
# Check for outdated packages
npm outdated

# Update packages safely
npm update
```

---

## 🚨 Troubleshooting

### Build Fails:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Pages Not Creating:
- Verify build command outputs to `dist`
- Check that `index.html` is in dist root

### Styles Not Loading:
- Ensure Tailwind CSS is properly compiled
- Check that `postcss.config.js` exists

### Animations Laggy:
- Reduce particle count in `BackgroundParticles.jsx`
- Disable some hover effects on mobile
- Enable hardware acceleration in browser

---

## 💰 Cost Estimates (Monthly)

| Platform | Free Tier | Paid Plan |
|----------|-----------|-----------|
| Vercel | ✅ Unlimited | $20/mo |
| Netlify | ✅ Unlimited | $19/mo |
| GitHub Pages | ✅ Unlimited | N/A |
| Firebase | ✅ 1 GB storage | Pay per GB |
| AWS S3 + CloudFront | ⚠️ Limited | ~$2-5/mo |

---

## 🎯 Post-Deployment

1. **Share**: Tweet your launch! 🚀
2. **Monitor**: Check analytics and error tracking
3. **Iterate**: Gather feedback and improve
4. **Scale**: Add features based on user behavior

---

## 📚 Additional Resources

- [Vite Deployment Docs](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Guides](https://docs.netlify.com/)
- [React Best Practices](https://react.dev/learn)

---

**Happy deploying! 🎉**
