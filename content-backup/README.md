# Sauvegarde du contenu Payload

Cette archive est une copie portable du contenu éditorial. Le frontend ne lit pas ces fichiers : Payload reste la source de vérité active.

## Fichiers

- `portfolio.restore.json` : global Portfolio publié, prêt pour `payload updateGlobal --input`.
- `case-studies.restore.json` : cinq études de cas publiques, prêtes pour `payload createDocuments --input`.
- `case-studies-current.snapshot.json` : état éditorial courant, brouillons inclus. À comparer avant toute restauration.
- `media-manifest.json` : inventaire des médias. Il est vide tant qu’aucune image n’est téléversée.
- `manifest.json` : date et volumes de l’export.

## Restauration

Sur un projet Payload ayant le même schéma, inspecter d’abord les collections existantes pour éviter les doublons, puis utiliser le CLI installé :

```sh
pnpm exec payload updateGlobal --input @content-backup/portfolio.restore.json
pnpm exec payload createDocuments --input @content-backup/case-studies.restore.json
```

Ne pas importer automatiquement `case-studies-current.snapshot.json`. Ce fichier sert à retrouver les brouillons et à arbitrer manuellement leur publication.

## Limite actuelle

Le backend de ce projet utilise `@payloadcms/figma`. Les fichiers sauvegardent le contenu, mais une exploitation totalement hors Figma nécessitera un projet Payload auto-hébergé et une base de données configurée séparément.
