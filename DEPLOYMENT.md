# YTC Travel (YouGo Travel Company) - Production Deployment Guide

This document provides a comprehensive guide for deploying and maintaining the **YTC Travel** platform in production.

---

## 1. System Architecture

- **Frontend**: Next.js 16 (App Router, Turbopack, Tailwind CSS v4, Lucide Icons).
- **Backend**: Express.js REST API, Mongoose ORM, Helmet security headers, CORS, Cookie-Parser, Multer/Cloudinary.
- **Database**: MongoDB 6.0+ (Local instance or MongoDB Atlas cluster).
- **Media Storage**: Cloudinary for dynamic image assets (destinations, packages, cabs, hotel deals).
- **Notifications**: Nodemailer with SMTP transport for customer and admin lead notifications.

---

## 2. Server Prerequisites

- **Node.js**: `v20.x` or `v22.x` (LTS recommended)
- **Package Manager**: `npm` (v10+)
- **Process Manager**: `pm2` (`npm install -g pm2`)
- **Web Server / Reverse Proxy**: Nginx with SSL (Let's Encrypt / Certbot)
- **Database**: MongoDB Atlas or self-hosted MongoDB instance

---

## 3. Environment Variables Configuration

### 3.1 Backend Environment (`server/.env`)
Create `server/.env` based on `server/.env.example`:

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ytc_travel?retryWrites=true&w=majority
JWT_SECRET=super_secure_random_64_character_jwt_secret_key_here_for_production
ADMIN_EMAIL=admin@yougotravel.com
ADMIN_PASSWORD=SetAStrongPassword123!
FRONTEND_URL=https://yougotravel.com

# Email Notifications (SMTP)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_smtp_api_key
NOTIFY_EMAIL=bookings@yougotravel.com

# Cloudinary Cloud Storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

> **Security Note**: In production, `JWT_SECRET` must be at least 32 characters long. If shorter, the backend will refuse to start for security safety.

### 3.2 Frontend Environment (`client/.env.local` or Vercel Environment Variables)
Create `client/.env.local` based on `client/.env.example`:

```env
# Backend API Base URL (Must end in /api)
NEXT_PUBLIC_API_URL=https://api.yougotravel.com/api

# Public Canonical Site URL
NEXT_PUBLIC_SITE_URL=https://yougotravel.com
```

---

## 4. Initial Setup & Database Seeding

Run the complete seeder to initialize the super administrator account, tour packages, destinations, video reviews, fleet, hero slides, hotel deals, and newsletter settings:

```bash
# 1. Install dependencies
cd server
npm install

# 2. Seed all database collections
npm run seed:all
```

The master seeder executes the following sequentially:
1. `seedAdmin.js` -> Creates/updates admin account (`admin@yougotravel.com`).
2. `seedData.js` -> 27 Destinations and 34 Tour Packages.
3. `seedVideoReviews.js` -> 4 Customer video reviews.
4. `seedSettings.js` -> Global site branding, contact details, social links, and announcement bar.
5. `seedCabs.js` -> 4 Fleet vehicle tiers.
6. `seedHero.js` -> Hero slide configuration and tagline.
7. `seedHotelDeals.js` -> 4 Partner hotel & flight stay packages.
8. `seedSubscribers.js` -> Initial newsletter subscriber records.

---

## 5. Backend Deployment (PM2 + Nginx)

### 5.1 Starting with PM2
In the `server/` directory, start the Express app with PM2:

```bash
pm2 start app.js --name "ytc-backend" -i max
pm2 save
pm2 startup
```

### 5.2 Nginx Reverse Proxy Configuration
Create `/etc/nginx/sites-available/api.yougotravel.com`:

```nginx
server {
    server_name api.yougotravel.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site and install SSL certificate:
```bash
sudo ln -s /etc/nginx/sites-available/api.yougotravel.com /etc/nginx/sites-enabled/
sudo certbot --nginx -d api.yougotravel.com
```

---

## 6. Frontend Deployment (Vercel or Self-Hosted)

### Option A: Vercel (Recommended for Next.js)
1. Push repository to GitHub/GitLab.
2. Import project into Vercel and set the Root Directory to `client`.
3. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL` = `https://api.yougotravel.com/api`
   - `NEXT_PUBLIC_SITE_URL` = `https://yougotravel.com`
4. Deploy!

### Option B: Self-Hosted Node.js Server
```bash
cd client
npm install
npm run build
pm2 start npm --name "ytc-frontend" -- start -- -p 3000
```

---

## 7. Production Health & Monitoring

- **Health Check Endpoint**:
  `GET https://api.yougotravel.com/api/health`
  Returns status 200 with database connection state and uptime:
  ```json
  {
    "success": true,
    "status": "healthy",
    "environment": "production",
    "uptime": 14285,
    "timestamp": "2026-10-30T10:00:00.000Z",
    "database": {
      "status": "connected",
      "host": "cluster0.mongodb.net",
      "name": "ytc_travel"
    }
  }
  ```

---

## 8. Backup & Maintenance

### 8.1 MongoDB Backups
Set up a daily cron job for database dumps:
```bash
mongodump --uri="<MONGODB_URI>" --out="/backups/mongodb-$(date +\%F)"
```

### 8.2 Log Inspection
```bash
# View backend logs in real-time
pm2 logs ytc-backend

# View frontend logs
pm2 logs ytc-frontend
```

