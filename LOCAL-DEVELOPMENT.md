# Ouvrir le portfolio en local

Le site utilise automatiquement les sauvegardes JSON lorsque le backend Figma
n'est pas disponible. Le portfolio et les cinq études de cas fonctionnent alors
sans compte Figma.

## Windows PowerShell

```powershell
npx.cmd pnpm@10 install
npx.cmd pnpm@10 dev
```

Ouvrir ensuite <http://localhost:3000>.

## macOS et Linux

```sh
pnpm install
pnpm dev
```

## Limite du mode local

`/admin` nécessite toujours le backend Figma. En local, les pages publiques
lisent :

- `content-backup/portfolio.restore.json`
- `content-backup/case-studies.restore.json`

Pour actualiser la copie locale après des modifications dans Payload, il faut
réexporter les contenus puis pousser les nouveaux fichiers JSON dans GitHub.
