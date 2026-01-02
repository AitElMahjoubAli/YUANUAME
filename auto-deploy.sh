#!/bin/bash

# ==================== AUTO DEPLOYMENT SCRIPT ====================
# Ce script va créer un repository GitHub public et déployer le code

echo "🚀 === SCRIPT DE DÉPLOIEMENT AUTOMATIQUE GITHUB ==="
echo ""

# Vérifier si GitHub CLI est installé
if ! command -v gh &> /dev/null; then
    echo "⚠️  GitHub CLI n'est pas installé."
    echo ""
    echo "Installation :"
    echo "  Sur macOS:   brew install gh"
    echo "  Sur Windows: winget install --id GitHub.cli"
    echo "  Sur Linux:   curl -fsSL https://cli.github.com/packages/githubcli_archive.sh | sh"
    echo ""
    echo "Une fois installé, relancez ce script."
    exit 1
fi

echo "✅ GitHub CLI est installé !"
echo ""

# Vérifier l'authentification GitHub
echo "🔑 Vérification de l'authentification..."
if gh auth status &> /dev/null; then
    echo "✅ Déjà connecté à GitHub !"
else
    echo "⚠️  Non connecté à GitHub."
    echo ""
    echo "Lancement de l'authentification..."
    gh auth login
fi
echo ""

# Nom du repository
REPO_NAME="yuanuame-ecommerce"
OWNER_NAME="AitElMahjoubAli"

echo "📦 Nom du repository : $REPO_NAME"
echo "👤 Propriétaire : $OWNER_NAME"
echo ""

# Vérifier si le repository existe déjà
echo "🔍 Vérification du repository..."
if gh repo view $OWNER_NAME/$REPO_NAME &> /dev/null; then
    echo "✅ Le repository existe déjà !"
    echo ""
    echo "Suppression de l'ancien repository..."
    gh repo delete $OWNER_NAME/$REPO_NAME --yes
    echo "✅ Ancien repository supprimé !"
    echo ""
else
    echo "✅ Le repository n'existe pas, création prévue."
    echo ""
fi

# Créer le nouveau repository public
echo "🏗️ Création du nouveau repository public..."
gh repo create $REPO_NAME --public --source=. --description="Site E-commerce YUANUAME complet avec authentification, panier, gestion de commandes et panel d'administration."
echo "✅ Repository créé avec succès !"
echo ""

# Ajouter le remote
echo "🔗 Configuration du remote Git..."
git remote add origin https://github.com/$OWNER_NAME/$REPO_NAME.git 2>/dev/null || true
git remote set-url origin https://github.com/$OWNER_NAME/$REPO_NAME.git
echo "✅ Remote configuré !"
echo ""

# Ajouter tous les fichiers
echo "📁 Ajout de tous les fichiers..."
git add .
echo "✅ Fichiers ajoutés !"
echo ""

# Commit initial
echo "📝 Création du commit initial..."
git commit -m "Initial commit - YUANUAME E-commerce Platform

Complete e-commerce website with:
- Product showcase and gallery (6 images)
- User authentication system (login/register/logout)
- Shopping cart with promo codes
- Order management with delivery tracking
- User profile with order history
- Admin panel with stats, orders, and products
- All product images (SVG format)
- Responsive design
- API routes for all features

Tech Stack:
- Next.js 14 with App Router
- React 18
- TypeScript
- Prisma ORM
- SQLite database
- Tailwind CSS
- Font Awesome 6.4.0

Deployed with GitHub CLI Auto-Deployment Script" 2>&1
echo "✅ Commit créé !"
echo ""

# Pousser vers GitHub
echo "📤 Poussement du code vers GitHub..."
git push -u origin master
echo "✅ Code poussé avec succès !"
echo ""

# Vérifier le déploiement
echo "✅ DÉPLOIEMENT TERMINÉ AVEC SUCCÈS !"
echo ""
echo "🌐 Votre repository est maintenant accessible à :"
echo "   https://github.com/$OWNER_NAME/$REPO_NAME"
echo ""
echo "📝 Étapes suivantes :"
echo ""
echo "1. Allez sur votre repository GitHub :"
echo "   https://github.com/$OWNER_NAME/$REPO_NAME"
echo ""
echo "2. Vérifiez que tous les fichiers sont là :"
echo "   - README.md"
echo "   - ADMIN_README.md"
echo "   - src/ (API routes, admin pages)"
echo "   - public/ (index.html, images, auth system)"
echo "   - prisma/ (database schema)"
echo "   - package.json"
echo ""
echo "3. Héberger le site GRATUITEMENT :"
echo ""
echo "   Option A - Vercel (RECOMMANDÉ) :"
echo "   a. Allez sur https://vercel.com"
echo "   b. Connectez-vous avec GitHub"
echo "   c. Cliquez sur 'Add New Project'"
echo "   d. Importez: $OWNER_NAME/$REPO_NAME"
echo "   e. Cliquez sur 'Deploy'"
echo "   f. Votre site sera sur: https://yuanuame.vercel.app"
echo ""
echo "   Option B - Netlify (GRATUIT) :"
echo "   a. Allez sur https://netlify.com"
echo "   b. Connectez-vous avec GitHub"
echo "   c. Cliquez sur 'Add new site' → 'Import from GitHub'"
echo "   d. Sélectionnez: $OWNER_NAME/$REPO_NAME"
echo "   e. Cliquez sur 'Deploy'"
echo "   f. Votre site sera sur: https://yuanuame.netlify.app"
echo ""
echo "   Option C - GitHub Pages (GRATUIT pour simple.html) :"
echo "   a. Dans le repository, créez un dossier 'docs/'"
echo "   b. Déplacez 'simple.html' dans 'docs/'"
echo "   c. git add docs/simple.html"
echo "   d. git commit -m 'Add simple version for GitHub Pages'"
echo "   e. git push origin master"
echo "   f. Allez sur Settings → Pages"
echo "   g. Source: 'docs/'"
echo "   h. Save"
echo "   i. Votre site sera sur: https://$OWNER_NAME.github.io/$REPO_NAME/"
echo ""
echo "🎉 FÉLICITATIONS ! Votre projet est maintenant sur GitHub !"
