# Artist Portfolio Website Template

A dark, cinematic artist portfolio template built with Astro, React components, Tailwind CSS, and Framer Motion. It is designed for painters, sculptors, illustrators, galleries, or annual exhibitions that need high-impact image-led pages, CSV-driven galleries, enquiry-only sales, and simple static deployment.

This template was extracted from the Tom Mulliner portfolio build and cleaned up so it can be duplicated for another artist or organisation.

## What Is Included

- Astro static website
- React gallery components
- Tailwind styling
- Framer Motion scroll and reveal animations
- CSV-driven artwork data
- Category galleries
- Enquiry-only shop page
- Contact page
- Reusable site configuration
- IONOS/WinSCP deployment scripts
- Example artwork CSV and sample web-ready images

## Pages

- Home
- Portraits
- Still Life
- Miniatures
- Commissions
- About
- Shop
- Contact

You can rename, remove, or duplicate these pages for another artist or exhibition.

## Folder Structure

```text
src/
  components/        Reusable UI components
  config/            Site-wide branding and contact settings
  layouts/           Shared page shell
  lib/               Artwork CSV parsing and category metadata
  pages/             Website routes/pages
  styles/            Global CSS and Tailwind layers

public/
  data/artworks.csv  Artwork database
  images/brand/      Logo or monogram
  images/artwork/
    portraits/
    still-lifes/
    miniatures/

scripts/
  prepare-assets.mjs Optional helper for preparing assets

deploy.ps1          Build and upload to IONOS with WinSCP
deploy.bat          Double-click deploy launcher
deploy.config.example.ps1
```

## Install And Run Locally

Install dependencies:

```powershell
cd G:\CODEX-APPS\artist-portfolio-template
npm install
```

Run locally:

```powershell
npm run dev
```

Build the static website:

```powershell
npm run build
```

Preview the built website:

```powershell
npm run preview
```

The generated website is written to:

```text
dist/
```

Do not edit files inside `dist`. Edit files inside `src` or `public`, then run `npm run build` again.

## Personalise The Website

Start with:

```text
src/config/siteConfig.ts
```

Change:

- Artist name
- Suffix or credentials
- Role/subtitle
- Description
- Email address
- Location
- Social links
- Logo path
- Hero image paths
- Navigation labels

Example:

```ts
export const siteConfig = {
  name: 'Jane Artist',
  suffix: 'RMS',
  role: 'Fine Artist',
  email: 'hello@example.com',
};
```

## Edit Page Text

Page files live in:

```text
src/pages/
```

Common pages:

```text
src/pages/index.astro
src/pages/about.astro
src/pages/commissions.astro
src/pages/contact.astro
src/pages/shop.astro
```

For example, to edit the commissions page, edit:

```text
src/pages/commissions.astro
```

Then rebuild:

```powershell
npm run build
```

## Gallery Categories

The current gallery categories are:

- `portraits`
- `still-life`
- `miniatures`

Category page metadata is controlled in:

```text
src/lib/categoryMeta.ts
```

Use this file to change:

- Gallery titles
- Intro text
- Hero background images
- Filter buttons

If you add a new gallery category, create a new page in `src/pages/` and add matching CSV/category metadata.

## Artwork CSV

Artwork data lives in:

```text
public/data/artworks.csv
```

Required columns:

```csv
title,image,category,medium,size,year,status,price,featured,visible
```

Example row:

```csv
Nicole,/images/artwork/portraits/nicole.webp,portraits,Charcoal on paper,30x40cm,2019,sold,,TRUE,TRUE
```

Rules:

- `visible=TRUE` means the artwork appears on the website.
- `featured=TRUE` means it appears on the homepage featured works section.
- `status=available` means it appears in the shop.
- `status=sold` means it appears in galleries but not in the shop.
- Image paths must match the files in `public/images/artwork/...`.

The order of images on the website comes from the CSV order, not from the folder order.

## Image Folders

Put web-ready artwork images here:

```text
public/images/artwork/portraits/
public/images/artwork/still-lifes/
public/images/artwork/miniatures/
```

Use `.webp` images where possible. Keep filenames lowercase and web-safe:

```text
my-artwork-title.webp
```

Avoid spaces, apostrophes, and unusual punctuation in image filenames.

## Image2CSV Workflow

Image2CSV is the companion app for managing artwork images and CSV rows.

Repo:

