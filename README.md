# Dhigan Ebook V1

![Dhigan](logo.svg)

Dhigan is an offline personal ebook library in Somali and English. Search by title, browse categories, save favorites, revisit recently opened books and switch between light and dark themes.

Dhigan waa maktabad aad ku maamulan karto buugaagtaada adigoo adeegsanaya Soomaali ama English.

The online edition links to 40 Somali stories at [Storybooks Canada](https://www.storybookscanada.ca/stories/so/). Choose files or a folder to add local books for this tab until reload. No files are uploaded.

## Use your own books

1. Install Python 3.11 or newer, Pillow and Poppler. On Ubuntu use `sudo apt install python3 python3-pil poppler-utils`.
2. Create a folder named `library` in the project and copy your PDF, EPUB or DOCX files into it.
3. Run `python3 build.py` in the project directory.
4. Open `index.html` in your browser. Run the builder again after adding or removing files.

The browser opens PDFs. EPUB and DOCX files need a compatible reader. Saved lists and reading history live in the browser profile.

## Privacy

The public repository contains the application source and artwork. The library, generated catalog, covers and private planning notes are excluded. Keep those local files off public web servers.
