# Jeetu Kumar — Portfolio Website

A static HTML/CSS/JavaScript website ready for GitHub + Netlify. No framework or package installation needed. Inter and Plus Jakarta Sans are self-hosted; their open font licenses are in assets/fonts.

## Deploy (first make a backup)
1. Extract the ZIP. Upload its contents (not the outer ZIP or an enclosing folder) to the ROOT of your repository.
2. Keep a backup of existing files. Replace overlapping HTML/CSS/JS and configuration files only after checking them. Keep unrelated existing assets unless you intend to delete them.
3. Commit changes to the branch linked to Netlify.
4. In Netlify's build settings, publish directory should be the repository root (.). Leave build command empty. Existing custom redirects, processing or build settings might need adjustment; check the resulting deployment.
5. In Netlify, enable Forms detection (if not already enabled) and redeploy. Submit a TEST inquiry to confirm it is captured in the dashboard. Configure notifications, if needed. The form has not been tested on your actual Netlify account.
6. Open the homepage, About, Contact and each portfolio page on desktop and mobile.

## What's included
- index.html
- about.html, contact.html, thank-you.html, 404.html
- portfolio/index.html + six category pages (10 SEO, 4 AEO/GEO, 3 Google Ads, 3 Meta Ads, 4 Social Media Posts, 3 Social Media Marketing = 27 sample projects)
- style.css, script.js
- robots.txt, sitemap.xml, netlify.toml
- assets/images, assets/projects, assets/certifications, assets/clients, assets/favicon.svg

## Replace your content

### Personal photos
Your supplied 3 images are already downloaded and saved locally:
- assets/images/jeetu-hero.jpg
- assets/images/jeetu-about.jpg
- assets/images/jeetu-additional.jpg

Replace these files with new photos of the same name, or update the src paths in the corresponding HTML pages. Use JPG or WebP images with descriptive alt text.

### Social and contact links (PLACEHOLDER)
Search all .html files for href="#" on anchors with the class placeholder-link. Replace # with actual LinkedIn, PeoplePerHour, Instagram, YouTube, email (mailto:...) and WhatsApp (https://wa.me/...) URLs, and remove the placeholder-link class. Update aria-labels that say "placeholder" and replace the contact page's placeholder descriptions.
The PeoplePerHour favicon is sourced from its public website; review platform brand guidelines before publication.
Your profile links are repeated in the HTML header/footer and sections. No external account links have been activated. Add your real profile URLs to Person schema as sameAs once confirmed.
Confirm actual experience, verified certifications, awards, client count, testimonial permissions and other biographical details before publication. The current site uses broad professional copy and avoids unsupported claims.

### Certifications and awards
In index.html and about.html, search /assets/certifications/.
Change the img src AND data-image on each button to your real JPG/PNG/WebP credential image. Change alt, captions and data-caption. The current artwork explicitly says placeholder and does not represent earned credentials.

### Clients
Replace the eight /assets/clients/client-*.svg references in index.html with real approved logos. Update alt text with actual names. Use only client logos you have permission to display. Remove the placeholder note after replacing them.

### Portfolio
Each /portfolio/*.html category has the requested number of example project cards. These are hypothetical examples, not client work. In each article data-project:
- Replace data-title, data-type, h2, summary and case-study text.
- Change image src to your actual screenshots or approved portfolio images.
- Include dates, baseline, measured outcome, strategy and permission-approved client information. Do not invent metrics.
- Update filters (data-filter) if you change project types.
- Update project counts (portfolio homepage and index.html) if the number changes.
- When actual case studies are added, remove template notices and "Sample project" badges/count labels.
The stock category photos are bundled in assets/projects as placeholders. They can be replaced individually. Source: Unsplash images:
SEO: https://images.unsplash.com/photo-1460925895917-afdab827c52f
AEO/GEO: https://images.unsplash.com/photo-1551288049-bebda4e38f71
Google Ads: https://images.unsplash.com/photo-1553877522-43269d4ea984
Meta Ads: https://images.unsplash.com/photo-1611162617474-5b21e879e113
Social posts: https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a
Social marketing: https://images.unsplash.com/photo-1542744173-8e7e53415bb0

### SEO configuration
Replace https://jeetu-seo.netlify.app throughout the site (including sitemap, robots and JSON-LD) if you change the domain.
Each page has unique titles, descriptions and canonical URLs. Homepage has Person/ProfilePage/WebSite schema. Update verified details only.
Portfolio pages intentionally have noindex,follow and are omitted from sitemap because the portfolio is currently sample-only. After replacing illustrative content with actual projects, change robots meta to index,follow on each portfolio page and add those canonical URLs to sitemap.xml. Keep thank-you and error pages noindexed.
The contact form requires Netlify Forms to be enabled and tested. No analytics, tracking scripts or personal profile/social link data has been installed. Add GA4/GTM only once you have your own IDs and appropriate privacy disclosures.
Changing the domain or URL structure requires aligned sitemap and canonical tags.
