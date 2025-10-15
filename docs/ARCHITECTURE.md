# Architecture du Projet Mombongo

## 📁 Structure du Projet

```
mombongo_plateforme_de_gestion/
├── src/
│   ├── api/                    # Services API
│   │   ├── axios.js           # Configuration Axios
│   │   ├── auth.js            # API Authentification
│   │   └── societe.js         # API Sociétés
│   │
│   ├── assets/                 # Ressources statiques
│   │   └── img/
│   │       └── logomombongo.png
│   │
│   ├── components/             # Composants réutilisables
│   │   ├── DataTable.vue      # Table de données générique
│   │   ├── Footer.vue         # Pied de page
│   │   ├── Modal.vue          # Modal réutilisable
│   │   ├── SplashScreen.vue   # Écran de chargement
│   │   └── StatsCard.vue      # Carte de statistiques
│   │
│   ├── layouts/                # Layouts de l'application
│   │   ├── AuthLayout.vue     # Layout authentification
│   │   ├── SuperAdminLayout.vue  # Layout Super-Admin
│   │   └── SocieteLayout.vue  # Layout Société
│   │
│   ├── pages/                  # Pages de l'application
│   │   ├── auth/              # Pages d'authentification
│   │   │   ├── Login.vue
│   │   │   └── Register.vue
│   │   │
│   │   ├── superadmin/        # Pages Super-Admin
│   │   │   ├── Dashboard.vue
│   │   │   ├── Societes.vue
│   │   │   ├── Abonnements.vue
│   │   │   └── Statistiques.vue
│   │   │
│   │   └── societe/           # Pages Société
│   │       ├── Dashboard.vue
│   │       ├── Articles.vue
│   │       ├── Clients.vue
│   │       ├── Commandes.vue
│   │       ├── Paiements.vue
│   │       └── Employes.vue
│   │
│   ├── router/                 # Configuration des routes
│   │   └── index.js
│   │
│   ├── store/                  # Gestion d'état (Pinia)
│   │   ├── auth.js            # Store authentification
│   │   └── societe.js         # Store sociétés
│   │
│   ├── App.vue                # Composant racine
│   └── main.js                # Point d'entrée de l'application
│
├── assets/                     # Assets Material Dashboard
│   ├── css/
│   ├── js/
│   └── img/
│
├── index.html                  # HTML principal
├── vite.config.js             # Configuration Vite
├── package.json               # Dépendances
└── jsconfig.json              # Configuration JavaScript

```

## 🎯 Architecture Multi-Tenant (SaaS)

### Rôles et Permissions

1. **Super-Admin** (Propriétaire de la plateforme)
   - Gérer toutes les sociétés
   - Gérer les abonnements
   - Voir les statistiques globales
   - Créer/Modifier/Suspendre des sociétés

2. **Admin Société**
   - Gérer les employés de sa société
   - Gérer les articles, clients, commandes, paiements
   - Voir les statistiques de sa société
   - Personnaliser l'interface

3. **Employé**
   - Accès limité selon les permissions
   - Gérer articles, clients, commandes (selon droits)
   - Pas d'accès à la gestion des employés

## 🔐 Authentification

### Flux d'authentification

1. Utilisateur se connecte via `/login`
2. API retourne le rôle et l'ID de la société
3. Redirection selon le rôle :
   - **Super-Admin** → `/superadmin/dashboard`
   - **Société** → `/societe/:id/dashboard`

### Guards de navigation

- `requiresAuth` : Page nécessitant l'authentification
- `requiresSuperAdmin` : Page réservée au Super-Admin
- `requiresSociete` : Page réservée aux sociétés
- `requiresGuest` : Page pour visiteurs non authentifiés

## 🎨 Layouts

### SuperAdminLayout
- Sidebar avec menu Super-Admin
- Header avec informations globales
- Couleur principale : **Violet** (#ab47bc)

### SocieteLayout
- Sidebar avec menu Société
- Header personnalisable
- Couleur principale : **Cyan** (#17a2b8)
- Menu dynamique selon les permissions

### AuthLayout
- Navbar transparente
- Background élégant avec glassmorphism
- Footer copyright

## 📊 Composants Réutilisables

### DataTable
Table de données générique avec :
- Colonnes personnalisables
- Slots pour personnalisation
- État de chargement
- Message si vide

### StatsCard
Carte de statistiques avec :
- Icône personnalisable
- Couleur thématique
- Valeur et label
- Tendance optionnelle

### Modal
Modal réutilisable avec :
- Tailles : sm, md, lg, xl
- Header et footer personnalisables
- Fermeture sur overlay
- Slots pour le contenu

## 🔄 Store Pinia

### auth.js
- Gestion de l'authentification
- Informations utilisateur
- Token JWT
- Rôle et permissions

### societe.js
- Gestion des sociétés
- CRUD complet
- Statistiques
- Liste des utilisateurs

## 🛣️ Routes

### Routes Publiques
- `/login` - Connexion
- `/register` - Inscription

### Routes Super-Admin
- `/superadmin/dashboard` - Dashboard
- `/superadmin/societes` - Gestion sociétés
- `/superadmin/abonnements` - Gestion abonnements
- `/superadmin/statistiques` - Statistiques globales

### Routes Société
- `/societe/:id/dashboard` - Dashboard société
- `/societe/:id/articles` - Gestion articles
- `/societe/:id/clients` - Gestion clients
- `/societe/:id/commandes` - Gestion commandes
- `/societe/:id/paiements` - Gestion paiements
- `/societe/:id/employes` - Gestion employés (Admin uniquement)

## 🎨 Design System

### Couleurs

**Super-Admin :**
- Primaire : `#ab47bc` (Violet)
- Secondaire : `#8e24aa`

**Société :**
- Primaire : `#17a2b8` (Cyan)
- Secondaire : `#138496`

**Statuts :**
- Succès : `#28a745`
- Danger : `#dc3545`
- Avertissement : `#ffc107`
- Info : `#17a2b8`

### Icônes
Material Symbols Rounded (Google)

### Typographie
- Police : Inter
- Tailles : 0.75rem à 1.5rem

## 🔧 Configuration

### API
- Base URL : `https://mombongo.asdc-rdc.org`
- Proxy Vite : `/api` → Base URL
- Timeout : 10s

### Build
- Bundler : Vite 5
- Framework : Vue 3 (Composition API)
- State : Pinia 2
- Router : Vue Router 4

## 📝 Prochaines Étapes

1. ✅ Structure complète créée
2. ✅ Layouts Super-Admin et Société
3. ✅ Composants réutilisables
4. ✅ Pages principales
5. ⏳ Intégration API réelle
6. ⏳ Tests unitaires
7. ⏳ Documentation API
8. ⏳ Déploiement

## 🚀 Commandes

```bash
# Installation
npm install

# Développement
npm run dev

# Build production
npm run build

# Preview production
npm run preview
```

## 📞 Support

Pour toute question ou assistance, contactez l'équipe de développement.

---

**Version :** 1.0.0  
**Date :** Octobre 2024  
**Auteur :** Kansa Business


