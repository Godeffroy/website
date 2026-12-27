# Pronostics bébé

- Site : https://arenou.com/pronostics-bebe/
- Éditeur Apps Script : https://script.google.com/home/projects/1fNooV88Bq5Q6O7TWCDDtmp2bRcQ1z0k8opdRyRW7C-ZiCgO_88trB4o8/edit
- Google Sheet (privée) : https://docs.google.com/spreadsheets/d/1dYpErHqLkBC9vQZfEvEGOUmV3h2QZWXUj3VyUIwNiDs/edit?gid=1607326020#gid=1607326020
- Source Apps Script : [google-apps-script/Code.gs](google-apps-script/Code.gs)

Dans l’onglet `Pronostics`, insère une colonne avant l’actuelle K, puis règle J `Prénom fille`, K `Prénom garçon`, L `Réponse D` et M `Adresse postale`.

Le nom et le prénom identifient chaque participation ; l’adresse e-mail est facultative. L’adresse postale reste dans la feuille et n’est pas renvoyée par `doGet`.

Copie ensuite `google-apps-script/Code.gs` dans le projet Apps Script et redéploie l’application Web. Le déploiement Apps Script reste séparé de GitHub Pages.

Le lien de la feuille est visible dans ce dépôt ; il ne donne pas accès à la feuille sans autorisation Google.
