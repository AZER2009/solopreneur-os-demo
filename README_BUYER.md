# AI Agency & Solopreneur OS - Official Buyer Guide

Welcome to **AI Agency & Solopreneur OS**, your all-in-one command center designed specifically for AI agencies, freelancers, and solopreneurs to scale operations, generate high-ticket proposals, manage client pipelines, and deploy elite AI agent prompts.

---

## 🚀 Quick Start (Under 2 Minutes)

### Method 1: Local 1-Click Run (Zero Database Required)
You can run this application entirely offline instantly using built-in browser `localStorage` (no backend setup needed for local usage):
1. Unzip the product package.
2. Double-click **`START_HERE.bat`** (Windows) or run `./start.sh` (Mac/Linux).
3. The app will automatically install dependencies and open at `http://localhost:4321`.

### Method 2: Free 1-Click Deploy on Cloudflare Pages
Deploy your own hosted version accessible from any device (phone, tablet, laptop) in seconds:
1. Push this repository to your GitHub.
2. Log in to [Cloudflare Pages](https://dash.cloudflare.com/).
3. Click **Create Application** -> **Pages** -> **Connect to Git**.
4. Select your repository with these build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Click **Save and Deploy**. Your OS is now live globally!

### Method 3: Optional Supabase Cloud Sync
To synchronize clients and quotes across devices using Supabase:
1. Create a free project on [Supabase](https://supabase.com).
2. Run the provided SQL script from `supabase_schema.sql` in your Supabase SQL Editor.
3. Rename `.env.example` to `.env` and fill in your credentials:
   ```env
   PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

---

## 📦 What's Inside
- **1-Click Quote Generator:** Instant professional proposal generation with service bundling and PDF export.
- **Client Pipeline CRM:** Track leads, proposals, and closed deals with total pipeline valuation.
- **12 Elite Agency Prompts:** Curated global AI prompts for pricing, sales closing, and workflow automation.

Enjoy scaling your AI agency! For support, contact support@timodrop.com.
