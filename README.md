# FelipeBuilds — red/orange portfolio redesign

Static HTML/CSS/JS. No build step, dependencies or external fonts.

## Preview
Open `index.html`, or run `python -m http.server 8000` in this directory and visit http://localhost:8000.

## Deploy safely
Make a new branch of the existing GitHub repository. Copy the contents of this folder (not the folder itself) into the branch. Review changes before merging. Preserve your custom domain settings and any existing files you still need. `CNAME` is included. Nothing has been deployed by ChatGPT.

## Structure
- `index.html`, `projects.html`, `localisation.html`: replacements for the three existing pages.
- `about.html`, `notes.html`, `contact.html`: separate pages from the approved design concepts.
- `project-*.html`: four standalone project overviews replacing modal details.
- `style.css`: shared responsive design; `script.js`: project filters and translation deep links.
- `assets/`: approved concept-art crops, abstract Planetarium artwork and a hand-traced approximation of your FC logo.

## Before publishing
- Swap all concept-art project thumbnails for real gameplay captures. The current captions explicitly mark them as concept art. The hero is decorative artwork from the approved mockup.
- Replace the approximate vector logo with your original vector or transparent PNG if available.
- Review paraphrased project and localisation copy; existing example code is marked illustrative, not verified source.
- Add specific project repository URLs and playable builds when available. The original source only had placeholders or a GitHub profile URL.
- The Notes page links to existing project overviews, not invented published articles.
- The previous light mode was replaced with the single approved dark palette; About/Contact/Skills homepage anchors remain available.
- The public repository source was inspected via the web; the live domain could not be retrieved and this is a standalone rebuild rather than a byte-for-byte patch.
