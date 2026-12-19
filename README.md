# AI Innovation Hub — PT. VINIX SEVEN AURUM (VINIX7)

Production web application built from the 10-page **AI Innovation Hub** Figma design using React 19, TypeScript, Vite, and Tailwind CSS.

## Pages (10 Complete Routes)

1. `/` — Home / AI Innovation Hub
2. `/about` — About AI Innovation
3. `/vision-mission` — Vision & Mission
4. `/solutions` — AI Solutions
5. `/solutions/ai-development` — Artificial Intelligence Development
6. `/solutions/ml-analytics` — Machine Learning & Data Analytics
7. `/solutions/ai-automation` — AI Automation
8. `/projects` — AI Projects & Case Studies (interactive category filters & architecture modals)
9. `/insights` — AI Insights & Articles (interactive topic filters & article reader modals)
10. `/contact` — Contact Us (validated consultation inquiry form)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Repository & Deployment

- **Target GitHub Repository**: `https://github.com/USERNAME/vinix7-website` (branch: `main`)
- **Hosting Platform**: Google Cloud Run (via Google AI Studio Publish panel)
- **Target Custom Domain**: `www.vinix.com`

### Custom Domain DNS Setup (Cloud Run)

After publishing to Cloud Run:
1. Open **Google Cloud Console → Cloud Run → Manage Custom Domains** (or Domain Mappings).
2. Add and verify ownership of `vinix.com` and `www.vinix.com` via **Google Search Console** (TXT DNS record at your registrar).
3. Add the **CNAME** record for `www` pointing to `ghs.googlehosted.com.` (and A/AAAA records for the apex domain if redirecting `vinix.com`).
4. Wait for DNS propagation and automatic **HTTPS/SSL** certificate provisioning (usually 15 minutes to 24 hours).

## Contact

- **Organization**: PT. VINIX SEVEN AURUM (VINIX7)
- **Address**: Kolektif Coworking, Jl. Watugede No. 58, Sariharjo, Sleman, DI Yogyakarta
- **Email**: vinix7.idn@gmail.com
- **Phone**: +62 877-5977-9655
