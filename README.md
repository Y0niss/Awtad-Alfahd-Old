# Awtad AlFahd — redesigned site

Same brand colors (#003E69, #10243D, #faf9f6) and Poppins font; Arabic pages use Tajawal.

## Structure
- `*.html` / `*-ar.html` — 12 pages, same file names as the old site (links keep working)
- `assets/css/main.css` — one stylesheet (replaces bootstrap.css, style.css, responsive.css)
- `assets/js/main.js` — one small script, no jQuery/Bootstrap needed
- `send.php` — fixed contact form (validation, no header injection, honeypot, JSON reply)
- `sitemap.xml`, `robots.txt` — updated

## On upload, delete these old files from the server/repo
bootstrap.css, bootstrap.js, jquery-3.4.1.min.js, style.css, responsive.css, script.js, error_log
(also consider removing AR-WEBSITE-content.docx from the public repo)

## Note
In `send.php`, `no-reply@awtadalfahd-ec.com` should be a real mailbox on your hosting so mail isn't marked as spam.
