# Deployment Guide

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

**Configuration:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

Or use Netlify's Git integration:
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### 3. GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

**Important:** Update `vite.config.ts` for GitHub Pages:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

### 4. Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
docker build -t freelancehub .
docker run -p 8080:80 freelancehub
```

### 5. AWS S3 + CloudFront

```bash
# Build the project
npm run build

# Sync to S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### 6. Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

Add `railway.json`:

```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run preview",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

## Environment Variables

For production deployments, set these environment variables:

```bash
VITE_APP_NAME=FreelanceHub
VITE_APP_VERSION=1.0.0
```

For future backend integration:
```bash
VITE_API_URL=your_api_url
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_key
```

## Build Optimization

### Code Splitting

The app automatically code-splits by route. For further optimization:

```typescript
// Lazy load heavy components
const HeavyComponent = lazy(() => import('./HeavyComponent'))
```

### Image Optimization

For production, consider:
1. WebP format for images
2. Responsive images with srcset
3. Lazy loading images
4. CDN for static assets

### Performance Checklist

- [ ] Minify CSS and JS (automatic with Vite)
- [ ] Enable gzip compression on server
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Enable HTTP/2
- [ ] Optimize images
- [ ] Remove console.logs in production

## SSL Certificate

Most platforms provide free SSL certificates. For custom setups:

```bash
# Using Certbot for Let's Encrypt
sudo certbot --nginx -d yourdomain.com
```

## Custom Domain

After deployment:

1. **Vercel/Netlify:** Add domain in dashboard
2. **DNS Settings:**
   - A record: `185.199.108.153`
   - CNAME: `your-app.vercel.app`

3. **Wait for DNS propagation** (up to 48 hours)

## Monitoring

Recommended monitoring tools:
- **Vercel Analytics** (built-in)
- **Google Analytics**
- **Sentry** for error tracking
- **LogRocket** for session replay

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Route 404 Errors

Add `_redirects` file in `public` folder:

```
/* /index.html 200
```

### Environment Variables Not Working

Ensure variables are prefixed with `VITE_`:
```bash
VITE_API_URL=https://api.example.com  # ✅ Works
API_URL=https://api.example.com       # ❌ Won't work
```

## Performance Targets

- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.5s
- **Lighthouse Score:** > 90
- **Bundle Size:** < 500KB (gzipped)

## Security Headers

Configure these headers on your server/CDN:

```
Content-Security-Policy: default-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=()
```

---

For questions or issues, refer to the [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
