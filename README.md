# Nacreo

La Dynamic Island de Windows : approuve tes agents IA depuis le haut de l'écran, avec la musique et ses paroles, le presse-papiers, un dock et des widgets.

**Télécharger :** [dernière version](https://github.com/aaronlbrn/nacreo-site/releases/latest) (installeur Windows `.exe`). Une fois installé, Nacreo se met à jour tout seul depuis les Releases de ce dépôt.

**Un problème ?** Le bouton *Signaler un problème* de Nacreo (Réglages → Diagnostic) ouvre un ticket ici, avec le rapport à relire avant l'envoi.

---

## Le site

Ce dépôt contient le site de présentation (servi par GitHub Pages) et les Releases de l'appli. Le code de l'appli n'est pas ici.

Site statique, sans dépendance ni build : `index.html`, `styles.css`, `main.js` et `assets/`.

- **Aperçu** : `python3 -m http.server` dans ce dossier, puis http://localhost:8000. `?lang=en` ou `?lang=fr` force la langue ; sinon le site suit la langue du navigateur, puis le dernier choix (bouton FR/EN).
- **Textes** : le français est dans `index.html`, l'anglais dans le dictionnaire `EN` de `main.js` (même clé que l'attribut `data-i18n`).
- **Lien de téléchargement** : constante `DOWNLOAD_URL` en haut de `main.js` (`releases/latest` de ce dépôt).
- **Fond d'écran animé** : `wallpaper/` est une version réduite du vrai fond de l'appli (scripts minifiés, seulement ses propres traductions), qui tourne dans la page grâce à son mode démo. Elle est produite depuis le dépôt de l'appli :

  ```bash
  node .github/site-wallpaper.mjs ../nacreo-site/wallpaper
  ```

- **Domaine** : pour passer sur un domaine à soi (nacreo.app), ajouter un fichier `CNAME` contenant le domaine et le déclarer dans Settings → Pages, puis remplacer `aaronlbrn.github.io/nacreo-site` dans les balises `og:` de `index.html`.
