# Documentation Plateforme Mombongo 📚

Bienvenue dans la documentation de la plateforme de gestion Mombongo.

## 📋 Table des matières

### Gestion des Sociétés et Sites (Nouveau !)
- 🚀 [**Guide de Démarrage Rapide**](./GUIDE_DEMARRAGE_RAPIDE.md) - Commencez ici !
- 📖 [**Documentation Complète**](./GESTION_SOCIETES_SITES.md) - Guide détaillé
- ✅ [**Récapitulatif**](./RECAPITULATIF_GESTION_SITES.md) - Résumé des fonctionnalités

### Documentation Technique
- 🏗️ [Architecture](./ARCHITECTURE.md)
- 🔌 [Endpoints API](./API_ENDPOINTS.md)
- 🔐 [Sécurité Multi-tenant](./SECURITE_MULTI_TENANT.md)
- 🌐 [Communication Backend](./ARCHITECTURE_COMMUNICATION.md)

### Guides Spécifiques
- 👤 [Accès Super-Admin](./ACCES_SUPERADMIN.md)
- 🏢 [Guide Sociétés](./GUIDE_SOCIETES.md)
- 📊 [Gestion Dynamique](./SYSTEME_GESTION_DYNAMIQUE.md)
- 🎨 [Personnalisation](./PERSONNALISATION_SUPERADMIN.md)

### Dépannage
- 🔍 [Diagnostic API](./DIAGNOSTIC_API.md)
- 🐛 [Debug API Sociétés](./DEBUG_API_SOCIETES.md)
- 🔄 [Redémarrage Serveur](./REDEMARRER_SERVEUR.md)
- 🌐 [Proxy CORS](./DEMARRAGE_PROXY_CORS.md)

---

## 🎯 Démarrage Rapide

### 1. Installation

```bash
npm install
```

### 2. Démarrer le serveur

```bash
npm run dev
```

Le serveur démarre sur : `http://localhost:3001`

### 3. Se connecter

1. Ouvrez votre navigateur sur `http://localhost:3001`
2. Connectez-vous avec vos identifiants Super-Admin
3. Vous serez redirigé vers la page de gestion des sociétés

---

## 🆕 Nouvelles fonctionnalités

### Gestion des Sites (Octobre 2025)

✅ **Nouveau système de gestion des sites pour chaque société**

- Créer/Modifier/Supprimer des sites
- Filtrer les sites par société
- Rechercher des sites
- Navigation fluide Sociétés ↔️ Sites
- Interface moderne et intuitive

📚 **Lisez le [Guide de Démarrage Rapide](./GUIDE_DEMARRAGE_RAPIDE.md)** pour commencer !

---

## 🏗️ Architecture

La plateforme Mombongo utilise une architecture Vue.js moderne :

```
Frontend (Vue.js 3)
├── Layouts (SuperAdmin, Société, Auth)
├── Pages (Dashboard, Sociétés, Sites, etc.)
├── Components (Réutilisables)
├── API (Communication backend)
└── Store (Vuex - State management)

Backend (API .NET)
└── https://mombongo.asdc-rdc.org/api
```

---

## 📊 Modules disponibles

### Super-Admin
- 🏢 **Sociétés** - Gestion des entreprises
- 📍 **Sites** - Gestion des emplacements
- 💳 **Abonnements** - Gestion des souscriptions
- 📈 **Statistiques** - Tableaux de bord

### Interface Société
- 📦 **Articles** - Catalogue produits
- 👥 **Clients** - Gestion clientèle
- 🛒 **Commandes** - Suivi des commandes
- 💰 **Paiements** - Gestion financière
- 📅 **Réservations** - Planning
- 📊 **Stocks** - Inventaire
- 💼 **Ventes** - Transactions
- 👔 **Employés** - RH

---

## 🔗 Liens utiles

### API
- Base URL : `https://mombongo.asdc-rdc.org/api`
- Documentation Swagger : (à venir)

### Repository
- GitHub : (lien à ajouter)

### Support
- Email : support@mombongo.com
- Documentation : Ce répertoire

---

## 🧪 Tests

```bash
# Tests unitaires (à implémenter)
npm run test

# Linter
npm run lint
```

---

## 📦 Build Production

```bash
# Créer le build de production
npm run build

# Preview du build
npm run preview
```

---

## 🔧 Configuration

### URL de l'API

**Option 1 : Fichier de configuration**

Modifiez `src/config/api.js` :
```javascript
export const API_CONFIG = {
  BASE_URL: 'https://votre-api.com/api'
}
```

**Option 2 : Variables d'environnement**

Créez un fichier `.env` :
```env
VITE_API_URL=https://votre-api.com/api
```

---

## 📝 Conventions de code

- **Composants** : PascalCase (ex: `DataTable.vue`)
- **Fichiers JS** : camelCase (ex: `useAutoRefresh.js`)
- **API** : Services séparés dans `/api`
- **Store** : Modules Vuex dans `/store`
- **Langue** : Français pour l'interface utilisateur

---

## 🤝 Contribution

1. Créez une branche : `git checkout -b feature/ma-fonctionnalite`
2. Commitez vos changements : `git commit -m 'Ajout de ma fonctionnalité'`
3. Pushez vers la branche : `git push origin feature/ma-fonctionnalite`
4. Ouvrez une Pull Request

---

## 📄 Licence

Tous droits réservés - Mombongo © 2025

---

## 📞 Contact

Pour toute question ou assistance :

- 📧 Email : support@mombongo.com
- 📱 Téléphone : +243 XXX XXX XXX
- 🌐 Site web : https://mombongo.asdc-rdc.org

---

## 🎉 Changelog

### Version 1.1.0 (15 octobre 2025)
- ✨ Ajout de la gestion des sites
- 🔧 Configuration API centralisée
- 📚 Documentation complète
- 🎨 Interface modernisée
- 🔍 Filtres et recherche avancés

### Version 1.0.0 (8 octobre 2025)
- 🎉 Lancement initial
- 🏢 Gestion des sociétés
- 👥 Multi-tenant
- 📊 Modules métier complets

---

**Bonne utilisation de la plateforme Mombongo ! 🚀**

