# Website content guide

## V1.2 · Add activity photographs

1. In Codex choose Open folder and select the existing TERRACARE X folder containing index.html and preview.ps1. Start PowerShell there and run `powershell -NoProfile -ExecutionPolicy Bypass -File .\preview.ps1`. Leave it running.
2. Open http://127.0.0.1:8000/tools/photo-manager.html in desktop Chrome or Edge. Alternatively open a local activity and click Choose Photos. For a different preview port replace 8000 with that port.
3. Pick the page and activity. Choose Photos accepts one or many JPEG, PNG or WebP files. You can also drop photos. Keep originals outside the project. The browser creates JPEG copies up to 1800 pixels on the long edge, dropping original EXIF and GPS tags. Check the visible image for identifying details, signatures, addresses and location clues yourself.
4. Give each image meaningful alternative text. Fill in the title, activity date, caption and credit where available. Use Earlier or Later for order and Set cover for the first image. A cover appears first even when you move it later. Replace creates a fresh file and requires new alt text. Remove unlinks a photo only. Unlinked files are still public if committed. Review and remove unused photos separately before publishing.
5. Confirm permission and privacy. Choose Save to project folder. Select the same project root and grant browser write access. Confirm the manifest update. Refresh the page and verify the photos. Do not edit simultaneously in two tabs. If saving fails check GitHub Desktop for partial image writes before retrying.
6. Without folder access, click Export files and download every linked JPEG and photos.json. Keep the downloaded names. Ask Codex to copy each image into its displayed assets/images subfolder and replace data/photos.json last, after checking for concurrent changes. Export alone does not change the site.
7. Review on desktop and mobile. Click a photo and use the arrow keys and Escape. In GitHub Desktop check every changed file, including images and data/photos.json. Exclude private material. Enter a summary, Commit to main and Push origin when ready.
8. For a handoff, give Melissa a reviewed clean copy of the public files without the .git directory or any private originals. She can create a repository in her own account, publish it and enable Pages from main at the root. No mentor account or machine path is needed.

Only loopback previews enable controls. The preview server serves files read-only. Folder writes use the browser’s permission prompt. Public Pages has no upload endpoint. Hidden controls do not secure committed files.

## Records
- data/photos.json is the sole managed gallery manifest. Each record uses id, page, activity, path, title, date, caption, alt, credit, order and cover. Paths are root-relative to the project without a leading slash. Retain stable record IDs when reordering journal.json and species.json. Add a unique lowercase id for each new entry. Keep examples labeled until verified. For a real sighting create a separate record with example false. Never publish exact nests or sensitive locations.
- assets/js/photos.js lists fixed album names. Add a matching data-gallery element on the relevant page when extending them. Research card illustrations remain until a cover is supplied.
- data/awards.json stores license.status as Planned, Preparing, Exam Scheduled, Exam Passed, Interview Completed, Application Submitted or License Issued. Only after issuance set verified true, add the issue date and mark License Issued. This single record feeds both pages. Redact numbers, signatures, location and contact details before adding any credential image.
- Add verified entries only, with group (awards, licenses or recognitions), title, issuer, date, type, description, verified true and optional https url. Distinguish awards, licenses, certificates and course completions. Attach images to the corresponding category with title and date. Keep unrelated distinctions separate.
- Edit activity copy in the relevant HTML, observations.json for existing sign records, campaigns.json for updates, impact.json for verified counts and assets/js/config.js for project URLs. Keep drafts marked until approved. Record distribution separately from creation.
- Keep research documents and prototypes outside Git until team approval. The original manuscript retains the technical analysis. For approved materials set the corresponding data/research.json release flag only after placing the approved file at its exact path. A false flag cannot protect a committed file.
  - prototype → assets/images/research/biorhythm-prototype.jpg
  - paper → assets/documents/research/biorhythm-research-paper.pdf
  - presentation → assets/documents/research/biorhythm-ksef-2027-presentation.pptx
- Use either the approved prototype slot or a managed photo for the same picture. Never include participant records. Keep the formal author order and distinguish the human study from proposed animal research.
