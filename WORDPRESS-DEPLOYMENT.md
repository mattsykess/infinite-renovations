# Infinite Renovations WordPress launch checklist

**Decision on December 24, 2026 — hold production launch.** The frontend builds successfully. WordPress integration and live email delivery remain untested. No theme or plugin ZIP exists yet.

## 1. Local readiness

- [x] Run `npm run build` with the installed dependencies. TypeScript, Vite and prerendering passed.
- [x] Confirm 13 prerendered pages including the privacy draft and a separate `dist/404.html`.
- [x] Check root-relative href and src destinations in the generated HTML against local output. No missing files were found. This check excludes fragments, external URLs, CSS references and dynamic requests.
- [ ] Confirm the “100+ reviews” claim or remove it from `src/About.tsx`.
- [ ] Confirm the 13 communities in `src/data/areas.ts`. Remove the draft label in `src/Areas.tsx` once approved. Both draft labels still appear in the built site.
- [ ] Review portfolio photos, service descriptions, hours, phone, email and social links.
- [ ] Review the draft privacy policy with the business before publication. Confirm actual retention periods, providers, privacy request handling and any WordPress cookies, analytics or marketing tools. Check the form and footer links.
- [ ] Review and commit the intended changes, including the latest step animation, before tagging a release. Record the commit and retain the previous release.

## 2. Choose the hosting and editing model

This plan assumes a WordPress host that allows custom themes and plugins, with the website at the domain root. Verify those capabilities and staging access first. Record the production URL, preferred www variant, current host, mail provider and backup owner. For a subdirectory install, configure the React router basename and internal URLs before testing.

**Recommended for preserving the current design** — build a classic WordPress theme around the prerendered React pages and a separate plugin for estimates. WordPress handles page routing. The React components still control page content, so edits require a rebuild. If staff need to edit project photos, reviews or service copy in the dashboard, define those fields first and connect them to WordPress templates or blocks before launch.

**Alternative** — if the host supports a separate Node service, retain `api/estimate.ts` behind a same-origin proxy for `/api/estimate` and test the limits below. Choose one form backend. A static upload of `dist/` alone provides neither WordPress integration nor the email handler.

## 3. Prepare the installable packages

