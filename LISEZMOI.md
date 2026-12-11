# Taguage possessions (iPhone, hors ligne)

Appli web installable (PWA) : une fois ajoutée à l'écran d'accueil de l'iPhone, elle s'ouvre et fonctionne sans connexion.

## Mise en ligne sur GitHub Pages (une seule fois)

1. Sur github.com, crée un dépôt public nommé `taguage-possessions`.
2. « Add file » › « Upload files », glisse tout le contenu du dossier (index.html, sw.js, manifest.webmanifest, dossiers icons, fonts et vendor). « Commit changes ».
3. « Settings » › « Pages » › Source : « Deploy from a branch », branche `main`, dossier `/ (root)` › Save.
4. Une à deux minutes plus tard : https://handvince.github.io/taguage-possessions/

## Installation sur iPhone

1. Ouvre le lien dans Safari (avec une connexion, la première fois).
2. Partager › « Sur l'écran d'accueil » › Ajouter.
3. Ouvre l'appli une fois depuis l'icône : elle se met en cache, puis marche hors ligne.

## Mise à jour

Remplace les fichiers modifiés sur GitHub et change `const CACHE = 'tagposs-v1.0';` dans sw.js (par ex. `tagposs-v1.1`).
