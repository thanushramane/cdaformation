# Commandes

## 1. Se repérer
```bash
pwd
cd ~
ls -la
mkdir -p cdaformation/terminal/exercice-cli-1-easy
cd cdaformation/terminal/exercice-cli-1-easy
```

## 2. Arborescence
```bash
mkdir -p portfolio/{src/{css,js,assets/images},docs,scripts}
cd portfolio
touch index.html src/css/{reset,style}.css src/js/main.js
```

## 3. Écriture
```bash
echo '# Portfolio' > README.md
echo 'Mon premier projet.' >> README.md
cat > .gitignore <<'IGNORE'
node_modules/
.env
.DS_Store
IGNORE
printf 'brouillon 1\nbrouillon 2\n' > docs/notes-brouillon.txt
cat README.md .gitignore docs/notes-brouillon.txt
```

## 4. Fichiers
```bash
cp README.md docs/README.backup.md
mv src/js/main.js src/js/app.js
mv docs/notes-brouillon.txt docs/notes.txt
mkdir archive
mv docs/README.backup.md archive/
touch temp-{1,2,3}.tmp
ls temp-*.tmp
rm temp-*.tmp
```

## 5. Recherche
```bash
find . -name '*.css'
find . -type d -empty
find . -type f | wc -l
grep -Rn brouillon docs
```

## 6. Script
Voir scripts/hello.sh.
```bash
chmod +x scripts/hello.sh
./scripts/hello.sh
find . | sort
```
Le script fonctionne localement. Vérification ShellCheck en ligne non effectuée.
