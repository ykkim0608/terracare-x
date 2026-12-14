# Editing the site

Use UTF-8 and valid JSON with double quotes and no trailing commas. Preview over HTTP. Keep records in display order, newest first and undated last. Use Completed only for documented work. Other labels include Ongoing, Planned and Pending Verification.

- Edit founder copy in about.html after Melissa approves it. Update name and founder in config.js and search HTML for static titles and narrative mentions. Update proposed methodology and publication status in research.html.
- Replace a photo placeholder with an img element using a relative src and descriptive alt. For JSON photos use [{"src":"assets/images/example.jpg","alt":"Description of the activity"}] only after adding the file. Use approved, compressed images stripped of GPS metadata. Obtain consent, avoid identifying other students and never publish private contacts or precise nesting sites. Review third-party map pins too.
- Duplicate a species.json object for an actual observation, set example to false, fill every applicable field and use Birds, Mammals, Other Wildlife or Habitats. Videos are arrays of relative file paths. Keep sensitive notes offline.
- Edit journal.json for reflections. Categories generate buttons automatically. Edit awards.json for verified records with year, type, title, description and optional HTTPS url. Keep unconfirmed plans separate.
- observations.json accepts sign records with type "sign", date, location, signType, condition and photos. Reserve distinct types sighting, collision and proposal for future datasets. The live map must be maintained separately in Google My Maps.
- campaigns.json contains status, photos, updates and responses. The last two are arrays of approved text strings. Replace null in impact.json with verified counts only. Keep the Petition supporters key unchanged. Record distribution separately from creation.
- Add approved HTTPS URLs for form, instagram and youtube in config.js to enable hidden features. Keep absent URLs empty. Add real files to assets/documents before linking from campaigns.html. Verify all links on mobile and desktop.

## V1.1 research releases
Review the founder draft with Melissa. Set contributions in data/research.json only to verified, approved public text. Keep participant-level records and original sources outside Git. A false flag hides links but cannot protect a committed file.

After separate team approval and metadata review, add only the relevant approved file and set its release key to true in data/research.json.

- prototype → assets/images/research/biorhythm-prototype.jpg (slide 4, retain team credit)
- paper → assets/documents/research/biorhythm-research-paper.pdf
- presentation → assets/documents/research/biorhythm-ksef-2027-presentation.pptx

Test over HTTP and verify the files directly. PPTX may open in a local viewer or download depending on the browser. Keep authors in manuscript order. Check aggregate results against the abstract and slides 10–14. Chart widths equal 100 × mean improvement / 16. Update labels and bar widths together. Check the research cards in index.html and research.html together. Do not transfer human thresholds to animal observations.
