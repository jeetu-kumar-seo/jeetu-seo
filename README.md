# Jeetu Kumar Portfolio V2

A static website with 39 HTML pages, one shared CSS file, one shared JavaScript file, local images and Poppins fonts. Dark mode is the default. No build command or paid hosting is required.

## Upload to GitHub and deploy to Netlify

1. Back up the current repository using GitHub's Code > Download ZIP option.
2. Extract this archive. Upload its CONTENTS at the root of the existing repository, not the outer ZIP or its containing folder.
3. Use GitHub's Add file > Upload files. Upload the top-level HTML, CSS, JS, sitemap, robots, config and README files first. Commit to the branch connected to Netlify.
4. Upload the complete `portfolio` folder by dragging it into the root upload area. Commit.
5. Upload the complete `assets` folder by dragging it into the root upload area. Commit.
6. Verify folders are present in GitHub before checking the site. Wait for Netlify to finish the final deploy.
7. Keep any unrelated existing files or images unless you intend to remove them. The old JK favicon is no longer referenced. The three personal photos are included again.
8. Netlify publish directory should be the repository root (`.`), with no build command. Test the final deployment on mobile and desktop.

The uploaded folder structure should look like this:

```
index.html
about.html
contact.html
thank-you.html
404.html
style.css
script.js
robots.txt
sitemap.xml
netlify.toml
portfolio/
  index.html
  seo.html
  aeo-geo.html
  google-ads.html
  meta-ads.html
  social-media-posts.html
  social-media-marketing.html
  case-studies/
    seo/                         10 individual HTML pages
    aeo-geo/                      4 individual HTML pages
    google-ads/                   3 individual HTML pages
    meta-ads/                     3 individual HTML pages
    social-media-posts/           4 individual HTML pages
    social-media-marketing/       3 individual HTML pages
assets/
  images/
  certifications/
  clients/
  projects/
  reports/
  fonts/
  icons/
  cv/
```

If the browser's upload dialog rejects nested folders or too many files, upload in smaller batches, preserving the folder structure. Do not upload the actual ZIP to GitHub. Case study pages depend on the reports, and the CV button depends on the PDF.

## Replace the demo content

### Personal photographs

Your actual JPEG photos are bundled in:
- assets/images/jeetu-hero.jpg
- assets/images/jeetu-about.jpg
- assets/images/jeetu-additional.jpg

### Career and skills

Home and About contain 5.5 years of experience and your career history from the supplied screenshot: Astound Edge Creative, Codeflies (both roles) and 42Works. Review the added work descriptions and the suggested tool names in the skills section to ensure they accurately reflect your experience. Update both pages if you change them.

### CV

The Download CV buttons download assets/cv/jeetu-kumar-cv.pdf. This is a draft based on your supplied company history and skills, not an existing official CV. Replace that PDF at the same path with your final resume. The button will continue working.

### Social and contact links

Search all HTML pages for `placeholder-link`. Change `href="#"` to the real URL (LinkedIn, PeoplePerHour, email, WhatsApp, Instagram and YouTube). Remove the placeholder-link class and update placeholder labels, aria-labels and copy. Add other verified social links when required.

### Portfolio pages and individual project pages

The six category pages now show direct project grids. Every card links to a separate static HTML case study page under portfolio/case-studies/. There are 27 projects.

All project names, metrics, rankings, client examples and report graphics are illustrative. No client relationship or performance result is implied. Replace content with actual client-approved project information.

For each case study:
1. Edit the project name, industry, keyword count or deliverable type, and location in the Project information section.
2. Update the strategy, work scope, ranking table or performance table.
3. Replace the two report images referenced by the page. Every project has unique report image filenames, such as assets/reports/seo-01-traffic.png and assets/reports/seo-01-sales.png. You can overwrite those actual files, retaining the exact names, or upload new images and change **both** img src and data-image, plus alt text and data-caption.
4. Update each report caption and describe the actual reporting period, data source, performance changes, tracking methods and limitations.
5. Change the case study card title, summary, image path and alt text in the associated category page as needed.
6. Once verified, remove sample notices/badges and update meta titles, descriptions, OG image, canonical and breadcrumbs if changing URLs.

The 54 dummy report graphics are created with synthetic example data and are clearly marked DEMO REPORT. They are not genuine analytics dashboard screenshots. Replace each with your own screenshot.

SEO pages include keyword rankings, traffic and conversion reports. AEO/GEO pages use query checks, visibility and referral reporting. Campaign and social media pages use discipline-appropriate metrics, with traffic/action screenshots. The social media post cases also include a stock creative placeholder.

### Client/certification images

Edit the src, alt and captions for assets/clients/client-*.svg and assets/certifications/certificate-*.svg in index.html and, for certifications, about.html. Change button data-image and data-caption as well for enlarged credential images. Use only genuine approved logos and earned credentials.

### Technical SEO and Netlify Forms

The live domain in canonical and social metadata is https://jeetu-seo.netlify.app. The homepage Person/ProfilePage/WebSite schema is included. Individual sample case study pages include BreadcrumbList schema. Portfolio pages intentionally use noindex,follow and are left out of the sitemap until the sample data is replaced. After you add verified case studies, set the relevant pages to index,follow and add their canonical URLs to sitemap.xml.

The form uses Netlify Forms. Enable Forms detection and redeploy if necessary, then submit a test inquiry from the live website and configure email notifications. No live Netlify submission was performed during package creation.

Poppins is self-hosted with its SIL Open Font License inside assets/fonts. The category photos remain the temporary stock photos from the first version. The PeoplePerHour favicon is from its public website. The report images are original dummy visualizations.
