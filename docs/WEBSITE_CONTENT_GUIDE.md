# Website content guide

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

## Records
- data/photos.json is the sole managed gallery manifest. Each record uses id, page, activity, path, title, date, caption, alt, credit, order and cover. Paths are root-relative to the project without a leading slash. Retain stable record IDs when reordering journal.json and species.json. Add a unique lowercase id for each new entry. Keep examples labeled until verified. For a real sighting create a separate record with example false. Never publish exact nests or sensitive locations.
- assets/js/photos.js lists fixed album names. Add a matching data-gallery element on the relevant page when extending them. Research card illustrations remain until a cover is supplied.
- data/awards.json stores license.status as Planned, Preparing, Exam Scheduled, Exam Passed, Interview Completed, Application Submitted or License Issued. Only after issuance set verified true, record the receipt date in date and the card validity period in validity and mark License Issued. This single record feeds both pages. Redact numbers, signatures, location and contact details before adding any credential image.
- Add verified entries only, with group (awards, licenses or recognitions), title, issuer, date, type, description, verified true and optional https url. Distinguish awards, licenses, certificates and course completions. Attach images to the corresponding category with title and date. Keep unrelated distinctions separate.
- Edit activity copy in the relevant HTML, observations.json for existing sign records, campaigns.json for updates, impact.json for verified counts and assets/js/config.js for project URLs. Keep drafts marked until approved. Record distribution separately from creation.
- Keep research documents and prototypes outside Git until team approval. The original manuscript retains the technical analysis. For approved materials set the corresponding data/research.json release flag only after placing the approved file at its exact path. A false flag cannot protect a committed file.
  - prototype → assets/images/research/biorhythm-prototype.jpg
  - paper → assets/documents/research/biorhythm-research-paper.pdf
  - presentation → assets/documents/research/biorhythm-ksef-2027-presentation.pptx
- Use either the approved prototype slot or a managed photo for the same picture. Never include participant records. Keep the formal author order and describe animal welfare only as a perspective informed by the human study.


## V1.3 · Emergency education
- Keep drafts outside the public repository, including unapproved cover art. Get the club and school’s authorization, confirm rights to individual images and logos and obtain a qualified safety review. Review captions for personal information. Verify numbers and the QR destination against the official sites each time.
- After approval only, save corrected public PDFs at assets/documents/wildlife/card.pdf and guide.pdf. Render page one from those approved PDFs to card.png and guide.png in the same folder. Use the actual page, preserving its proportions and attribution. Set publicationApproved and safetyReviewed for that item in data/resources.json. Set previewApproved only for approved previews. Verify both view and download on campaigns.html#recovery. Get Involved links to these same sections. Flags do not protect tracked files.
- In Photo Manager select Campaigns and choose Card activities, Guide activities, Printing and preparation, or Distribution. Keep creation and distribution separate. Use only approved images. Never add unreviewed PDFs or previews as ordinary activity photos.
- Keep first-person passages marked as drafts until Melissa approves them. Preserve prior version history. The original Climate-Fit Habitat Mapping idea was not pursued separately because local infrastructure was already available. Current work focuses on wildlife observations, warning sign surveys and road safety advocacy. No separate animal research is planned.

## V1.4 maintenance
- Keep the four connected stages on wildlife-protection.html. About ten candidate sites and one possible sample installation are planning estimates. Require documented owner or authority permission, safety review and dated evidence before describing installation. Keep sensitive locations private.
- In Photo Manager select Wildlife Protection for mapping, signs, sketches, prototypes, club presentations, fieldwork, approved installations, app screenshots, testing, posters, QR distribution and outreach. Use Campaigns for club education, preparation and delivery. Use approved originals and identify the stage in the caption.
- Keep #app-access hidden until the app is available. Verify the official URL and actual QR destination, add the approved link and image, then remove hidden. Never promise live detection.
- Add genuine field notes to data/species.json and dated activities to data/journal.json with unique IDs. Cover habitat, behavior, pilot evaluation, app testing or distribution, outreach, emergency education, rehabilitation and research only when documented. The manager uses each record ID as its album.
- In data/impact.json use null for unverified counts. Enter only confirmed nonnegative integers after recording source, scope and date privately. Keep downloads distinct from measured users, sightings from collisions, and materials produced from copies distributed. Keep road safety proposals separate from the tethering petition.

## V1.5 · Animal Welfare Advocacy
Update reach.verifiedSignatures, views, shares and verifiedOn (YYYY-MM-DD) together in data/campaigns.json from the same Change.org dashboard snapshot. The homepage uses the same signature count. Never publish account screenshots. Use the petition albums only for cleared images and obtain permission before reusing the cover.

The current card's qrBounds records the QR region in source pixels (x, y, width, height). The gallery draws a white margin outside that region for scanning. Replace clears these coordinates automatically. Never transfer them to another image.