- [ ] Build from a clean checkout using `npm ci` and `npm run build`. Keep Node on the build machine for the theme and PHP plugin approach.
- [ ] Create `infinite-renovations.zip` with a single theme folder containing a theme header in `style.css`, `index.php`, `functions.php`, header and footer templates, `front-page.php`, `page.php`, `404.php` and built assets. Include WordPress head, body-open and footer hooks. See [theme files](https://developer.wordpress.org/themes/classic-themes/basics/required-theme-files/) and [asset loading](https://developer.wordpress.org/themes/core-concepts/including-assets/).
- [ ] Generate route-specific HTML fragments from the prerendered root during packaging. Render the matching fragment inside one React root. Retain the existing React header and footer only once. Keep standard WordPress rendering for unrelated pages.
- [ ] Use the Vite manifest or generated asset list to enqueue the correct module, styles and fonts. Resolve images, maps and favicon through the theme asset URL in both rendered markup and client code. Check CSS background URLs too. Keep page URLs separate from asset URLs. Avoid hardcoded staging domains.
- [ ] Give one system ownership of titles, descriptions, canonicals and favicon. Preserve working link previews and verify the 404 template sends HTTP 404 and noindex.
- [ ] Create `infinite-estimates.zip` as a separate plugin. Implement a public POST route such as `infinite/v1/estimate` using the [WordPress REST API](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/). Pass its WordPress-generated REST URL to both the fetch request and form action in `src/Estimate.tsx`. Preserve multipart data and the JSON response with a boolean `sent`.
- [ ] Carry over server validation, rate limiting, size and file signature checks from `api/estimate.ts`. Accept only JPEG, PNG or WebP up to 3,000,000 bytes. Allow multipart overhead in server limits. Avoid public uploads and remove temporary files after processing.
- [ ] Configure `RESEND_API_KEY` and `ESTIMATE_FROM` server-side using a [verified Resend domain](https://resend.com/docs/send-with-nodejs). Neither variable was set in the local shell. Keep credentials out of the repository, browser and ZIPs. Recipient is `sales@infiniterenovations.com`. Exclude source secrets, development previews, dependencies and Git history from both packages.

## 4. Install on staging

1. [Back up the database and files](https://developer.wordpress.org/advanced-administration/security/backup/), including uploads and configuration. Confirm a restore path. Clone to private staging and disable indexing there. Route staging mail to a test inbox until the approved delivery check.
2. In WordPress, open **Plugins → Add New Plugin → Upload Plugin**. Upload and activate the estimate plugin. Then use **Appearance → Themes → Add New Theme → Upload Theme** to upload and activate the [custom theme](https://wordpress.org/documentation/article/work-with-themes/).
3. Reuse matching published pages before creating new ones. Set **Settings → Reading** to a static Home page. Verify pretty permalinks under **Settings → Permalinks**. Preserve existing production links and map changed URLs to their closest replacement with 301 redirects.
4. Check the page hierarchy below. Each URL must open directly and survive refresh. Set Services as the parent for its six child pages.

| Page | URL |
| --- | --- |
| Home | `/` |
| About | `/about/` |
| Contact | `/contact/` |
| Privacy Policy | `/privacy-policy/` |
| Services | `/services/` |
| Kitchen Remodeling | `/services/kitchen-remodeling/` |
| Bathroom Remodeling | `/services/bathroom-remodeling/` |
| Basement Finishing | `/services/basement-finishing/` |
| Flooring | `/services/flooring/` |
| Painting | `/services/painting/` |
| Home Repairs | `/services/home-repairs/` |
| Completed Work | `/completed-work/` |
| Service Areas | `/service-areas/` |

### Move the privacy draft into WordPress

1. Create or reuse the Privacy Policy page with slug `privacy-policy`. Copy the contents of `src/data/privacy-policy.html` into the WordPress block editor’s Code editor once. Return to the visual editor and confirm headings and paragraphs are editable. Save as a draft.
2. Have the theme render this page from WordPress using `the_content()`. Exclude it from static React page replacement. Preserve editor changes during future GitHub deployments.
3. After review, add the effective date, publish, remove the draft label and draft-only noindex directive, and select the page under [Settings → Privacy](https://wordpress.org/documentation/article/settings-privacy-screen/). Test logged out. Make subsequent edits under Pages in WordPress.

## 5. Staging acceptance

- [ ] All 13 pages return 200 after policy approval. An unknown nested URL returns the branded 404 with status 404. Verify both contact URL variants, admin login and REST endpoints.
- [ ] Test desktop and mobile, logged in and signed out. Check styles on refresh, navigation, images, office map, gallery, comparison slider, keyboard use, reduced motion and step progress. Check the console for hydration errors and the network panel for missing assets.
- [ ] Test both forms, city and service preselection, required fields, invalid files, a valid photo and a failed delivery. Confirm errors preserve input. Verify an authorized real request arrives at the sales inbox with the correct details and attachment. An API success alone does not prove delivery.
- [ ] Verify HTTPS, redirects, canonical URLs, sitemap, robots settings, contact links and existing analytics. Confirm caching and optimization plugins leave form POST requests and script order intact.

## 6. Launch and rollback

- [ ] After staging approval, take a fresh backup. Deploy the tested ZIPs and page configuration during a quiet period. Preserve new production data. Change DNS only if moving hosts and preserve email records.
- [ ] Confirm production credentials and recipient, enable public indexing, purge caches and repeat route and form checks. Monitor errors and delivery logs for the first day.
- [ ] If routes, assets or lead delivery fail, restore the previous theme, plugin versions and routing settings. Revert any changed DNS, clear caches and retest. Restore the database only if needed, preserving new submissions and edits first.
