# 🗺️ Schéma de Navigation - Mombongo Platform

## 📊 **Flux de Navigation Complet**

```
┌─────────────────────────────────────────────────────────────────┐
│                         POINT D'ENTRÉE                           │
│                    http://localhost:5173                         │
│                              ↓                                   │
│                    Redirection automatique                       │
│                              ↓                                   │
│                      /login (Page Connexion)                     │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                  ┌───────────────────────┐
                  │  Login: bpk           │
                  │  Password: 123456     │
                  └───────────────────────┘
                              ↓
                     Authentification
                              ↓
        ┌─────────────────────────────────────────────┐
        │              DASHBOARD UTILISATEUR          │
        │              /dashboard                     │
        │                                             │
        │  ┌──────────────────────────────────────┐  │
        │  │  Boutons disponibles:                 │  │
        │  │  [Super-Admin] [Mon Profil] [Logout] │  │
        │  └──────────────────────────────────────┘  │
        └─────────────────────────────────────────────┘
                      ↓           ↓           ↓
        ┌─────────────┘           │           └──────────────┐
        ↓                         ↓                          ↓
┌──────────────┐        ┌──────────────┐        ┌──────────────────┐
│ Super-Admin  │        │  Mon Profil  │        │   Déconnexion    │
└──────────────┘        └──────────────┘        └──────────────────┘
        ↓                       ↓                         ↓
        │                       │                    Retour /login
        │                       │
        │                       ↓
        │              ┌──────────────────┐
        │              │   /profil        │
        │              │  Page Profil     │
        │              │  Utilisateur     │
        │              └──────────────────┘
        │
        ↓
┌─────────────────────────────────────────────────────────────────┐
│                    INTERFACE SUPER-ADMIN                         │
│                   /superadmin/dashboard                          │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  SIDEBAR (Menu Gauche - Couleur Violet)                    │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │  📊 Dashboard          → /superadmin/dashboard       │  │ │
│  │  │  🏢 Sociétés          → /superadmin/societes ⭐      │  │ │
│  │  │  💳 Abonnements       → /superadmin/abonnements      │  │ │
│  │  │  📈 Statistiques      → /superadmin/statistiques     │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                    Clic sur "Sociétés"
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              ⭐ PAGE GESTION DES SOCIÉTÉS ⭐                     │
│                   /superadmin/societes                           │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  En-tête:                                                   │ │
│  │  [Gestion des Sociétés]       [+ Nouvelle Société]         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  TABLE DES SOCIÉTÉS                                         │ │
│  │  ┌──────────┬─────────────┬────────┬──────────┬─────────┐  │ │
│  │  │ Société  │ Abonnement  │ Statut │Utilisats │ Actions │  │ │
│  │  ├──────────┼─────────────┼────────┼──────────┼─────────┤  │ │
│  │  │ Logo+Nom │ Premium     │ Actif  │    5     │ [✏️][🗑️]│  │ │
│  │  │ Email    │             │        │          │         │  │ │
│  │  └──────────┴─────────────┴────────┴──────────┴─────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Actions disponibles:                                            │
│  • [+ Nouvelle Société] → Ouvre Modal Création                  │
│  • [✏️ Edit] → Ouvre Modal Modification                         │
│  • [🗑️ Delete] → Confirmation de Suppression                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                Clic sur "+ Nouvelle Société"
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    MODAL CRÉATION SOCIÉTÉ                        │
│                        (Taille XL)                               │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Nouvelle Société                      │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │  COLONNE 1                │  COLONNE 2                   │   │
│  │  ──────────────            │  ──────────────             │   │
│  │  Informations Générales   │  Adresse                     │   │
│  │  • Nom *                   │  • Pays                      │   │
│  │  • Email *                 │  • Province                  │   │
│  │  • Téléphone              │  • Ville                     │   │
│  │  • Site Web               │  • Adresse complète          │   │
│  │  • Logo (URL)             │  • Couleur thème [🎨]        │   │
│  │                            │                              │   │
│  │  Abonnement                                               │   │
│  │  • Type [Basic/Premium/Enterprise]                        │   │
│  │  • Date début            • Durée (mois)                   │   │
│  │                                                            │   │
│  │  Statut: [✓] Société active                               │   │
│  ├───────────────────────────────────────────────────────────┤   │
│  │                [Annuler]  [Créer]                          │   │
│  └───────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                      Clic sur "Créer"
                              ↓
                    ┌──────────────────┐
                    │  SweetAlert      │
                    │  ✅ Succès       │
                    │  Société créée   │
                    └──────────────────┘
                              ↓
                      Modal se ferme
                              ↓
              Retour à la liste (mise à jour)
```

---

## 🎯 **Raccourcis Directs (URLs)**

| Page | URL |
|------|-----|
| Login | `http://localhost:5173/login` |
| Dashboard | `http://localhost:5173/dashboard` |
| Profil | `http://localhost:5173/profil` |
| **Super-Admin Dashboard** | `http://localhost:5173/superadmin/dashboard` |
| **⭐ Gestion Sociétés ⭐** | `http://localhost:5173/superadmin/societes` |
| Abonnements | `http://localhost:5173/superadmin/abonnements` |
| Statistiques | `http://localhost:5173/superadmin/statistiques` |

---

## 🚦 **Sécurité et Guards**

### **Routes Publiques (Pas d'Auth)**
- ✅ `/login`
- ✅ `/register`

### **Routes Protégées (Auth Requise)**
- 🔒 `/dashboard`
- 🔒 `/profil`

### **Routes Super-Admin (Auth + Rôle)**
- 🔐 `/superadmin/*` (Mode test : accès autorisé temporairement)

---

## 🎨 **Identification Visuelle par Zone**

### **Zone Authentification**
- Fond : Gradient dark avec glassmorphism
- Navbar : Transparente avec logo MOMBONGO

### **Zone Dashboard Utilisateur**
- Fond : Gris clair (#f0f2f5)
- Accent : Cyan (#17a2b8)

### **Zone Super-Admin**
- Fond : Gris clair (#f0f2f5)
- Accent : **Violet (#ab47bc)** ⭐
- Sidebar : Fond violet avec menu blanc
- Logo : "Mombongo Admin"

---

## 📱 **Navigation Mobile**

Sur mobile, la sidebar se transforme en :
- **Hamburger Menu** (icône 3 barres)
- Menu déroulant
- Navigation identique

---

## ⚡ **Actions Rapides**

### **Depuis le Dashboard**
```
Dashboard → [Super-Admin] → Dashboard SA → Sidebar "Sociétés" → Page Sociétés
```

### **URL Directe (Plus Rapide)**
```
http://localhost:5173/superadmin/societes
```

---

**La page de gestion des sociétés est maintenant accessible !** 🎉