[https://github.com/sourmilkman/image2csv](https://github.com/sourmilkman/image2csv)

Suggested workflow:

1. Prepare new artwork images.
2. Open Image2CSV.
3. Add or edit artwork details.
4. Save/update `public/data/artworks.csv`.
5. Make sure images are saved into the correct category folder:
   - `public/images/artwork/portraits/`
   - `public/images/artwork/still-lifes/`
   - `public/images/artwork/miniatures/`
6. Run `npm run build`.
7. Deploy the updated `dist` folder.

## Build Workflow

Every time you edit source files, CSV data, or images:

```powershell
cd G:\CODEX-APPS\artist-portfolio-template
npm run build
```

Then upload/deploy the contents of:

```text
dist/
```

For normal edits, upload only changed files if your FTP/SFTP tool supports sync. The included deploy script does this automatically.

## IONOS And WinSCP Deployment

This template includes:

```text
deploy.ps1
deploy.bat
deploy.config.example.ps1
```

### 1. Install WinSCP

Install WinSCP using the default install path:

[https://winscp.net/eng/download.php](https://winscp.net/eng/download.php)

### 2. Find IONOS SFTP Details

In IONOS, look for SFTP/Webspace access details:

- Server / Host
- Port: usually `22`
- Protocol: `SFTP + SSH`
- Username
- Password

### 3. Create Local Deploy Config

Copy:

```text
deploy.config.example.ps1
```

Rename the copy to:

```text
deploy.config.ps1
```

Fill in:

```powershell
$SITE_URL = 'https://example.com'
$IONOS_HOST = 'your-ionos-host'
$IONOS_USER = 'your-ionos-user'
$IONOS_PASS = 'your-ionos-password'
$IONOS_REMOTE_PATH = '/'
$IONOS_HOSTKEY = ''
```

`deploy.config.ps1` is ignored by Git so your password stays local.

### 4. Remote Path

For many IONOS sites the remote path is:

```text
/
```

If your site is inside a subfolder, connect in WinSCP and look at the path bar. Use that path as `$IONOS_REMOTE_PATH`.

### 5. Deploy

Double-click:

```text
deploy.bat
```

Or run:

```powershell
cd G:\CODEX-APPS\artist-portfolio-template
.\deploy.ps1
```

The deploy script:

1. Runs `npm run build`
2. Creates/updates `dist`
3. Syncs `dist` to IONOS using WinSCP
4. Removes old loose artwork `.webp` files from `/images/artwork/`

## Manual Upload Alternative

If you prefer manual upload:

1. Run `npm run build`.
2. Open WinSCP.
3. Connect to IONOS with SFTP.
4. Open your website remote path.
5. Upload the contents of `dist`, not the `dist` folder itself.

## Future: Jotform2CSV For Online Exhibitions

For annual exhibitions, such as an RMS-style online exhibition with hundreds of entries, the same CSV-driven website structure can be extended with a future `Jotform2CSV` app.

Possible workflow:

1. Artists submit entries through Jotform.
2. Jotform submissions are pulled through the Jotform API or export.
3. Submission fields are mapped to the website CSV columns.
4. Uploaded images are downloaded and converted to WebP.
5. Images are sorted into category folders such as paintings, sculpture, miniatures, or accepted/rejected.
6. A clean `artworks.csv` is generated automatically.
7. The exhibition website rebuilds from the CSV.

This avoids manually processing hundreds of images and entries one by one. For 400+ works, the important pieces would be:

- A Jotform API connection
- Field mapping screen
- Batch image download
- Automatic image renaming
- WebP conversion
- CSV validation
- Duplicate detection
- Accepted/rejected/hidden flags
- Optional deploy button

## Common Gotchas

- Do not edit files in `dist`; they are overwritten by each build.
- Image paths in CSV are case-sensitive on many servers.
- Keep image filenames web-safe.
- If an image is broken online, check the CSV path and the uploaded folder.
- If the shop shows too many works, check the `status` column.
- If a work does not appear anywhere, check `visible=TRUE`.
- If the homepage is missing a work, check `featured=TRUE`.

## Recommended Duplication Workflow

To make a new site from this template:

1. Copy this whole folder.
2. Rename the copied folder.
3. Run `npm install`.
4. Update `src/config/siteConfig.ts`.
5. Replace logo and artwork images.
6. Update `public/data/artworks.csv`.
7. Edit page text in `src/pages`.
8. Run `npm run dev`.
9. Run `npm run build`.
10. Set up `deploy.config.ps1`.
11. Deploy with `deploy.bat`.

