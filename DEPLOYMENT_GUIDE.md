# Portfolio Deployment Guide

This guide will help you set up EmailJS for the contact form and deploy your portfolio to Netlify.

## Prerequisites

1. **GitHub Account** - Sign up at [github.com](https://github.com)
2. **EmailJS Account** - Sign up at [emailjs.com](https://www.emailjs.com) (Free tier available)
3. **Netlify Account** - Sign up at [netlify.com](https://www.netlify.com) (Free)

## Step 1: Set Up EmailJS

### 1.1 Create EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com) and sign up for a free account
2. Verify your email address

### 1.2 Create Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Connect your email account
5. Copy the **Service ID** (e.g., `service_abc123`)

### 1.3 Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:

```html
Subject: New Contact Form Submission - {{subject}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
Reply-to: {{reply_to}}
```

4. Save the template and copy the **Template ID** (e.g., `template_xyz789`)

### 1.4 Get Your Public Key
1. Go to **Account** (click your name in top right)
2. Under **API Keys**, copy your **Public Key** (e.g., `user_abc123`)

## Step 2: Configure Your Angular App

### 2.1 Update Email Service Configuration

Open `src/app/services/email.service.ts` and update these values:

```typescript
private publicKey = 'YOUR_PUBLIC_KEY';      // From step 1.4
private serviceId = 'YOUR_SERVICE_ID';      // From step 1.2
private templateId = 'YOUR_TEMPLATE_ID';    // From step 1.3
```

Replace the placeholder values with your actual EmailJS credentials.

### 2.2 Test Locally

Run your app locally to test the contact form:

```bash
npm run serve
```

Fill out the contact form and submit it. You should receive an email with the form data.

## Step 3: Deploy to GitHub

### 3.1 Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit - Portfolio with EmailJS integration"
```

### 3.2 Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository (e.g., `portfolio`)
3. Don't initialize it with README, .gitignore, or license

### 3.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Netlify

### 4.1 Connect GitHub to Netlify

1. Log in to [Netlify](https://app.netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub**
4. Authorize Netlify to access your GitHub account
5. Select your `portfolio` repository

### 4.2 Configure Build Settings

Netlify will auto-detect Angular. Use these settings:

- **Build command:** `npm run build`
- **Publish directory:** `dist/portfolio/browser`

### 4.3 Deploy

1. Click **Deploy site**
2. Wait for the build to complete (2-5 minutes)
3. Your site will be live at `https://your-site-name.netlify.app`

### 4.4 (Optional) Custom Domain

1. In Netlify dashboard, go to **Domain settings**
2. Click **Add custom domain**
3. Follow the instructions to connect your domain

## Step 5: Test Live Site

1. Visit your Netlify URL
2. Test the contact form
3. Verify you receive emails
4. Test all navigation buttons

## Troubleshooting

### Contact Form Not Working

1. **Check Console**: Open browser developer tools (F12) and check for errors
2. **Verify Credentials**: Double-check your EmailJS keys in `email.service.ts`
3. **Check EmailJS Dashboard**: Look at the **Email History** to see if submissions are being logged
4. **CORS Issues**: Make sure your Netlify domain is allowed in EmailJS dashboard under **Account** → **Security**

### Build Fails

1. Run `npm run build` locally to check for errors
2. Make sure all dependencies are installed: `npm install`
3. Check that Angular version is compatible

### Need to Update EmailJS Keys

If you need to change your EmailJS credentials after deployment:

1. Update `src/app/services/email.service.ts`
2. Commit and push changes:
   ```bash
   git add .
   git commit -m "Update EmailJS configuration"
   git push
   ```
3. Netlify will automatically rebuild and deploy

## Maintenance

- **Monitor Email Usage**: Check your EmailJS dashboard to stay within free tier limits (50 emails/month)
- **Update Dependencies**: Regularly run `npm update` to keep packages secure
- **Backup**: Keep your EmailJS credentials safe

## Support

If you encounter issues:
- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Netlify Documentation: [https://docs.netlify.com/](https://docs.netlify.com/)
- Angular Documentation: [https://angular.io/docs](https://angular.io/docs/)

---

**Congratulations! Your portfolio is now live with a working contact form! 🎉**