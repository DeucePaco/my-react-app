Pour **commit** (enregistrer localement) puis envoyer sur GitHub, la sequence classique est :

```bash
git add .
git commit -m "ton message de commit"
git push origin main
```

Si ta branche s'appelle `master` au lieu de `main`, remplace `main` par `master`.

Commandes utiles avant :
```bash
git status
```

Et si c’est la premiere fois que tu connectes le repo a GitHub :
```bash
git remote add origin https://github.com/TON-USER/TON-REPO.git
git branch -M main
git push -u origin main
```

Si tu veux, je peux te donner la version exacte pour ton projet actuel (avec le bon nom de branche).