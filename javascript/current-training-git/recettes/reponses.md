# Mes réponses – Exercice Git

## Partie 1 : Configuration et initialisation

### 1. Configuration Git

J'ai affiché ma configuration Git avec :

```bash
git config --list --show-origin
git config --global user.name
git config --global user.email
```

### 2. Configuration

J'ai configuré Git avec ces commandes :

```bash
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global alias.lg "log --oneline --graph --decorate"
```

### 3. Création du dépôt

J'ai créé le dossier `recettes` et initialisé Git.

```bash
mkdir recettes
cd recettes
git init
```

Git a créé un dossier caché appelé `.git`. Il contient les informations du dépôt.

Dans `.git/HEAD`, on trouve la branche utilisée.

## Partie 2 : Premiers commits

### 1. Création de la page HTML

J'ai créé mon fichier `index.html`.

Avec `git status --short`, les `??` veulent dire que Git ne suit pas encore le fichier.

### 2. Premier commit

```bash
git add index.html
git commit -m "feat: add home page"
```

### 3. Création du CSS

J'ai créé le fichier `css/style.css` et je l'ai relié à ma page HTML.

```bash
git add index.html css/style.css
git commit -m "feat: add base stylesheet"
```

### 4. Création des recettes

J'ai créé deux pages de recettes et fait un commit pour chacune.

```bash
git add recipes/crepes.html
git commit -m "feat: add crepes recipe"

git add recipes/tarte-pommes.html
git commit -m "feat: add apple pie recipe"
```

## Partie 3 : Les fichiers à ignorer

### 1. Création des fichiers

J'ai créé `.env`, `node_modules` et `debug.log`.

```bash
touch .env
mkdir -p node_modules
touch node_modules/test.txt
touch debug.log
```

Avant le `.gitignore`, Git affichait ces fichiers comme non suivis.

### 2. Création du .gitignore

J'ai ajouté ces lignes dans `.gitignore` :

```gitignore
.env
node_modules/
debug.log
.DS_Store
```

Après ça, Git ne propose plus ces fichiers dans `git status`.

### 3. Vérification

```bash
git check-ignore -v .env
```

Cette commande m'a permis de vérifier que `.env` était bien ignoré.

### 4. Commit

```bash
git add .gitignore
git commit -m "chore: add gitignore"
```

## Partie 4 : Modifier et annuler

### 1. README

J'ai créé un fichier `README.md`, puis j'ai corrigé le message du commit avec `--amend`.

```bash
git add README.md
git commit -m "docs: add readme"
git commit --amend -m "docs: add README with project description"
```

### 2. Annuler une modification

J'ai utilisé cette commande pour annuler une modification dans `index.html` :

```bash
git restore index.html
```

### 3. Retirer un fichier de l'index

J'ai ajouté le CSS à l'index, puis je l'ai retiré sans perdre ma modification.

```bash
git add css/style.css
git restore --staged css/style.css
git add css/style.css
git commit -m "style: increase line height"
```

## Partie 5 : Voir l'historique

### 1. Nombre de commits

```bash
git rev-list --count HEAD
```

J'ai obtenu 7 commits avant l'ajout de ce fichier de réponses.

### 2. Voir les commits

```bash
git log --oneline
git log --oneline --name-status
```

### 3. Voir les fichiers du commit précédent

```bash
git show --stat HEAD~1
```

### 4. Voir mon premier fichier HTML

```bash
git show HEAD~6:index.html
```

### 5. Comparer le premier et le dernier commit

```bash
git diff HEAD~6 HEAD -- index.html
```

### 6. Voir qui a modifié le CSS

```bash
git blame css/style.css
```

## Partie 6 : Mettre le projet sur GitHub

### 1. Connexion SSH

J'ai testé ma connexion avec GitHub :

```bash
ssh -T git@github.com
```

La connexion a fonctionné.

### 2. Mon dépôt GitHub

J'ai créé un dépôt appelé `recettes` sur GitHub.

Lien : https://github.com/amorcode10/recettes

### 3. Envoyer mon projet

```bash
git remote add origin git@github.com:amorcode10/recettes.git
git push -u origin main
```

### 4. Le tag

J'ai créé le tag `v0.1.0` et je l'ai envoyé sur GitHub.

```bash
git tag -a v0.1.0 -m "Version 0.1.0"
git push origin v0.1.0
```

### 5. Vérifier les fichiers

```bash
git ls-files
git check-ignore -v .env node_modules/test.txt debug.log
```

J'ai vérifié que les fichiers `.env`, `node_modules` et `debug.log` ne sont pas envoyés sur GitHub.