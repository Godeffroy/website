const SHEET_NAME = "Pronostics";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = JSON.parse(e.postData.contents);
  const nom = String(data.nom || "").trim();
  const prenom = String(data.prenom || "").trim();
  const email = String(data.mail || "").trim().toLowerCase();
  const adressePostale = String(data.adressePostale || "").trim();
  const genre = String(data.genre || "").trim();
  if (!nom || !prenom || !["Fille", "Garçon"].includes(genre)) {
    console.error("Envoi refusé : nom, prénom et genre requis.");
    return ContentService.createTextOutput(JSON.stringify({
      error: "Nom, prénom et genre requis."
    })).setMimeType(ContentService.MimeType.JSON);
  }

  const rows = sheet.getDataRange().getValues();
  let rowIndexToUpdate = -1;

  for (let i = 1; i < rows.length; i++) {
    const row = rows.at(i);
    const nomExistant = String(row.at(1) || "").trim().toLowerCase();
    const prenomExistant = String(row.at(2) || "").trim().toLowerCase();
    if (nomExistant === nom.toLowerCase() && prenomExistant === prenom.toLowerCase()) {
      rowIndexToUpdate = i + 1;
      break;
    }
  }

  const rowData = [
    new Date(),
    nom,
    prenom,
    email,
    adressePostale,
    data.dateNaissance,
    data.heureNaissance,
    Number(data.poids),
    Number(data.taille),
    genre,
    data.prenomFille,
    data.prenomGarcon,
    data.reponseD
  ];

  if (rowIndexToUpdate > -1) {
    sheet.getRange(rowIndexToUpdate, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }

  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
function doGet() {
  console.log("1. Démarrage de doGet");
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  console.log("2. Fichier trouvé : " + ss.getName());
  
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    console.error("ERREUR : L'onglet '" + SHEET_NAME + "' est introuvable ! Onglets disponibles : " + ss.getSheets().map(s => s.getName()).join(", "));
    return ContentService.createTextOutput(JSON.stringify({ error: "Onglet introuvable" }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  const rows = sheet.getDataRange().getValues();
  console.log("3. Nombre de lignes lues (en-tête inclus) : " + rows.length);
  
  const results = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows.at(i);
    const nom = String(row.at(1) || "");
    const prenom = String(row.at(2) || "");
    results.push({
      auteur: prenom + (nom ? " " + nom.charAt(0) + "." : ""),
      dateNaissance: row.at(5),
      heureNaissance: row.at(6),
      poids: row.at(7),
      taille: row.at(8),
      genre: row.at(9),
      prenomFille: row.at(10),
      prenomGarcon: row.at(11),
      reponseD: row.at(12)
    });
  }

  console.log("4. Données prêtes à envoyer : " + JSON.stringify(results));

  return ContentService.createTextOutput(JSON.stringify(results))
    .setMimeType(ContentService.MimeType.JSON);
}
