# 🔄 Architecture de Communication Multi-Tenant

## 📊 **Vue d'Ensemble de la Communication**

```
┌─────────────────────────────────────────────────────────────────┐
│                        API MOMBONGO                              │
│                  https://mombongo.asdc-rdc.org                   │
└─────────────────────────────────────────────────────────────────┘
                            ↕️ ↕️ ↕️
        ┌──────────────────────┴────────────────────────┐
        │                                                 │
        ↓                                                 ↓
┌──────────────────┐                          ┌──────────────────┐
│   SUPER-ADMIN    │                          │     SOCIÉTÉ      │
│   (Propriétaire) │                          │    (Tenant)      │
└──────────────────┘                          └──────────────────┘
        │                                                 │
        ├─ Gérer Sociétés                               ├─ Gérer Employés
        ├─ Gérer Abonnements                            ├─ Gérer Articles
        ├─ Voir Stats Globales                          ├─ Gérer Clients
        ├─ Créer/Modifier/Supprimer Sociétés            ├─ Gérer Commandes
        └─ Configurer Permissions                        └─ Gérer Paiements
```

---

## 🏗️ **1. CRÉATION D'UNE SOCIÉTÉ PAR LE SUPER-ADMIN**

### **Flux Complet :**

```
SUPER-ADMIN
    │
    ├─ 1️⃣ Remplit le formulaire de création
    │      (Nom, Email, Téléphone, Adresse, Abonnement...)
    │
    ├─ 2️⃣ Clique sur "Créer"
    │
    ↓
FRONTEND (Vue.js)
    │
    ├─ 3️⃣ Validation des champs
    │      - Nom et Email obligatoires
    │      - Format email valide
    │
    ├─ 4️⃣ Préparation des données
    │      {
    │        nom: "Société XYZ",
    │        email: "contact@xyz.com",
    │        abonnement: {
    │          type: "premium",
    │          dateDebut: "2024-10-14",
    │          duree: 12
    │        },
    │        statut: "active"
    │      }
    │
    ├─ 5️⃣ Appel API
    │      POST /api/Societes
    │
    ↓
API MOMBONGO
    │
    ├─ 6️⃣ Enregistrement en base de données
    │      - Création de la société
    │      - Attribution d'un ID unique
    │      - Configuration de l'abonnement
    │      - Création du schéma de données (si multi-DB)
    │
    ├─ 7️⃣ Retour de la réponse
    │      {
    │        id: 42,
    │        nom: "Société XYZ",
    │        ...données société...
    │      }
    │
    ↓
FRONTEND (Vue.js)
    │
    ├─ 8️⃣ Mise à jour du store Pinia
    │      - Ajoute la société à la liste
    │
    ├─ 9️⃣ Affichage de confirmation
    │      SweetAlert: "Société créée avec succès ✅"
    │
    └─ 🔟 Actualisation de la table
           La nouvelle société apparaît dans la liste
```

---

## 🔐 **2. AUTHENTIFICATION ET ISOLATION DES DONNÉES**

### **A. Connexion Super-Admin**

```javascript
// Login Super-Admin
POST /api/Utilisateurs/Authentifier
{
  login: "superadmin",
  motDePasse: "****"
}

// Réponse API
{
  idUtilisateur: 1,
  role: "superadmin",
  permissions: ["ALL"]  // Accès complet
}

// Redirection Frontend
→ /superadmin/dashboard
```

### **B. Connexion Société (Admin ou Employé)**

```javascript
// Login Société
POST /api/Utilisateurs/Authentifier
{
  login: "admin.xyz",
  motDePasse: "****"
}

// Réponse API
{
  idUtilisateur: 42,
  idSociete: 15,        // ← ID de la société
  role: "admin",
  permissions: ["manage_employees", "view_reports"]
}

// Redirection Frontend
→ /societe/15/dashboard
```

---

## 🔒 **3. ISOLATION DES DONNÉES (Multi-Tenant)**

### **Stratégie A : Base de Données Unique avec Filtrage**

```sql
-- Chaque table contient idSociete
SELECT * FROM Articles 
WHERE idSociete = 15;  -- Filtre automatique

SELECT * FROM Clients 
WHERE idSociete = 15;

SELECT * FROM Commandes 
WHERE idSociete = 15;
```

**Avantages :**
- ✅ Simple à gérer
- ✅ Coûts réduits
- ✅ Backups centralisés

