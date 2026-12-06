# stemxdeeptech.com

Static website for STEMx DeepTech. Plain HTML, CSS and a little JavaScript, with no build step needed.

## Files

| File | What it is |
| --- | --- |
| index.html | Home page |
| courses.html | Course catalogue: 38 courses in 12 tracks |
| research-mentoring.html | Research mentoring |
| media.html | Podcast and video lessons |
| about.html | About, founders and mentors (**edit the placeholders**) |
| contact.html | Waitlist form |
| privacy.html | Privacy notice |
| 404.html | Page-not-found page |
| assets/ | style.css, main.js, favicon.svg |
| CNAME, robots.txt, sitemap.xml | Domain and SEO files |

## Before you publish: edit these

1. **about.html**: replace "Founder name" and "Co-founder name" with your real names, qualifications and LinkedIn or Google Scholar links.
2. **Waitlist form**: create a free form at https://formspree.io, copy its ID, and in `contact.html` replace `YOUR_FORM_ID` in the form's `action`. Until then, the form tells visitors to email you.
3. **Email**: the site uses hello@stemxdeeptech.com. Set it up with Zoho Mail or Google Workspace, or search-and-replace it with an address you have.
4. Course statuses: in each course row, "Ready to run" or "In development" can be changed by editing the text and the class `open` / `soon`.

## Publish: GitHub + Cloudflare Pages (recommended)

1. Create a GitHub repository, e.g. `stemxdeeptech-website`, and upload every file in this folder (keep the `assets` folder).
2. Sign in at https://dash.cloudflare.com, go to Workers & Pages → Create → Pages → Connect to Git, and pick the repository.
3. Build settings: framework **None**, build command **empty**, output directory **/** . Deploy.
4. In the Pages project, go to Custom domains → Set up a domain → `stemxdeeptech.com`. Cloudflare will show you what to change at Namecheap. The simplest route is to move DNS to Cloudflare: in Namecheap → Domain List → Manage → Nameservers → Custom DNS, enter the two Cloudflare nameservers.
5. Add `www.stemxdeeptech.com` as a second custom domain too.

Every time you edit a file on GitHub, Cloudflare republishes the site within a minute.

## Publish: GitHub Pages (alternative)

1. Upload the files to a repository, then Settings → Pages → Deploy from a branch → `main` / root.
2. Custom domain: `stemxdeeptech.com` (the CNAME file is already included).
3. In Namecheap → Advanced DNS add four A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME `www` → `<your-github-username>.github.io`.
4. When the check passes, tick Enforce HTTPS.

## After launch

- Add the site to Google Search Console and submit `https://stemxdeeptech.com/sitemap.xml`.
- Once incorporated, add "STEMx DeepTech Private Limited" and the CIN to the footer in each page (or ask Claude to regenerate it).
