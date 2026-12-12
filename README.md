# RWBBP website

A responsive red, white, and blue building products website, built with HTML, CSS, and JavaScript. No package installation is required.

## Run

From `/workspace/rwbbp`, run `npm start`. The server listens on port 3000 (override with `PORT`). Run `npm run check` for JavaScript syntax validation.

## Content and contact

The business name is RWBBP. RWBBP distributes roofing, drywall, and insulation across the United States. Website copy reflects that distributor role. Specific availability, order terms, delivery coverage, and contact details need business confirmation before launch.

The inquiry form submits to Netlify Forms. Enable form detection and an email notification to terrance@rwbbp.com in the Netlify project before relying on email delivery. The local Node server does not accept submissions. See the configuration steps below.

## Sitemap

The footer links to `/sitemap.html`, which lists the site’s main sections for visitors. Submit `https://rwbbp.com/sitemap.xml` to search engines. The checked-in XML file works with both static hosting and the Node server, and `robots.txt` advertises its location. It lists the homepage and sitemap page; section anchors are not separate indexed pages. If the public domain changes, update the XML URLs, robots.txt, and canonical/social metadata together.

## Apple home screen icons

The browser favicon and Apple touch icon share the centered R and brand stripes. `assets/app-icon.svg` is the unmasked, full-bleed square artwork; `assets/app-icon-1024.png` is the high-resolution master and `assets/apple-touch-icon.png` is the opaque 180px web clip icon. iOS applies the home screen corner mask. The browser SVG/ICO retain their own rounded silhouette for browser tabs. The site sets the home screen name to RWBBP.

Reviewed against Apple's [App icons guidance](https://developer.apple.com/design/human-interface-guidelines/app-icons) and [Safari web clip documentation](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html). Native layered Liquid Glass icons require Icon Composer/Xcode; the website supplies a flattened PNG, not a native icon package. Actual iOS 26 appearance should be checked on a physical device after deployment.

## Suggested Instagram bio

Roofing, drywall & insulation distributed across the U.S. Building materials. Personal service. Talk supply & delivery at rwbbp.com.


## Contact form delivery — Netlify

1. Enable form detection in the Netlify project and deploy this commit. Netlify should detect the static HTML form named `contact`.
2. In the project’s Forms / form notifications settings, add an email notification for `contact` to `terrance@rwbbp.com`. Menu labels may differ by dashboard version. Recipient configuration is in Netlify, not the HTML or repository.
3. Submit a real test inquiry on the deployed site. Verify it appears under Forms and arrives in Terrance’s inbox; check spam filtering and any notification verification prompts. A form acceptance alone does not prove inbox delivery.
4. Check plan submission quotas, spam handling, and billing. Submissions can contain customer information; restrict dashboard access and manage retention.

No SMTP/API credentials are required for the native integration. Without JavaScript, the form posts normally and redirects to `/thank-you.html`. JavaScript shows inline success only after a successful response, retains entries on failure, and disables duplicate clicks while pending. A honeypot is included. The local Node server returns 405 for POST requests so local testing cannot falsely claim a submission succeeded.

## Concept A web branding

The customer selected the three-letter RWB mark from the first Concept A logo on December 8, 2026. The corporate name, domain, email, and phone remain RWBBP Inc., rwbbp.com, terrance@rwbbp.com, and (855) 428-2488. Primary web artwork is `assets/logo-concept-a-primary.svg`; the white reverse variant is `assets/logo-concept-a-reverse.svg`. Navy #0B2345, American Red #BF0A30, White #FFFFFF; Steel Gray #A7A9AC is supporting only. The web SVG is a recreation from the concept board, not the original traced SVG/EPS package; replace with supplied master artwork when available. Typography is outlined for consistent rendering. The email signature, OG image, vehicle renders and icons use the new direction. This work does not establish trademark clearance.

Logo correction: the active site logo PNG is an exact crop of the first RWB logo from the customer-provided Concept A board, not the recreated SVG. The same crop is used for the email signature and centered on the OG image. Its white background is retained; source resolution is 472 × 169 pixels.


## December 2026 UX, performance and security update

- Approved RWB PNG is unchanged. Header/about placements are limited to 205px/236px for the 472px source. No logo was traced or regenerated. White about section is preserved.
- Homepage uses responsive WebP derivatives (480/960/1440px) from existing PNGs. Masters remain unchanged. Product images are lazy; the train source loads only when rotation first needs it. Pause/play and reduced-motion handling are supported.
- Fonts are self-hosted in `assets/fonts/` with the original SIL OFL licenses. `fonts.css` uses font-display swap. Privacy notice reflects this.
- Product cards preselect the category. Company, product, quantity with unit, ZIP and required timing are optional; name/email/message remain required. Native validation and honeypot remain. Client-side validation is convenience, not a security boundary; Netlify handles spam and server processing.
- `npm run build` creates `public/` using an allowlist. `netlify.toml` publishes that directory. Do not override publish to repository root; internal server/tests/README/design files must not be public.
- `_headers` adds nosniff, frame protection, referrer and feature policies. CSP is REPORT-ONLY, not enforced protection. No report endpoint is configured; check browser console/devtools and production dependencies before enforcing or adding reporting. HSTS is already supplied by hosting.
- `npm test` checks local public-file restrictions, malformed URL handling, headers and POST rejection. Local Node does not deliver forms; real email delivery requires Netlify Forms detection and contact notifications to terrance@rwbbp.com.
- Browser QA covered 320–1440px, hero non-overlap, early mobile CTA, keyboard menu, local fonts, deferred train, product prefill, play/pause and form errors/mocked success. Mocked success does not establish real inbox delivery.

Live deployment verification: new hero/headers were observed after commit 9ac2943. One labeled internal Netlify contact-form POST returned HTTP 404; no submission or inbox delivery was confirmed. Account owner must enable form detection and redeploy, verify `contact` registration, configure notification to terrance@rwbbp.com, then test dashboard/inbox. Direct phone/email remain visible as fallbacks.

Vehicle carousel now always rotates while the page is visible, including on reduced-motion systems; the reduced-motion CSS disables visual transitions. Hidden pages suspend the timer. Deferred next images are switched to eager before decoding to avoid hidden-image lazy-loading stalls. Contact shadows are attached to individual slide canvases at the tire line.
