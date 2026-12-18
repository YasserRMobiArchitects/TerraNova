# Terra Nova

Survie en monde ouvert 3D (three.js), en appli Windows (Electron). Échoué sur une île sauvage : récolte, fabrique, construis et survis aux nuits glaciales.

- Le jeu est dans `game/index.html`, avec three.js r128 à côté (`game/three.min.js`) : pas besoin d'Internet.
- Multijoueur sur le même ordinateur : ouvre une autre fenêtre et entre le même code de partie.
- Les mondes sont gardés sur l'ordinateur.

## Compiler

```powershell
npm install
npm run three   # copie three.min.js dans game/
npm run dist    # dist/TerraNova-Setup-<version>.exe
```

`npm start` lance le jeu sans compiler. Dans l'appli : F11 plein écran, F5 recharger.

L'installateur se lance aussi sans fenêtre : `TerraNova-Setup-1.0.0.exe /S /D=C:\Jeux\Terra Nova` (c'est ce que fait Gru Launcher).

## Publier une version

Monte `version` dans `package.json`, compile, puis crée une release GitHub `vX.Y.Z` avec `dist/TerraNova-Setup-X.Y.Z.exe`. Dans Gru Launcher, mets à jour le lien de téléchargement et la version du jeu (Administration → Jeux).
