# EchoBrains Website

Marketing website for EchoBrains Technologies, built as a React single-page
application with Vite and Tailwind CSS.

The site is entirely client-side: all course content, testimonials, and team
details live in `src/lib/data.ts`, and there is no database or application
server. The only server-side code is `public/contact.php`, a single script that
emails contact-form submissions.

## Requirements

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 20.19+ or 22.12+ | Required by Vite 8. Currently developed on 22.22. |
| npm | 10+ | Ships with Node. |
| PHP | 7.4+ | Only on the web host, for the contact form. Not needed locally. |

## Project layout

```
public/            Copied verbatim into the build output
  .htaccess        Apache config: SPA routing, compression, cache headers
  contact.php      Contact-form email handler
  *.png, *.jpeg    Course thumbnails, logos, photos
src/
  main.tsx         Entry point; mounts BrowserRouter
  App.tsx          Route table and shared navbar
  pages/           One component per route
  components/      Navbar, footer, and shared UI
  components/ui/   shadcn/ui primitives
  lib/data.ts      All site content
  customhook/      Zustand stores
dist/              Build output. Generated, gitignored, never edit by hand.
```

## Local development

```powershell
npm install
npm run dev
```

This starts Vite's dev server with hot reloading, usually at
`http://localhost:5173`.

The contact form will not work in development. Vite serves static files and has
no PHP interpreter, so requests to `/contact.php` return the app's HTML instead
of running the script. Test the form on the live server after deploying, or run
`php -S localhost:8000` against `dist/` if you have PHP installed locally.

## Editing content

Most changes don't require touching a component. `src/lib/data.ts` exports the
site's content as plain objects:

- `contactInfo` — phone, email, and office address, used by the navbar, footer,
  and contact page
- `programs` — course catalogue driving the `/programs/:slug` pages
- `teamMembers`, `testimonials`, `stats`, `faqs`, `partners`, `placedStudentsUrl`
- One export per course detail page, such as `java_full_stack_cloud_development`

Routes are declared in `src/App.tsx`. Note that `src/pages/careers.tsx` exists
but is not currently wired to a route.

## Building

```powershell
npm run build
```

Two steps run in sequence: `tsc -b` type-checks the project, then `vite build`
bundles it into a fresh `dist/`.

The type-check runs first and the project treats unused variables as errors, so
the build fails on something as small as an unused import. When it fails nothing
is written to `dist/`, which means a broken build can never be deployed by
accident. Fix the reported file and line, then run it again.

A successful build prints output file sizes and finishes in a few seconds.
`dist/` will contain `index.html`, an `assets/` folder of content-hashed JS and
CSS, your images, plus `.htaccess` and `contact.php`.

To review the production bundle locally before deploying:

```powershell
npm run preview
```

Other scripts: `npm run lint` runs ESLint across the project.

## Deploying

The site is hosted on Apache shared hosting (cPanel) at the domain root. PHP is
never used to render pages — the host just serves static files, plus the one
contact-form script.

### 1. Build and package

```powershell
npm run build
tar -a -c -f site.zip -C dist .
```

Use `tar`, not Explorer's "Send to → Compressed folder" and not
`Compress-Archive`. Both of those skip dotfiles, so `.htaccess` goes missing and
every page except the homepage returns 404. This is the most common way this
deployment breaks.

The `-C dist .` arguments archive the *contents* of `dist` at the top level of
the zip, so extracting into `public_html` puts `index.html` where it belongs
rather than nested inside a `dist` folder.

### 2. Upload

In cPanel, open File Manager and go to `public_html`. Enable hidden files first
via Settings → "Show Hidden Files (dotfiles)", so you can confirm `.htaccess`
arrives.

Clear out files from any previous deploy, but leave `.well-known` alone — SSL
certificate renewal depends on it. Upload `site.zip`, right-click it, choose
Extract, then delete the zip so it isn't publicly downloadable.

### 3. Create the sender mailbox

The contact form sends from `noreply@echobrains.in`, set as `SENDER` in
`public/contact.php`. Create that address under Email Accounts in cPanel.
Mail claiming to come from a mailbox that doesn't exist gets rejected by the
host or filed as spam by the recipient. Enquiries are delivered to `RECIPIENT`
in the same file.

### 4. Verify

- Load the homepage.
- Navigate to Contact through the menu, then press F5. This refresh is the real
  test — it's the request that fails when `.htaccess` is missing.
- Type `yourdomain.com/about-us` directly into the address bar.
- Submit the contact form and confirm the email arrives.

Redeploying later is the same process; there is no service to restart. Visitors
see changes immediately because `.htaccess` tells browsers not to cache
`index.html`, and asset filenames change on every build.

### Why `.htaccess` is required

Routing is handled client-side by `BrowserRouter`, so paths like `/about-us`
and `/programs/data-science` exist only in JavaScript. Without a rewrite rule
Apache looks for a real directory with that name, doesn't find one, and returns
404 as soon as a visitor refreshes or opens a deep link.

The rule serves real files as-is and routes everything else to `index.html`,
letting React resolve the path. If deep links still 404 after uploading, verify
`.htaccess` is present with hidden files shown, then ask your host to enable
`mod_rewrite`.

### Deploying to a subfolder

To serve the site from a subdirectory rather than the domain root, set
`base: '/subfolder/'` in `vite.config.ts` and `RewriteBase /subfolder/` in
`public/.htaccess`. Without both, asset URLs point at the wrong place and the
page renders blank.

## Known limitations

- The build emits a single JavaScript bundle of roughly 750 KB (215 KB
  gzipped) because every route is imported eagerly. Route-level code splitting
  with `React.lazy` would cut first-load time noticeably.
- `/dashboard` is guarded only by a Zustand flag in the browser
  (`src/components/privateRoutes.tsx`), which anyone can flip using devtools.
  This is not a security boundary. If the dashboard ever holds private data it
  needs real server-side authentication.
