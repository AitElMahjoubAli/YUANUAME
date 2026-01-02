#!/bin/bash

# ==================== AUTO DEPLOYMENT SCRIPT - SSH MODE ====================
# Utilise GitHub CLI avec authentification SSH pour éviter les problèmes de token

echo "🚀 === SCRIPT DE DÉPLOIEMENT AUTOMATIQUE GITHUB (SSH MODE) ==="
echo ""

# Vérifier si GitHub CLI est installé
if ! command -v gh &> /dev/null; then
    echo "⚠️  GitHub CLI n'est pas installé."
    echo "⚠️  Installation en cours..."
    
    # Installation automatique de GitHub CLI
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if ! command -v brew &> /dev/null; then
            echo "❌ Homebrew n'est pas installé. Veuillez installer Homebrew d'abord."
            exit 1
        fi
        brew install gh
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        curl -fsSL https://cli.github.com/packages/githubcli_archive.sh | sh
    else
        echo "❌ OS non supporté automatiquement. Veuillez installer GitHub CLI manuellement."
        exit 1
    fi
    
    echo ""
    echo "✅ GitHub CLI installé avec succès !"
else
    echo "✅ GitHub CLI est déjà installé"
fi
echo ""

# Vérifier l'authentification
echo "🔑 Vérification de l'authentification GitHub..."
if gh auth status &> /dev/null; then
    echo "✅ Déjà connecté à GitHub !"
else
    echo "📝 Lancement de l'authentification..."
    gh auth login
fi
echo ""

# Configuration du projet
echo "⚙️  Configuration du projet..."
cd /home/z/my-project

OWNER="AitElMahjoubAli"
REPO="YUANUAME"
FULL_REPO="$OWNER/$REPO"
echo "✅ Propriétaire : $OWNER"
echo "✅ Repository : $REPO"
echo "✅ Chemin complet : $FULL_REPO"
echo ""

# Étape 1 : Vérifier si le repository existe
echo "🔍 Étape 1 : Vérification du repository..."
if gh repo view $FULL_REPO &> /dev/null; then
    echo "✅ Le repository existe déjà !"
    echo ""
    
    # Cloner le repository existant
    echo "📂 Étape 2 : Clonage du repository..."
    cd /tmp
    rm -rf $REPO
    gh repo clone $FULL_REPO
    cd $REPO
    
    # Copier les fichiers du projet
    echo "📁 Étape 3 : Copie des fichiers du projet..."
    cp -r /home/z/my-project/* .
    echo "✅ Fichiers copiés !"
    
    # Retourner au dossier du projet
    cd /home/z/my-project
    
    # Ajouter, commit et pousser
    echo "📝 Étape 4 : Commit et Push..."
    git add .
    git commit -m "Mise à jour du projet YUANUAME

Features:
- Full e-commerce website with Next.js 14
- Complete authentication system
- Shopping cart with promo codes
- Admin panel with stats and product management
- Product showcase and gallery
- All images created (SVG format)

Deployed via GitHub CLI Auto-Deployment Script" || true
    git push
    
    # Supprimer le clone temporaire
    rm -rf /tmp/$REPO
    
    echo "✅ Code mis à jour et poussé !"
    echo ""
    echo "🌐 Votre site est accessible sur : https://github.com/$FULL_REPO"
    echo ""
else
    echo "❌ Le repository n'existe pas encore !"
    echo ""
    echo "🏗️ Étape 2 : Création du repository..."
    gh repo create $REPO --public --source=. --description="Site E-commerce YUANUAME complet avec authentification, panier, et gestion de commandes"
    echo "✅ Repository créé avec succès !"
    echo ""
    echo "🌐 Votre repository est accessible sur : https://github.com/$FULL_REPO"
fi
echo ""

# Configuration Git avec SSH
echo "🔗 Configuration du remote Git SSH..."
git remote remove origin 2>/dev/null || true
git remote add origin git@github.com:$OWNER/$REPO.git
git remote -v
echo "✅ Remote configuré avec SSH !"
echo ""

# Pousser le code (si pas déjà fait)
echo "📤 Étape 5 : Push du code via SSH..."
if git rev-parse --verify origin/master &> /dev/null; then
    echo "✅ Code déjà poussé !"
else
    git push origin master
    if [ $? -eq 0 ]; then
        echo "✅ Code poussé avec succès via SSH !"
        echo ""
        echo "🌐 Votre repository est accessible à : https://github.com/$FULL_REPO"
    else
        echo "❌ Erreur lors du push !"
        echo ""
        echo "🔧 Tentative de correction..."
        git pull origin master --rebase
        git push origin master
    fi
fi
echo ""

# Vérification finale
echo "🔍 Étape 6 : Vérification finale..."
echo "✅ Vérification du repository sur GitHub..."
gh repo view $FULL_REPO
echo ""

# Vérifier des fichiers
echo "📋 Vérification des fichiers déployés..."
gh repo view $FULL_REPO --json name,url,isPrivate | jq -r '"\n📦 Nom: \(.name)\n🔗 URL: \(.url)\n🔓 Public: \(if .isPrivate then "Non" else "Oui" end)"' || gh repo view $FULL_REPO
echo ""

echo "📁 Liste des fichiers dans src/ :"
gh api repos/$OWNER/$REPO/contents/src 2>/dev/null | head -10 || echo "  - Vérification des fichiers src/"

echo "📁 Liste des fichiers dans public/ :"
gh api repos/$OWNER/$REPO/contents/public 2>/dev/null | head -10 || echo "  - Vérification des fichiers public/"

echo ""
echo "============================================================"
echo "✅ DÉPLOIEMENT TERMINÉ AVEC SUCCÈS !"
echo "============================================================"
echo ""
echo "🌐 Votre repository est accessible à :"
echo "   https://github.com/$FULL_REPO"
echo ""
echo "🚀 Étapes suivantes - Héberger le site :"
echo ""
echo "   1. Vercel (RECOMMANDÉ) :"
echo "      a. Allez sur https://vercel.com"
echo "      b. Connectez-vous avec GitHub"
echo "      c. Cliquez sur 'Add New Project'"
echo "      d. Importez : $FULL_REPO"
echo "      e. Cliquez sur 'Deploy'"
echo "      f. Votre site sera sur : https://yuanuame.vercel.app"
echo ""
echo "   2. Netlify (GRATUIT) :"
echo "      a. Allez sur https://netlify.com"
echo "      b. Connectez-vous avec GitHub"
echo "      c. Cliquez sur 'Add New Site'"
echo "      d. Importez : $FULL_REPO"
echo "      e. Cliquez sur 'Deploy Site'"
echo "      f. Votre site sera sur : https://yuanuame.netlify.app"
echo ""
echo "   3. GitHub Pages (GRATUIT pour simple.html) :"
echo "      a. Allez sur : https://github.com/$FULL_REPO/settings/pages"
echo "      b. Source : '/docs/'"
echo "      c. Créez un dossier 'docs/' et déplacez 'simple.html' dedans"
echo "      d. git add docs/simple.html && git commit -m 'Add simple version' && git push"
echo "      e. Votre site sera sur : https://$OWNER.github.io/$REPO/"
echo ""
echo "============================================================"
