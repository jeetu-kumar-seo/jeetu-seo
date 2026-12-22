// [category, title, work, what to measure]
const projects = [
["SEO","Dental clinic local SEO","Clean up the Google Business Profile, fix name and address listings, build area pages.","Calls, direction requests, map rankings"],
["SEO","Law firm content plan","Map practice-area keywords, write service pages and FAQs, link them together.","Qualified enquiries, non-brand clicks"],
["SEO","Healthcare site audit","Fix indexing errors, canonical tags and broken links. Add author and reviewer details.","Indexed pages, crawl errors"],
["SEO","Online clothing store","Rewrite category pages, add product schema, handle filter URLs.","Organic revenue, category rankings"],
["SEO","SaaS blog refresh","Update old posts, merge overlapping ones, add internal links.","Clicks per post, trial sign-ups"],
["SEO","Real estate location pages","Create useful pages for each locality with prices, maps and FAQs.","Leads per locality"],
["SEO","Restaurant speed fix","Compress images, trim scripts, improve mobile layout.","Core Web Vitals, table bookings"],
["SEO","B2B manufacturer keywords","Research buyer terms and build product and use-case pages.","Quote requests"],
["SEO","Education site migration","Plan 301 redirects, update the sitemap, watch Search Console.","Traffic retained, 404 count"],
["SEO","Fitness brand AI search","Answer common questions clearly, add schema, cite expert sources.","AI answer mentions, brand searches"],
["Google Ads","Home services search ads","Group keywords by service, add negatives, track calls.","Cost per lead"],
["Google Ads","Online store Shopping ads","Clean the product feed and split campaigns by margin.","Return on ad spend"],
["Google Ads","Coaching institute leads","Run course-specific ads to matching landing pages.","Form fills, cost per admission enquiry"],
["Meta Ads","Salon booking campaign","Target nearby users with offer creatives and a booking form.","Cost per booking"],
["Meta Ads","D2C product launch","Test video and image ads, then retarget viewers.","Cost per purchase"],
["Meta Ads","Property lead ads","Use lead forms with screening questions and quick follow-up.","Qualified lead rate"],
["Social media","Café Instagram calendar","Plan weekly reels, menu posts and customer stories.","Reach, saves, visits"],
["Social media","B2B LinkedIn page","Post customer problems, team know-how and short guides.","Followers from target roles, enquiries"]
];
const list = document.getElementById("list");
const filters = document.getElementById("filters");
function show(cat) {
  list.innerHTML = projects
    .filter(p => cat === "All" || p[0] === cat)
    .map(p => `<article><small>${p[0]}, sample project</small><h3>${p[1]}</h3><p>${p[2]}</p><p><small>Measure: ${p[3]}</small></p></article>`)
    .join("");
  [...filters.children].forEach(b => b.setAttribute("aria-pressed", b.textContent === cat));
}
["All","SEO","Google Ads","Meta Ads","Social media"].forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.onclick = () => show(c);
  filters.append(b);
});
show("All");
