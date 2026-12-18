# MedAnki

Create editable, bilingual flashcards from structured lecture notes. Review the cards in your browser or import them into Anki Desktop. No sign-in, server, network requests or API keys.

## Quick start

1. Choose **Code → Download ZIP**, extract the folder and open **index.html** in a modern browser. Keep the CSS and JavaScript files beside it.
2. Click **Clear** to remove the sample. Paste notes or import a UTF-8 .txt or .md file up to 500 KB. Try the example below.
3. Select **Generate cards** and check any skipped lines. Edit each side directly, remove unwanted cards or add your own.
4. Choose **Study** to flip through cards or **Export for Anki** to save MedAnki.txt. Export before closing or refreshing the page. There is no autosave.

~~~text
Anatomy: Study of body structure
الأنسجة → Tissues
Q: What does histology study?
A: Tissues
~~~

## Import into Anki

In Anki Desktop choose **File → Import** and select MedAnki.txt. Choose your deck and the **Basic** note type. Check for a tab separator, HTML off, column 1 as Front and column 2 as Back. Inspect the preview and duplicate handling before importing. Existing notes with matching fronts may be affected. Try a separate test profile first.

[Anki text import reference](https://docs.ankiweb.net/importing/text-files.html)

## How it works

The first colon, tab, right arrow or spaced dash separates a prompt and answer. Paired Q: and A: lines also work. Simple English statements using “is” or “are” become questions. Exact duplicate pairs are removed. Embedded tabs and newlines become spaces on export.

This is a rule-based study aid. Split paragraphs into individual facts and check every generated card against the source. PDFs, OCR and native .apkg files are outside this release. Avoid identifiable patient information. Exported files are plain text. MedAnki is independent of Anki.

## Development

Run `node --test engine.test.js` with Node.js 22 or newer. No dependencies are required. The parsing and export functions live in engine.js. The browser interface uses index.html, style.css and app.js.

For a manual check, generate the sample above, verify three cards, flip the Arabic prompt, edit an answer, export and confirm the changed text in Anki's preview.

See [contribution guidelines](CONTRIBUTING.md) and [MIT license](LICENSE).