**Inconvénients :**
- ⚠️ Risque de fuite de données si mauvais filtre
- ⚠️ Performance si beaucoup de sociétés

---

### **Stratégie B : Base de Données par Société**

```
API MOMBONGO
    │
    ├─ DB_Mombongo_Main (Gestion des sociétés)
    │
    ├─ DB_Societe_15 (Société XYZ)
    │   ├─ Articles
    │   ├─ Clients
    │   └─ Commandes
    │
    └─ DB_Societe_16 (Société ABC)
        ├─ Articles
        ├─ Clients
        └─ Commandes
```

**Avantages :**
- ✅ Isolation totale des données
- ✅ Meilleure performance
- ✅ Sécurité maximale

**Inconvénients :**
- ⚠️ Gestion complexe
- ⚠️ Coûts plus élevés

---

## 📡 **4. FLUX DE COMMUNICATION DÉTAILLÉ**

### **A. Super-Admin Consulte les Sociétés**

```
SUPER-ADMIN DASHBOARD
    │
    ├─ Clic sur "Sociétés"
    │
    ↓
GET /api/Societes
    │
    ├─ Header: Authorization: Bearer TOKEN_SUPERADMIN
    │
    ↓
API MOMBONGO
    │
    ├─ Vérifie le token
    ├─ Vérifie le rôle = "superadmin"
    ├─ Récupère TOUTES les sociétés
    │
    ↓
RETOUR JSON
[
  {
    id: 15,
    nom: "Société XYZ",
    email: "contact@xyz.com",
    abonnement: {
      type: "premium",
      statut: "active"
    },
    utilisateurs: 12,
    dateCreation: "2024-01-15"
  },
  {
    id: 16,
    nom: "Société ABC",
    ...
  }
]
    │
    ↓
AFFICHAGE DANS LA TABLE
```

---

### **B. Société Gère ses Données**

```
SOCIÉTÉ XYZ (ID: 15)
    │
    ├─ Login: admin.xyz
    ├─ Token contient: { idSociete: 15 }
    │
    ├─ Clic sur "Articles"
    │
    ↓
GET /api/Articles?idSociete=15
    │
    ├─ Header: Authorization: Bearer TOKEN_SOCIETE_15
    │
    ↓
API MOMBONGO
    │
    ├─ Vérifie le token
    ├─ Extrait idSociete du token
    ├─ Filtre automatique WHERE idSociete = 15
    │
    ↓
RETOUR JSON
[
  {
    id: 101,
    nom: "Article A",
    prix: 29.99,
    idSociete: 15  // ← Toujours 15
  },
  {
    id: 102,
    nom: "Article B",
    prix: 49.99,
    idSociete: 15
  }
]
    │
    ↓
AFFICHAGE UNIQUEMENT LES ARTICLES DE LA SOCIÉTÉ 15
```

---

## 🛡️ **5. SÉCURITÉ ET PERMISSIONS**

### **Middleware API (Backend)**

```javascript
// middleware/checkTenant.js
function checkTenant(req, res, next) {
  const userIdSociete = req.user.idSociete; // Du token JWT
  const requestedIdSociete = req.params.idSociete || req.query.idSociete;
  
  // Super-Admin peut accéder à toutes les sociétés
  if (req.user.role === 'superadmin') {
    return next();
  }
  
  // Société ne peut accéder qu'à ses propres données
  if (userIdSociete !== requestedIdSociete) {
    return res.status(403).json({
      error: "Accès refusé : vous ne pouvez pas accéder aux données d'une autre société"
    });
  }
  
  next();
}
```

---

### **Guard Frontend (Vue Router)**

```javascript
// src/router/index.js
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  
  // Route Super-Admin
  if (to.meta.requiresSuperAdmin) {
    if (authStore.user?.role !== 'superadmin') {
      return next('/login');
    }
  }
  
  // Route Société
  if (to.meta.requiresSociete) {
    const routeSocieteId = to.params.id;
    const userSocieteId = authStore.user?.idSociete;
    
    // Vérifier que l'utilisateur accède à SA société
    if (routeSocieteId !== userSocieteId.toString()) {
      return next(`/societe/${userSocieteId}/dashboard`);
    }
  }
  
  next();
});
```

---

## 📊 **6. GESTION DES ABONNEMENTS**

