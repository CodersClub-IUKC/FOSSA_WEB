# FOSSA — Islamic University in Uganda (Static Site)

A fast, modern static website for the Faculty of Science Students’ Association (FOSSA) at IUIU.

## Structure
- css/styles.css
- js/main.js, js/lightbox.js
- images/ (favicon.svg, photos)
- resources/ (PDFs and downloads)
- index.html, about.html, leadership.html, courses.html, events.html, resources.html, gallery.html, contact.html, 404.html
- sitemap.xml

## Theme
- Colors: Black (#0b0b0f), Yellow (#facc15), Green (#22c55e), White text
- Font: Poppins (Google Fonts)
- Mobile-first, subtle animations, accessible (skip link, aria-current, focus outlines)

## Local Preview
Option 1 (Python):
  python3 -m http.server 8080
Then open: http://localhost:8080/

Option 2: Open index.html directly in a browser (some features like smooth scroll still work).

## Configure Contact Form
Update contact.html:
- Replace the Formspree action URL (https://formspree.io/f/your-id) with your endpoint.
- Or use Netlify Forms by deploying on Netlify and adding netlify attributes to the form.

## Resources Downloads
Place PDFs in resources/ and keep links in resources.html up to date. Use descriptive filenames.

## Replace Placeholders
- Photos in leadership.html, gallery.html, events.html (use local images in images/).
- Social links (Instagram handle, WhatsApp group link, and email).

## Deployment
GitHub Pages:
1) Push this folder to a GitHub repository.
2) Settings → Pages → Deploy from branch → main → root.
3) After it’s live, update sitemap.xml with your site URL.

Netlify:
1) Drag-and-drop the folder to app.netlify.com or connect the repo.
2) Set the site name. Netlify auto-serves 404.html for missing routes.

## SEO / Accessibility
- Meta tags are included across pages (theme-color, robots, OG, twitter).
- sitemap.xml provided (update base URL).
- Skip link and focus styles for keyboard users.
- Lazy-loaded images.

# FOSSA_WEB
