# Buntosim Montessori School — Hosting

This is a static website. It needs no Node, PHP, database, build command, or server-side framework.

## cPanel shared hosting

1. Open **File Manager** and enter the domain's document root, usually `public_html/`.
2. Upload `buntosim-school-hosting.zip` and extract it there. The files should sit directly in the document root: `index.html`, `about.html`, `programs.html`, `contact.html`, `.htaccess`, `netlify.toml`, and `assets/`.
3. If the domain uses a subfolder, extract into that subfolder instead. Keep the `assets/` folder beside the HTML files.
4. Visit the domain and confirm all four pages and images load.

The included `.htaccess` enables `index.html` as the directory page, disables directory listings, and sets cache headers. If the host reports an internal server error, rename `.htaccess` temporarily and ask the host whether `mod_rewrite`/`mod_headers` are enabled; the static HTML pages themselves do not require Apache rules.

## Netlify

### Drag-and-drop

1. Open Netlify's manual deploy flow and upload the extracted `buntosim-school-hosting.zip` contents (or drag the project folder `buntosim-montessori-school/`).
2. No build command is needed. The included `netlify.toml` publishes the project root.

### Git deployment

1. Push this project folder to a Git repository.
2. In Netlify, import the repository and set the **Base directory** to `buntosim-montessori-school` if the folder is nested in a larger repository.
3. Leave **Build command** blank and set **Publish directory** to `.`. `netlify.toml` also specifies this publish directory.

## Contact behavior

The main phone cards and WhatsApp buttons open a WhatsApp conversation to the configured school number. The admission inquiry form currently displays an on-page confirmation only; it does not send or store form submissions. Connect a form service or backend before relying on it to receive inquiries.