### **Super-Admin Gère l'Abonnement d'une Société**

```
SUPER-ADMIN
    │
    ├─ Accède à "Abonnements"
    ├─ Sélectionne "Société XYZ (ID: 15)"
    ├─ Modifie l'abonnement:
    │   - Type: Premium → Enterprise
    │   - Durée: +6 mois
    │
    ↓
PUT /api/Societes/15/abonnement
{
  type: "enterprise",
  dateDebut: "2024-10-14",
  duree: 18
}
    │
    ↓
API MOMBONGO
    │
    ├─ Met à jour l'abonnement
    ├─ Notifie la société par email
    ├─ Active les nouvelles fonctionnalités
    │
    ↓
SOCIÉTÉ XYZ
    │
    ├─ Reçoit notification par email
    ├─ Nouvelles fonctionnalités disponibles
    └─ Lors de la prochaine connexion:
          - Interface mise à jour
          - Nouvelles permissions activées
```

---

## 🔄 **7. SYNCHRONISATION EN TEMPS RÉEL**

### **Option A : Polling (Simple)**

```javascript
// Frontend Société
setInterval(() => {
  // Vérifie les mises à jour toutes les 30s
  axios.get('/api/Societes/15/status')
    .then(response => {
      if (response.data.abonnement !== currentAbonnement) {
        // Recharger l'interface
        window.location.reload();
      }
    });
}, 30000);
```

### **Option B : WebSocket (Avancé)**

```javascript
// Backend
io.to(`societe_15`).emit('abonnement_updated', {
  type: 'enterprise',
  features: ['advanced_reports', 'api_access']
});

// Frontend Société
socket.on('abonnement_updated', (data) => {
  Swal.fire({
    title: 'Abonnement mis à jour!',
    text: `Votre abonnement a été upgradé vers ${data.type}`,
    icon: 'success'
  });
  // Recharger les permissions
  store.dispatch('refreshPermissions');
});
```

---

## 📈 **8. STATISTIQUES ET RAPPORTS**

### **Super-Admin Voit les Stats Globales**

```javascript
// GET /api/Statistiques/global
{
  totalSocietes: 42,
  societesActives: 38,
  totalUtilisateurs: 456,
  revenusMensuels: 12450,
  
  parSociete: [
    {
      id: 15,
      nom: "Société XYZ",
      utilisateurs: 12,
      revenu: 79,  // Abonnement Premium
      activite: {
        articles: 245,
        clients: 89,
        commandes: 567
      }
    },
    ...
  ]
}
```

### **Société Voit Uniquement SES Stats**

```javascript
// GET /api/Statistiques/societe/15
{
  societe: {
    id: 15,
    nom: "Société XYZ"
  },
  articles: 245,
  clients: 89,
  commandes: 567,
  revenusTotal: 45678.90,
  
  // PAS D'ACCÈS aux données d'autres sociétés
}
```

---

## 🎯 **RÉSUMÉ : QUI VOIT QUOI ?**

| Acteur | Données Accessibles | Permissions |
|--------|---------------------|-------------|
| **Super-Admin** | ✅ Toutes les sociétés<br>✅ Tous les utilisateurs<br>✅ Toutes les stats | • Créer/Modifier/Supprimer sociétés<br>• Gérer abonnements<br>• Voir stats globales<br>• Configurer permissions |
| **Admin Société** | ✅ SA société uniquement<br>✅ Ses employés<br>✅ Ses données métier | • Gérer employés<br>• Gérer articles/clients/commandes<br>• Voir stats société<br>• Configurer paramètres |
| **Employé Société** | ✅ SA société uniquement<br>⚠️ Selon permissions | • Gérer articles (si autorisé)<br>• Gérer clients (si autorisé)<br>• Pas d'accès admin |

---

## 🔐 **CONCLUSION**

La communication se fait via **l'API Mombongo** qui joue le rôle de **contrôleur central** :

1. **Super-Admin** ↔️ API : Accès complet, gestion des sociétés
2. **Société** ↔️ API : Accès filtré par `idSociete`, isolation des données
3. **Sécurité** : JWT + Middleware vérifient les permissions à chaque requête
4. **Isolation** : Chaque société ne voit QUE ses propres données

---

**Cette architecture garantit la sécurité et l'isolation des données tout en permettant au Super-Admin de gérer efficacement toutes les sociétés !** 🎉

