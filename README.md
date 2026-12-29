# Alireza Khoshnevis — Portfolio

A responsive, bilingual portfolio built with plain HTML, CSS, and JavaScript. It includes a profile photo, a custom rubber compound schematic, and a subtle pointer-following atom animation. It has no build step or external runtime dependencies, so it can be edited in a text editor and hosted with GitHub Pages.

## Preview locally

Open `index.html` in a browser. For local storage and language/theme preferences, it also works well with VS Code's Live Server extension.

## Edit the content

Most content is in `index.html`. Each bilingual text item has `data-en` and `data-fa` attributes. Update both values when changing a heading, description, or navigation label. Project cards have a `data-category` value of `research` or `industry` for the filters. Replace `alireza.jpg` to change the portrait; edit `rubber-schematic.svg` to change the hero illustration. The orange palette and layout styles are in `styles.css`, and the pointer-following atom animation is in `app.js`.

Before publishing:

1. Replace `hello@example.com` in the contact link with a professional email address you want public.
2. Review company names, role dates, project wording, and the Persian translation for accuracy.
3. Add project links, images, and case-study pages when ready. Keep image files beside `index.html` and reference them from there.
4. If you have a public professional profile, add its link in the header or contact area.

The site intentionally does not include the personal phone number or home address from the supplied resume.

## AI and search readability

The page uses semantic HTML, descriptive metadata, and Schema.org `Person` JSON-LD. `llms.txt` provides a short plain-text summary for AI readers; `robots.txt` allows crawlers. Update the JSON-LD in `index.html` if you change the public professional profile.

## Publish with GitHub Pages

1. Sign in at [GitHub](https://github.com/) and create a new repository. A repository named `your-username.github.io` gives you the shortest personal-site address; another name works too.
2. Keep the repository public if you want the free GitHub Pages site to be publicly viewable. Do not add private contact information unless you want it public.
3. Upload the files in this folder to the repository's main branch (GitHub's **Add file → Upload files** works without command-line Git).
4. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. GitHub will show the site address in the Pages section after deployment. Add that address to the `og:url` and canonical metadata when you know it.

To update the site later, edit the files locally and upload the changes, or use GitHub's file editor. A custom domain can be connected in the same Pages settings.
