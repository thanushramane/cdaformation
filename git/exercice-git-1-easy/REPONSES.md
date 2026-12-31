# Exercice Git : site de recettes

Dépôt d'exercice local créé avec sept commits et un tag annoté. Le bundle permet de reprendre son historique : `git clone recettes.bundle recettes`. Ne pas publier de fichier .env.

## Partie 1
```bash
git config --global --list --show-origin
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global alias.lg "log --oneline --graph --all --decorate"
mkdir recettes
cd recettes
git init -b main
cat .git/HEAD
```
Le dossier .git est créé. HEAD contient ref: refs/heads/main. Dans l'environnement de test, la configuration a été faite localement, pas globalement, pour ne pas modifier la configuration personnelle.

## Partie 2
```bash
git status --short
git add index.html
git commit -m "feat: add home page"
git add css/style.css index.html
git commit -m "feat: add stylesheet"
git add recipes/crepes.html
git commit -m "feat: add crepes recipe"
git add recipes/tarte-pommes.html
git commit -m "feat: add apple pie recipe"
```
?? désigne un fichier non suivi. Un fichier ajouté passe à A, un fichier modifié passe à M.

## Partie 3
Avant .gitignore : .env, debug.log, node_modules sont non suivis. Après : seul .gitignore reste non suivi.
```bash
git check-ignore -v .env
git add .gitignore
git commit -m "chore: ignore local files"
```
La règle .env du fichier .gitignore l'ignore.

## Partie 4
```bash
git add README.md
git commit -m "docs: add readme"
git commit --amend -m "docs: add README with project description"
git restore index.html
git add css/style.css
git restore --staged css/style.css
git add css/style.css
git commit -m "style: update heading color"
```
Amend remplace le commit. Restore annule les modifications non indexées ; restore --staged retire le fichier de l'index sans perdre le travail.

## Partie 5
```bash
git rev-list --count HEAD
git log --oneline
git log --stat
git show --name-only HEAD~1
git show $(git rev-list --max-parents=0 HEAD):index.html
git diff $(git rev-list --max-parents=0 HEAD) HEAD -- index.html
git blame css/style.css
```
7 commits. L'avant-dernier modifie README.md. Le premier index ne contient pas encore le lien CSS.

## Partie 6 — à faire sur GitHub si demandé
Créer le dépôt vide recettes et configurer une clé SSH personnelle si nécessaire. Ne jamais transmettre de clé privée.
```bash
ssh -T git@github.com
git remote add origin git@github.com:thanushramane/recettes.git
git push -u origin main
git push origin v0.1.0
```
Tag v0.1.0 créé localement. Le dépôt distinct n'a pas été créé ni poussé : le dépôt demandé est cdaformation et aucun deuxième dépôt n’a été demandé.
9c052e9 style: update heading color
601e5ac docs: add README with project description
c2433bd chore: ignore local files
78b2dc5 feat: add apple pie recipe
278f8b2 feat: add crepes recipe
935db74 feat: add stylesheet
9ad4b21 feat: add home page
