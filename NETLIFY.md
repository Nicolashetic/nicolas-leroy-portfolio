# Publier la version sans CMS sur Netlify

Cette version utilise les fichiers de `content-backup/` et ne nécessite aucune
variable d'environnement Figma.

## Déploiement

1. Dans Netlify, choisir **Add new site → Import an existing project**.
2. Connecter GitHub.
3. Sélectionner `Nicolashetic/nicolas-leroy-portfolio`.
4. Laisser Netlify lire `netlify.toml`.
5. Ne créer aucune variable `FIGMA_EID`.
6. Cliquer sur **Deploy**.

Configuration détectée :

```text
Build command: pnpm --dir static-site install --frozen-lockfile --ignore-workspace && pnpm --dir static-site build
Publish directory: static-site/dist
```

## Modifier le contenu

La version statique lit :

```text
content-backup/portfolio.restore.json
content-backup/case-studies.restore.json
```

Après un nouvel export Payload, remplacer ces fichiers et pousser le commit sur
GitHub. Netlify redéploiera automatiquement le site.

## Limite

La route `/admin` n'existe pas dans cette version. Le CMS Figma reste séparé.
