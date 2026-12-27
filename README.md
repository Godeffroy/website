# Godeffroy.github.io

Site statique publié avec GitHub Pages depuis la racine du dépôt.

## Fichiers

- `index.html` et `prono_test.html` : pages du site.
- `google-apps-script/Code.gs` : source du script lié à Google Sheets.

## Google Apps Script

Le script utilise un onglet nommé `Pronostics`. Déploie-le séparément comme application Web Google Apps Script ; GitHub Pages ne le déploie pas et ne synchronise pas ses mises à jour.

`doGet` expose les pronostics et les messages, avec le prénom et l'initiale du nom. `doPost` accepte les envois. Vérifie que cette exposition publique correspond à ton choix de confidentialité.
