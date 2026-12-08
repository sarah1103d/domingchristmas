

const ACCESS_CODE  = "SarahTaBossLaQueen";
const SPREADSHEET_ID = "1TpQGbjrPhIpm72_WC8oonXEZrEpZeQwXGYTWaLa9TAM";

// Récupère directement le Google Sheets et crée la feuille si nécessaire
function getResponseSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName("Réponses");

  if (!sheet) {
    sheet = ss.insertSheet("Réponses");
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Date de réception",
      "Année",
      "Case",
      "Titre",
      "Type",
      "Réponse",
      "Photo"
    ]);
  }

  return sheet;
}

// Réponses classiques : texte, choix, jeux...
function doGet(e) {
  const cb = (e.parameter.callback || "")
    .replace(/[^a-zA-Z0-9_$]/g, "");

  let result = { ok: false };

  try {
    const p = JSON.parse(e.parameter.payload || "{}");

    if (p.code !== ACCESS_CODE) {
      throw new Error("Code incorrect");
    }

    const sheet = getResponseSheet();

    sheet.appendRow([
      new Date(),
      p.year,
      p.day,
      p.title,
      p.kind,
      JSON.stringify(p.answer),
      ""
    ]);

    result = { ok: true };

  } catch (err) {
    result = { ok: false, error: String(err) };
  }

  const output = cb
    ? cb + "(" + JSON.stringify(result) + ");"
    : JSON.stringify(result);

  return ContentService
    .createTextOutput(output)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

// Réponses avec photo
function doPost(e) {
  try {
    const p = JSON.parse(e.parameter.payload || "{}");

    if (p.code !== ACCESS_CODE) {
      throw new Error("Code incorrect");
    }

    const data = p.answer;

    if (!data || !data.photo || !data.text) {
      throw new Error("Texte ou photo manquant");
    }

    const imageData = data.photo.split(",");
    const mimeMatch = imageData[0].match(/:(.*?);/);

    if (!mimeMatch) {
      throw new Error("Format de photo invalide");
    }

    const mime = mimeMatch[1];

    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(mime)) {
      throw new Error("Format d'image non accepté");
    }

    const bytes = Utilities.base64Decode(imageData[1]);

    const blob = Utilities.newBlob(
      bytes,
      mime,
      "photo-case-" + p.day + "-" + Date.now()
    );

    const folderName = "Photos calendrier Domingo";
    const folders = DriveApp.getFoldersByName(folderName);

    const folder = folders.hasNext()
      ? folders.next()
      : DriveApp.createFolder(folderName);

    const file = folder.createFile(blob);

    const sheet = getResponseSheet();

    sheet.appendRow([
      new Date(),
      p.year,
      p.day,
      p.title,
      p.kind,
      data.text,
      file.getUrl()
    ]);

    return ContentService.createTextOutput("OK");

  } catch (error) {
    return ContentService.createTextOutput(
      "Erreur : " + error.message
    );
  }
}
