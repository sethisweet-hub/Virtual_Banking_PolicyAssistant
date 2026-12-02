const fs = require("fs");

async function extractPdfText(filePath) {
  try {
    const pdfjsLib = await import(
      "pdfjs-dist/legacy/build/pdf.mjs"
    );

    const data = new Uint8Array(
      fs.readFileSync(filePath)
    );

    const loadingTask =
      pdfjsLib.getDocument({
        data
      });

    const pdf =
      await loadingTask.promise;

    let fullText = "";

    for (
      let pageNumber = 1;
      pageNumber <= pdf.numPages;
      pageNumber++
    ) {
      const page =
        await pdf.getPage(pageNumber);

      const textContent =
        await page.getTextContent();

      const pageText =
        textContent.items
          .map((item) => item.str)
          .join(" ");

      fullText += pageText + "\n";
    }

    return fullText.trim();

  } catch (error) {
    console.error(
      "PDF EXTRACTION ERROR:",
      error
    );

    throw error;
  }
}

module.exports = extractPdfText;