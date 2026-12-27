# Pronostics bébé

- Site : https://arenou.com/pronostics-bebe/
- Police : Comic Neue (licence : [COMIC-NEUE-OFL.txt](COMIC-NEUE-OFL.txt))
- Éditeur Apps Script : https://script.google.com/home/projects/1fNooV88Bq5Q6O7TWCDDtmp2bRcQ1z0k8opdRyRW7C-ZiCgO_88trB4o8/edit
- Google Sheet (privée) : https://docs.google.com/spreadsheets/d/1dYpErHqLkBC9vQZfEvEGOUmV3h2QZWXUj3VyUIwNiDs/edit?gid=1607326020#gid=1607326020
- Source Apps Script : [google-apps-script/Code.gs](google-apps-script/Code.gs)

Dans l’onglet `Pronostics`, déplace `Adresse postale` en E après `E-mail`. L’ordre devient : A horodatage, B nom, C prénom, D e-mail, E adresse postale, F date, G heure, H poids, I taille, J genre, K prénom fille, L prénom garçon, M réponse D.

Le nom et le prénom sont demandés ; l’adresse e-mail est facultative. Les réponses sont ajoutées sans remplacer les précédentes. Le formulaire reste public et ne garantit pas une réponse unique par personne. L’adresse postale reste dans la feuille et n’est pas renvoyée par `doGet`.

Copie ensuite `google-apps-script/Code.gs` dans le projet Apps Script et redéploie l’application Web. Le déploiement Apps Script reste séparé de GitHub Pages.

Le lien de la feuille est visible dans ce dépôt ; il ne donne pas accès à la feuille sans autorisation Google.
