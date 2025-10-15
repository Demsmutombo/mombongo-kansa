# 🏢 Guide de Gestion des Sociétés (Super-Admin)

## 📍 Localisation

**Fichier :** `src/pages/superadmin/Societes.vue`

**Route :** `/superadmin/societes`

## ✨ Fonctionnalités Complètes

### 1️⃣ **Liste des Sociétés**
- Affichage en tableau avec DataTable
- Colonnes :
  - Société (logo + nom + email)
  - Type d'abonnement
  - Statut (Actif/Inactif)
  - Nombre d'utilisateurs
  - Actions (Modifier/Supprimer)

### 2️⃣ **Créer une Nouvelle Société**

**Bouton :** "Nouvelle Société" (en haut à droite)

**Formulaire en 2 colonnes :**

#### Colonne 1 : Informations Générales
- ✅ Nom de la société (obligatoire)
- ✅ Email (obligatoire)
- ✅ Téléphone
- ✅ Site Web
- ✅ Logo (URL)

#### Colonne 2 : Adresse & Configuration
- ✅ Pays (par défaut : RD Congo)
- ✅ Province
- ✅ Ville
- ✅ Adresse complète
- ✅ Couleur thème (picker de couleur)

#### Section Abonnement
- ✅ Type d'abonnement :
  - Basic - 29€/mois
  - Premium - 79€/mois
  - Enterprise - 199€/mois
- ✅ Date de début
- ✅ Durée (en mois)

#### Statut
- ✅ Switch Actif/Inactif

### 3️⃣ **Modifier une Société**

**Bouton :** Icône "edit" dans la colonne Actions

- Même formulaire que la création
- Pré-rempli avec les données existantes
- Bouton "Mettre à jour" au lieu de "Créer"

### 4️⃣ **Supprimer une Société**

**Bouton :** Icône "delete" dans la colonne Actions

- Confirmation avec SweetAlert
- Message d'avertissement (action irréversible)
- Suppression des données associées

## 🎨 Design

- **Couleur principale :** Violet (#ab47bc) - thème Super-Admin
- **Modal :** Taille XL pour un formulaire confortable
- **Responsive :** Adapté aux écrans mobiles et desktop
- **Validation :** Champs obligatoires marqués avec *

## 🔧 Intégration API

Le formulaire est connecté au store Pinia `societe.js` qui gère :
- ✅ `createSociete()` - Créer société
- ✅ `updateSociete()` - Modifier société
- ✅ `deleteSociete()` - Supprimer société
- ✅ `fetchSocietes()` - Récupérer liste

## 📝 Données Enregistrées

```javascript
{
  nom: "Nom de la société",
  email: "contact@societe.com",
  telephone: "+243 XXX XXX XXX",
  siteWeb: "https://societe.com",
  logo: "https://url-du-logo.png",
  pays: "RD Congo",
  province: "Kinshasa",
  ville: "Kinshasa",
  adresse: "Avenue..., Commune...",
  couleur: "#17a2b8",
  abonnement: {
    type: "premium",
    dateDebut: "2024-01-01",
    duree: 12
  },
  statut: "active"
}
```

## 🚀 Utilisation

### Créer une société :
1. Cliquer sur "Nouvelle Société"
2. Remplir le formulaire
3. Cliquer sur "Créer"
4. Confirmation avec SweetAlert

### Modifier une société :
1. Cliquer sur l'icône "edit" 
2. Modifier les champs souhaités
3. Cliquer sur "Mettre à jour"
4. Confirmation avec SweetAlert

### Supprimer une société :
1. Cliquer sur l'icône "delete"
2. Confirmer l'action
3. La société est supprimée

## 📊 Affichage dans le Tableau

- **Logo :** Placeholder si non fourni
- **Nom et Email :** Affichés ensemble
- **Abonnement :** Badge coloré selon le type
- **Statut :** Badge vert (Actif) ou gris (Inactif)
- **Actions :** Icônes Material pour Edit et Delete

## 🔐 Sécurité

- Accessible uniquement au Super-Admin
- Guard de route : `requiresSuperAdmin: true`
- Validation des champs obligatoires
- Confirmation avant suppression

## 🎯 Prochaines Améliorations

- [ ] Upload de logo (fichier local)
- [ ] Prévisualisation du logo
- [ ] Filtres et recherche
- [ ] Export CSV/PDF
- [ ] Historique des modifications
- [ ] Statistiques par société

---

**Route d'accès :** `/superadmin/societes`  
**Rôle requis :** Super-Admin  
**Composants utilisés :** DataTable, Modal, StatsCard


