# TERRACARE X

A Bethlehem, New York conservation initiative founded by Melissa Cheon. Eleven English pages cover wildlife protection, One Health, community campaigns, welfare education, research, honors, an archive and field journal. Features include a Google My Maps embed, category filters, native sharing and copy link, responsive navigation and an original leaf and paw logo.

## V1.4 — Integrated Passion Project Storyline and Wildlife-Safe Bethlehem Community Initiative
The homepage traces Melissa’s journey from shelter care to community action and BioRhythm. In wildlife-protection.html, #map, #reflectors, #app and #community connect the prevention work. Campaigns covers advocacy and emergency education. See docs/WEBSITE_CONTENT_GUIDE.md for release checks.

## Local preview
Open PowerShell in this folder and run the following command. Stop with Ctrl+C.

    powershell -NoProfile -ExecutionPolicy Bypass -File .\preview.ps1

Open http://127.0.0.1:8000/ in a browser. Alternatively run python -m http.server 8000 --bind 127.0.0.1 with Python 3 installed. Direct file previews cannot reliably fetch JSON.

## Files and updates
Root HTML holds page copy. assets/css controls layout. assets/js/main.js renders the shared shell and collections. Edit assets/js/config.js for URLs and account settings. data contains UTF-8 JSON. Use Photo Manager for approved galleries. Add approved photos with descriptive alt text. See [content guide](docs/WEBSITE_CONTENT_GUIDE.md) for data fields and privacy checks.

## Deployment
In GitHub Desktop create or add a repository with index.html at its root, commit on main and publish. In GitHub Pages choose Deploy from a branch, main and / (root). See [publishing instructions](docs/GITHUB_PAGES_DEPLOYMENT.md).

## Limits
JavaScript is required for navigation, data, external link configuration and sharing. HTTPS or localhost enables modern clipboard and sharing features. Google controls map access and content. There is no data submission service, automatic petition synchronization or tracking. Reflectors are under study and the app is in development. No distribution or collision reduction has been verified. The preview utility is for local use only and is unnecessary for hosting.

## V1.3 · Storyline Integration and Wildlife Emergency Education Resources

Start with My Journey in about.html. Follow the Wildlife Neighbors Map and warning sign effort to campaigns.html#recovery. Research focuses on the BioRhythm human study. The previous animal research URL redirects to the reflection in research-biorhythm.html#animal-welfare. First-person copy awaits Melissa’s review.

Use the [content guide](docs/WEBSITE_CONTENT_GUIDE.md) for the separate safety, permission and file checks before releasing the school club materials. Keep drafts, unapproved art, manuscripts and student records outside Git. Only the reviewed descriptions and professional resource links are available initially.

## V1.2 · Add activity photographs

1. In Codex choose Open folder and select the existing TERRACARE X folder containing index.html and preview.ps1. Start PowerShell there and run `powershell -NoProfile -ExecutionPolicy Bypass -File .\preview.ps1`. Leave it running.
2. Open http://127.0.0.1:8000/tools/photo-manager.html in desktop Chrome or Edge. Alternatively open a local activity and click Choose Photos. For a different preview port replace 8000 with that port.
3. Pick the page and activity. Choose Photos accepts one or many JPEG, PNG or WebP files. You can also drop photos. Keep originals outside the project. The browser exports photos as JPEG up to 1800 px and recognized documents as PNG up to 4096 px on the long edge, without cropping or copying EXIF or GPS tags. Use Image Display Mode to preview Cover (fill), Contain (fit) or Original Aspect Ratio (natural height). Save or export to persist displayMode in data/photos.json. Existing files are never re-encoded by a mode change. Check QR codes in the enlarged view before publishing. Check the visible image for identifying details, signatures, addresses and location clues yourself.
4. Give each image meaningful alternative text. Fill in the title, activity date, caption and credit where available. Use Earlier or Later for order and Set cover for the first image. A cover appears first even when you move it later. Replace creates a fresh file and requires new alt text. Remove unlinks a photo only. Unlinked files are still public if committed. Review and remove unused photos separately before publishing.
5. Confirm permission and privacy. Choose Save to project folder. Select the same project root and grant browser write access. Confirm the manifest update. Refresh the page and verify the photos. Do not edit simultaneously in two tabs. If saving fails check GitHub Desktop for partial image writes before retrying.
6. Without folder access, click Export files and download every linked JPEG and photos.json. Keep the downloaded names. Ask Codex to copy each image into its displayed assets/images subfolder and replace data/photos.json last, after checking for concurrent changes. Export alone does not change the site.
7. Review on desktop and mobile. Click a photo and use the arrow keys and Escape. In GitHub Desktop check every changed file, including images and data/photos.json. Exclude private material. Enter a summary, Commit to main and Push origin when ready.
8. For a handoff, give Melissa a reviewed clean copy of the public files without the .git directory or any private originals. She can create a repository in her own account, publish it and enable Pages from main at the root. No mentor account or machine path is needed.

Only loopback previews enable controls. The preview server serves files read-only. Folder writes use the browser’s permission prompt. Public Pages has no upload endpoint. Hidden controls do not secure committed files.
