# Gestion des Sociétés et Sites 🏢📍

Ce document explique comment gérer les sociétés et leurs sites dans la plateforme Mombongo.

## Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Gestion des Sociétés](#gestion-des-sociétés)
3. [Gestion des Sites](#gestion-des-sites)
4. [Configuration de l'API](#configuration-de-lapi)
5. [Structure des données](#structure-des-données)

---

## Vue d'ensemble

La plateforme Mombongo permet de gérer plusieurs sociétés, chacune pouvant avoir plusieurs sites (points de vente, succursales, etc.).

### Architecture

```
Super-Admin
├── Sociétés (gestion des entreprises)
│   ├── Créer une société
│   ├── Modifier une société
│   ├── Supprimer une société
│   └── Voir les sites d'une société
│
└── Sites (gestion des emplacements)
    ├── Créer un site
    ├── Modifier un site
    ├── Supprimer un site
    └── Filtrer par société
```

---

## Gestion des Sociétés

### Accéder à la page Sociétés

1. Connectez-vous en tant que Super-Admin
2. Dans le menu latéral, cliquez sur **"Sociétés"**
3. Vous verrez la liste de toutes les sociétés

### Créer une nouvelle société

1. Cliquez sur le bouton **"Nouvelle Société"** en haut à droite
2. Remplissez le formulaire avec les informations suivantes :

#### Informations Principales (obligatoires)
- **Nom de la société** : Nom commercial
- **Type d'activité** : Restaurant, Commerce, etc.
- **Email** : Email de contact
- **Téléphone** : Numéro de contact
- **Site Web** : URL du site web (optionnel)
- **Logo** : Image du logo (PNG, JPG, GIF - max 2MB)

#### Informations Légales (optionnelles)
- **N° IMPOT** : Numéro d'identification fiscale
- **RCCM** : Numéro du registre de commerce
- **ID National** : Identifiant national

#### Localisation (optionnelle)
- **Province** : Province (ex: Kinshasa)
- **Ville** : Ville
- **Commune** : Commune
- **Quartier** : Quartier
- **Avenue** : Nom de l'avenue
- **Numéro** : Numéro de l'immeuble

3. Cliquez sur **"Créer la Société"**

### Modifier une société

1. Dans la liste des sociétés, cliquez sur l'icône **✏️ (crayon)** de la société à modifier
2. Modifiez les informations souhaitées
3. Cliquez sur **"Mettre à jour"**

### Supprimer une société

⚠️ **Attention** : Cette action est irréversible et supprimera toutes les données associées.

1. Dans la liste des sociétés, cliquez sur l'icône **🗑️ (poubelle)** de la société à supprimer
2. Confirmez la suppression

### Voir les sites d'une société

1. Dans la liste des sociétés, cliquez sur l'icône **📍 (localisation)** de la société
2. Vous serez redirigé vers la page Sites avec un filtre automatique sur cette société

### Accéder à l'interface d'une société

1. Dans la liste des sociétés, cliquez sur l'icône **🔐 (login)** de la société
2. Confirmez l'accès
3. Vous serez redirigé vers le tableau de bord de cette société

---

## Gestion des Sites

### Accéder à la page Sites

1. Connectez-vous en tant que Super-Admin
2. Dans le menu latéral, cliquez sur **"Sites"**
3. Vous verrez la liste de tous les sites

### Créer un nouveau site

1. Cliquez sur le bouton **"Nouveau Site"** en haut à droite
2. Remplissez le formulaire avec les informations suivantes :

#### Informations Principales (obligatoires)
- **Société** : Sélectionnez la société propriétaire du site
- **Nom du site** : Nom du site (ex: "Site Gombe", "Succursale Limete")
- **Contact** : Numéro de téléphone du site

#### Localisation (optionnelle)
- **Province** : Province (ex: Kinshasa)
- **Ville** : Ville
- **Commune** : Commune
- **Quartier** : Quartier
- **Avenue** : Nom de l'avenue
- **Numéro** : Numéro de l'immeuble

3. Cliquez sur **"Créer le Site"**

### Filtrer les sites par société

1. Dans la page Sites, utilisez le menu déroulant **"Filtrer par société"**
2. Sélectionnez une société
3. La liste des sites sera automatiquement filtrée

### Rechercher un site

1. Dans la page Sites, utilisez le champ **"Rechercher"**
2. Tapez le nom du site ou un mot-clé
3. La liste sera filtrée en temps réel

### Modifier un site

1. Dans la liste des sites, cliquez sur l'icône **✏️ (crayon)** du site à modifier
2. Modifiez les informations souhaitées
3. Cliquez sur **"Mettre à jour"**

### Supprimer un site

⚠️ **Attention** : Cette action est irréversible.

1. Dans la liste des sites, cliquez sur l'icône **🗑️ (poubelle)** du site à supprimer
2. Confirmez la suppression

---

## Configuration de l'API

### URL de l'API

L'URL de l'API est configurée de manière centralisée dans le fichier **`src/config/api.js`**.

```javascript
export const API_CONFIG = {
  BASE_URL: 'https://mombongo.asdc-rdc.org/api',
  TIMEOUT: 60000,
  // ...
}
```

### Modifier l'URL de l'API

Pour changer l'URL de l'API dans toute l'application :

1. Ouvrez le fichier **`src/config/api.js`**
2. Modifiez la valeur de `BASE_URL`
3. Enregistrez le fichier

**OU** créez un fichier `.env` à la racine du projet :

```env
VITE_API_URL=https://votre-nouveau-serveur.com/api
```

### Proxy Vite (Développement)

En mode développement, Vite utilise un proxy pour éviter les problèmes CORS.

Configuration dans **`vite.config.js`** :

```javascript
server: {
  proxy: {
    '/api': {
      target: 'https://mombongo.asdc-rdc.org',
      changeOrigin: true,
      secure: false
    }
  }
}
```

---

## Structure des données

### Objet Société

```json
{
  "idSociete": 1,
  "nomSociete": "Lejecolia",
  "type": "Restaurant gastronomique",
  "impot": "A9876543K",
  "rccm": "CD/KIN/RCCM/25-B-67890",
  "idNat": "01-25-N98765L",
  "email": "contact@lejecolia.com",
  "contact": "+243 123 456 789",
  "siteWeb": "https://www.lejecolia.com",
  "logo": "https://www.lejecolia.com/logo.png",
  "province": "Kinshasa",
  "ville": "Kinshasa",
  "commune": "Gombe",
  "quartier": "Socimat",
  "avenue": "Sergent Moke",
  "numero": "4",
  "dateCreation": "2025-10-08T11:02:29.568",
  "dateLastModification": "2025-10-08T11:02:29.568",
  "statut": true
}
```

### Objet Site

```json
{
  "idSite": 1,
  "nomSite": "Site Gombe",
  "contact": "+243 900 893 422",
  "idSociete": 2,
  "province": "KINSHASA",
  "ville": "KINSHASA",
  "commune": "LIMETE",
  "quartier": "RESIDENTIEL",
  "avenue": "DHALIAS",
  "numero": "605",
  "dateCreation": "2025-10-09T09:59:42.503",
  "dateLastModification": "2025-10-09T09:59:42.503",
  "statut": true
}
```

---

## Endpoints API

### Sociétés

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/Societes` | Récupérer toutes les sociétés |
| GET | `/Societes/{id}` | Récupérer une société par ID |
| GET | `/Societes/nomSociete/{nom}` | Rechercher par nom |
| POST | `/Societes` | Créer une société |
| PUT | `/Societes/{id}` | Modifier une société |
| DELETE | `/Societes/{id}` | Supprimer une société |

### Sites

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/Sites` | Récupérer tous les sites |
| GET | `/Sites/{id}` | Récupérer un site par ID |
| GET | `/Sites/societe/{idSociete}` | Récupérer les sites d'une société |
| GET | `/Sites/search` | Rechercher des sites |
| POST | `/Sites` | Créer un site |
| PUT | `/Sites/{id}` | Modifier un site |
| DELETE | `/Sites/{id}` | Supprimer un site |

---

## Fonctionnalités avancées

### Navigation entre Sociétés et Sites

Le système offre une navigation fluide :

1. **Depuis la page Sociétés** :
   - Cliquez sur l'icône 📍 pour voir les sites de la société
   - Vous serez redirigé vers la page Sites avec un filtre automatique

2. **Depuis la page Sites** :
   - Le filtre par société est persistant dans l'URL
   - Vous pouvez partager l'URL filtrée avec d'autres utilisateurs

### Gestion des logos

- **Formats acceptés** : PNG, JPG, GIF
- **Taille maximale** : 2 MB
- **Stockage** : Base64 (encodé dans la base de données)
- **Preview** : Aperçu en temps réel lors de l'upload

### Validation des données

Le système valide automatiquement :

- **Champs obligatoires** : Nom, type, email pour les sociétés
- **Format email** : Validation du format email
- **Taille des fichiers** : Limite de 2MB pour les logos
- **Types de fichiers** : Uniquement les images

---

## Dépannage

### Problème : Les sociétés ne s'affichent pas

1. Vérifiez que l'API est accessible
2. Ouvrez la console du navigateur (F12)
3. Vérifiez les erreurs réseau
4. Vérifiez la configuration dans `src/config/api.js`

### Problème : CORS Error

1. Vérifiez que le proxy Vite est actif (en dev)
2. Vérifiez que le serveur API autorise les requêtes CORS
3. Redémarrez le serveur de développement : `npm run dev`

### Problème : Le logo ne s'affiche pas

1. Vérifiez la taille du fichier (max 2MB)
2. Vérifiez le format (PNG, JPG, GIF)
3. Vérifiez que le logo est encodé en Base64

---

## Améliorations futures

- [ ] Export des données (Excel, CSV)
- [ ] Import en masse de sociétés/sites
- [ ] Géolocalisation sur carte
- [ ] Statistiques par société/site
- [ ] Historique des modifications
- [ ] Multi-langue

---

**Dernière mise à jour** : 15 octobre 2025

Pour toute question, contactez l'équipe de développement.

