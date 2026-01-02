# YUANUAME - Interface d'Administration

## 📊 Table des matières

- [Accès Administration](#accès-administration)
- [Authentification](#authentification)
- [API Routes](#api-routes)
- [Fonctionnalités](#fonctionnalités)
- [Utilisation](#utilisation)

---

## 🚀 Accès Administration

### Site Principal
- **URL** : `http://localhost:3000/index.html`
- **Accès** : Tous les utilisateurs

### Administration
- **URL** : `http://localhost:3000/admin`
- **Accès** : Administrateurs uniquement

---

## 🔐 Authentification

### Connexion Admin
```
Email: admin@yuanuame.ma
Mot de passe: admin123
```

### Création d'un Nouvel Admin
Via la base de données ou API :
```bash
# Via script Node.js
bun run create-admin.js
```

---

## 📡 API Routes

### Authentification Admin

#### POST `/api/admin/auth/login`
Connexion administrateur sécurisée

**Request Body:**
```json
{
  "email": "admin@yuanuame.ma",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Connexion admin réussie",
  "admin": {
    "id": "...",
    "email": "admin@yuanuame.ma",
    "name": "Administrateur",
    "role": "ADMIN",
    "isAdmin": true
  }
}
```

#### GET `/api/admin/auth/me`
Vérification de la session admin

**Response:**
```json
{
  "admin": {
    "id": "...",
    "email": "admin@yuanuame.ma",
    "isAdmin": true
  }
}
```

#### DELETE `/api/admin/auth/logout`
Déconnexion admin

---

### Statistiques

#### GET `/api/admin/stats`
Statistiques complètes du site

**Response:**
```json
{
  "stats": {
    "overview": {
      "totalOrders": 150,
      "totalRevenue": 15000,
      "avgOrderValue": 100,
      "productsCount": 10,
      "usersCount": 500,
      "recentOrders": 25
    },
    "orders": {
      "pending": 5,
      "confirmed": 10,
      "shipped": 15,
      "delivered": 120,
      "cancelled": 5
    },
    "chart": {
      "ordersByDay": [3, 5, 2, 8, 4, 6],
      "last7Days": {
        "dates": ["1 janv.", "2 janv.", ...],
        "counts": [3, 5, 2, 8, 4, 6]
      }
    }
  }
}
```

---

### Commandes

#### GET `/api/admin/orders`
Récupérer toutes les commandes

**Query Parameters:**
- `status` (optionnel) : Filtre par statut (pending, confirmed, shipped, delivered, cancelled)
- `search` (optionnel) : Recherche par nom, email, téléphone, adresse

**Exemples:**
```
GET /api/admin/orders?status=delivered
GET /api/admin/orders?search=karim
GET /api/admin/orders?status=pending&search=ahmed
```

**Response:**
```json
{
  "orders": [
    {
      "id": "...",
      "name": "Karim T.",
      "phone": "+212 6 XX XX XX",
      "address": "123 Rue Example",
      "city": "Casablanca",
      "total": 179,
      "discount": 10,
      "finalTotal": 161.1,
      "items": "[{\"name\":\"Bracelet\",\"quantity\":1,\"price\":179}]",
      "status": "delivered",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### PATCH `/api/admin/orders`
Mettre à jour le statut d'une commande

**Query Parameters:**
- `orderId` (requis) : ID de la commande
- `status` (requis) : Nouveau statut (pending, confirmed, shipped, delivered, cancelled)

**Request Body:**
```json
{
  "orderId": "cmjvjeqiq0000otzn8u9estty",
  "status": "shipped"
}
```

---

### Produits

#### GET `/api/admin/products`
Récupérer tous les produits

**Query Parameters:**
- `status` (optionnel) : Filtre par statut (active, inactive)
- `search` (optionnel) : Recherche par nom ou description

**Exemples:**
```
GET /api/admin/products?status=active
GET /api/admin/products?search=bracelet
```

**Response:**
```json
{
  "products": [
    {
      "id": "...",
      "name": "Bracelet Acier Premium",
      "description": "Un bracelet en acier inoxydable 316L...",
      "price": 179,
      "oldPrice": 199,
      "image": "/images/bracelet-main.jpg",
      "isActive": true,
      "stock": 50,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### POST `/api/admin/products`
Ajouter un nouveau produit

**Request Body:**
```json
{
  "name": "Bracelet Or Premium",
  "description": "Un bracelet en or 24K...",
  "price": 299,
  "oldPrice": 349,
  "image": "/images/bracelet-gold.jpg",
  "stock": 100,
  "isActive": true
}
```

#### PATCH `/api/admin/products`
Modifier un produit existant

**Query Parameters:**
- `productId` (requis) : ID du produit

**Request Body:**
```json
{
  "name": "Bracelet Or Premium",
  "description": "Un bracelet en or 24K...",
  "price": 299,
  "oldPrice": 349,
  "image": "/images/bracelet-gold.jpg",
  "stock": 100,
  "isActive": false
}
```

#### DELETE `/api/admin/products`
Supprimer un produit

**Query Parameters:**
- `productId` (requis) : ID du produit

**Response:**
```json
{
  "message": "Produit supprimé avec succès"
}
```

---

## ✨ Fonctionnalités

### Dashboard
- 📊 Vue d'ensemble avec KPIs
- 📈 Graphique des commandes (7 derniers jours)
- 📊 Commandes par statut avec couleurs
- 💰 Revenu total et moyenne de commande
- 👥 Nombre total de produits et utilisateurs

### Gestion des Commandes
- 📋 Liste complète de toutes les commandes
- 🔍 Recherche par nom, téléphone, email, adresse, ville
- 🎯 Filtrage par statut
- ✏️ Changement de statut (dropdown)
- 📱 Affichage des détails de commande
  - Numéro de commande
  - Date et heure
  - Informations client
  - Articles commandés
  - Montant total et réduction

### Gestion des Produits
- 📦 Liste complète des produits
- ➕ Ajout de nouveaux produits
- ✏️ Modification de produits existants
- 🗑️ Suppression de produits
- 💰 Prix et ancien prix
- 📊 Stock disponible
- 🏷️ Activation/désactivation
- 🖼️ Gestion des images

### Sécurité
- 🔐 Authentification admin sécurisée
- 🍪 Cookies httpOnly (adminId)
- ✅ Vérification isAdmin avant chaque opération
- 🛡️ Protection contre accès non autorisé
- 🎭 Gestion de rôles (USER, ADMIN)

---

## 📖 Utilisation

### 1. Se Connecter comme Administrateur

1. Allez sur `http://localhost:3000/admin`
2. Connectez-vous avec :
   - Email: `admin@yuanuame.ma`
   - Mot de passe: `admin123`

### 2. Naviguer dans le Dashboard

Cliquez sur **Dashboard** dans le menu de navigation pour voir :
- Les statistiques générales
- Le graphique des commandes
- Les KPIs du site

### 3. Gérer les Commandes

Cliquez sur **Commandes** pour :
- Voir toutes les commandes du site
- Filtrer par statut
- Rechercher une commande
- Modifier le statut d'une commande
- Voir les détails complets

### 4. Gérer les Produits

Cliquez sur **Produits** pour :
- Voir tous les produits
- Ajouter un nouveau produit
- Modifier un produit existant
- Supprimer un produit
- Changer le stock
- Activer/désactiver un produit

---

## 📊 Base de Données

### Modèles Prisma

#### User
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String?
  phone     String?
  address   String?
  city      String?
  role      UserRole @default(USER)
  isAdmin   Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  orders    Order[]
}
```

#### Product
```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  description String?
  price       Float
  oldPrice   Float?
  image       String
  isActive    Boolean  @default(true)
  stock       Int      @default(100)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

#### Order
```prisma
model Order {
  id              String   @id @default(cuid())
  userId          String?
  user            User?    @relation(fields: [userId], references: [id])
  name            String
  phone           String
  address         String
  city            String
  total           Float
  discount        Float    @default(0)
  finalTotal      Float
  items           String
  status          String   @default("pending")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

---

## 🎨 Design et Style

### Palette de Couleurs
- **Primary**: `#8C7355` (Bronze)
- **Success**: `#2E7D32` (Vert)
- **Info**: `#004085` (Bleu)
- **Warning**: `#856404` (Marron)
- **Danger**: `#C62828` (Rouge)
- **Background**: `#FAF8F5` (Crème)

### Typographie
- **Titres**: Playfair Display (Serif)
- **Texte**: Montserrat (Sans-serif)
- **Code**: Monospace

---

## 🛠️ Développement

### Installation des Dépendances
```bash
bun install
bun add bcryptjs @types/bcryptjs
```

### Base de Données
```bash
# Synchroniser le schéma Prisma
bun run db:push

# Régénérer le client Prisma
bun run db:generate
```

### Serveur de Développement
```bash
# Lancer le serveur en mode développement
bun run dev
```

### Serveur de Production
```bash
# Builder pour la production
bun run build

# Lancer le serveur de production
bun start
```

---

## 📱 Accès Mobile

L'interface d'administration est **entièrement responsive** :
- ✅ Navigation mobile-friendly
- ✅ Tableaux et cartes adaptables
- ✅ Formulaires accessibles sur mobile
- ✅ Menu sidebar compact

---

## 🔒 Sécurité

- ✅ Cookies sécurisés (httpOnly, sameSite, secure en prod)
- ✅ Vérification des rôles utilisateur
- ✅ Protection CSRF implicite
- ✅ Validation des formulaires
- ✅ Sanitisation des entrées

---

## 📝 Notes

### Compte Admin Défaut
- **Email** : admin@yuanuame.ma
- **Mot de passe** : admin123
- **Rôle** : ADMIN

### Codes de Statut Commande
- `pending` - En attente
- `confirmed` - Confirmée
- `shipped` - Expédiée
- `delivered` - Livrée
- `cancelled` - Annulée

### Permissions Admin
Les administrateurs ont accès à :
- ✅ Toutes les commandes du site
- ✅ Toutes les statistiques
- ✅ CRUD complet sur les produits
- ✅ Gestion des codes promo
- ✅ Modification des commandes (statut)

Les utilisateurs normaux ont accès à :
- ✅ Leur propre historique de commandes
- ✅ Application des codes promo
- ✅ Commande de produits
- ❌ Pas d'accès aux commandes d'autres utilisateurs
- ❌ Pas d'accès au panel admin

---

## 🆘 Support

Pour toute question ou problème :
- 📧 Email : contact@yuanuame.ma
- 💬 Discord : #yuanuame-support
- 📖 Documentation : https://docs.yuanuame.ma

---

**YUANUAME** © 2024 - Tous droits réservés.
