# AICXO ERP landing page

Static site (HTML, CSS, vanilla JS). No build step and no runtime dependencies.

```
site/
  index.html              redirects to /aicxo-erp/
  robots.txt, sitemap.xml
  aicxo-erp/
    index.html            the landing page (canonical: https://www.rooman.com/aicxo-erp/)
    assets/css/styles.css Rooman Brand Kit tokens + all styles
    assets/js/main.js     tabs, accordion, nav, reveal, lightbox, form
    assets/img/           optimised WebP product screenshots + og-image.jpg
    assets/fonts/         Mona Sans (from Rooman_Brand_Kit/02_Fonts)
    assets/logos/         Rooman logos, used unchanged
```

## Run locally

```
cd site
npx serve -l 5173 .
# open http://localhost:5173/aicxo-erp/
```

Any static server works (`python -m http.server 5173` from `site/`).

## Connect the enquiry form (required before launch)

No booking or contact endpoint exists in the supplied project, so the form does **not** submit anywhere and says so
honestly. To connect it, set the endpoint on the form in `aicxo-erp/index.html`:

```html
<form id="enquiry-form" data-endpoint="https://YOUR-ENDPOINT" ...>
```

It sends `POST` JSON `{name, email, organisation, enquiryType, message, source}` and shows success only on an HTTP 2xx response.
The endpoint must allow CORS from the site's origin.

## Items to confirm before publishing

- The production domain / canonical URL (assumed `https://www.rooman.com/aicxo-erp/`) in the `<head>`, JSON-LD, `sitemap.xml`, `robots.txt`.
- A verified contact route (email, phone, booking link). None is published on the page.
- Product-owner sign-off on copy, and on the relationship between AICXO ERP, BOS AI and the wider AICXO AI C-suite.
- Screenshots contain sample records (customer names, amounts, item counts). They are labelled as sample entries; replace them with a sanitised capture if required.
- The product's AI banner reads "AICXO AI" / "Ask AICXO", while the content guide says "BOS AI / Ask BOS". The page uses the guide's wording and says so in the caption.
- `og-image.jpg` is a simple logo + screenshot composite (no text); replace with a designed share card if desired.
- To edit copy, edit `aicxo-erp/index.html` directly.
