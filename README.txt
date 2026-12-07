JUNGLE CHRISTMAS — GUIDE RAPIDE (Mac)
=====================================

1) PERSONNALISER LE CALENDRIER
- Ouvre le dossier et double-clique sur config.js (TextEdit suffit).
- Tu peux changer le titre, les consignes, les numéros (day), les choix et le texte de la lettre.
- Les activités sont indépendantes : changer "day" déplace le jeu à cette date.
- Garde chaque numéro entre 1 et 25 et évite les doublons.

2) AJOUTER TES PHOTOS
- Mets tes images dans le dossier photos/.
- Nomme-les exactement comme indiqué dans config.js :
  chat.jpg, vice-versa.jpg, toit-em.jpg, balade-montagne.jpg
- Tu peux changer les chemins d'image dans config.js.
- Pour la case 24, colle le lien privé/partagé de ta vidéo dans videoUrl.
  Attention : toute personne qui possède le lien peut potentiellement la voir.

3) TESTER SUR TON MAC
- Double-clique sur index.html pour ouvrir le calendrier dans Safari ou Chrome.
- La date de déblocage utilise le mois de décembre et l'année calendarYear.
- Pour tester les jours futurs, tu peux temporairement changer calendarYear / la date
  ou mettre les jours concernés dans le passé. Remets ensuite l'année voulue.

4) RECEVOIR LES RÉPONSES À DISTANCE (GOOGLE SHEETS)
Le site est statique : pour que TOI tu puisses consulter les réponses, il faut brancher
un petit stockage en ligne. Le fichier google-apps-script.gs contient le connecteur.
- Crée un Google Sheet.
- Extensions > Apps Script, colle le contenu du fichier .gs et enregistre.
- Change ACCESS_CODE dans ce script et accessCode dans config.js pour utiliser
  exactement le même code secret (pas le code d'exemple).
- Déployer > Nouveau déploiement > Application Web.
  Exécuter en tant que : Moi ; accès : Tout le monde.
- Autorise le script, puis copie l'URL qui finit par /exec dans
  googleAppsScriptUrl de config.js.
Les réponses apparaîtront dans l'onglet "Réponses" du Google Sheet.
Le dessin est sauvegardé sous forme de données image dans la cellule de réponse.

IMPORTANT CONFIDENTIALITÉ
- Le calendrier ne demande aucun nom ni donnée personnelle.
- Le code secret évite les envois accidentels, mais il est visible dans les fichiers
  du site : ce n'est pas une protection forte contre quelqu'un qui inspecte le code.
- Pour une vidéo intime, évite un hébergement public. Utilise un lien privé et vérifie
  les paramètres d'accès. Ne mets pas de contenu intime directement dans ce dossier.

5) PUBLIER GRATUITEMENT AVEC GITHUB PAGES
- Crée un compte sur github.com si tu n'en as pas.
- Crée un nouveau dépôt public, par exemple jungle-christmas.
- Envoie tous les fichiers du dossier (index.html, style.css, app.js, config.js,
  google-apps-script.gs, photos/).
- Dans Settings > Pages, choisis Deploy from a branch, branche main, dossier /root.
- GitHub affiche une adresse web à partager.
Les mises à jour se font en modifiant les fichiers puis en les renvoyant sur GitHub.

Pas besoin d'installer Python. TextEdit suffit pour modifier config.js.
