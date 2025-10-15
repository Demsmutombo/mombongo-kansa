# 🗺️ GUIDE DE NAVIGATION SUPERADMIN → SOCIÉTÉ

> Comment naviguer entre votre interface SuperAdmin et les interfaces des sociétés clientes

---

## 🎯 VUE D'ENSEMBLE DU FLUX

```
┌─────────────────────────────────────────────────────────────────┐
│                    🔐 PAGE DE CONNEXION                         │
│                    /login (Login.vue)                            │
│                                                                   │
│  • Saisir email et mot de passe                                 │
│  • L'API identifie automatiquement votre rôle                   │
│                                                                   │
└───────────────────┬─────────────────────────────────────────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼                     ▼
┌──────────────────┐   ┌──────────────────────────────┐
│  SUPERADMIN      │   │  ADMIN/EMPLOYÉ SOCIÉTÉ       │
│  (Vous)          │   │  (Utilisateurs des sociétés) │
└──────────────────┘   └──────────────────────────────┘
         │                     │
         ▼                     ▼
┌──────────────────┐   ┌──────────────────────────────┐
│ /superadmin/     │   │ /societe/{id}/               │
│  societes        │   │  dashboard                   │
└──────────────────┘   └──────────────────────────────┘
```

---

## 🚀 FLUX COMPLET DE NAVIGATION

### **ÉTAPE 1 : Connexion**

```
URL : /login
Page : src/pages/auth/Login.vue
```

**Actions :**
1. Saisir votre email et mot de passe
2. Clic sur "Se connecter"
3. L'API vérifie vos identifiants
4. Redirection automatique selon votre rôle

**Résultat :**
- Si SuperAdmin → `/superadmin/societes`
- Si Admin société → `/societe/{id}/dashboard`
- Si Employé → `/societe/{id}/dashboard` (avec droits limités)

---

### **ÉTAPE 2 : Interface SuperAdmin**

```
URL : /superadmin/societes
Page : src/pages/superadmin/Societes.vue
Layout : src/layouts/SuperAdminLayout.vue
```

**Interface disponible :**

```
┌─────────────────────────────────────────────────────────┐
│  🏢 GESTION DES SOCIÉTÉS                                │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  Société          Abonnement    Statut    Actions        │
│  ───────────────────────────────────────────────────    │
│  🏢 Lejecolia     Premium      ✅ Actif   🟢 📝 🗑️     │
│  🏢 KAMUL-INTER   Basic        ✅ Actif   🟢 📝 🗑️     │
│                                                           │
│  Légende :                                                │
│  🟢 = Accéder à l'interface                              │
│  📝 = Modifier                                            │
│  🗑️ = Supprimer                                          │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

**Boutons d'action :**

| Icône | Action | Fonction | Ce qui se passe |
|-------|--------|----------|-----------------|
| 🟢 `login` | **Accéder** | `accederSociete(societe)` | ✅ **NOUVEAU** - Accède à l'interface de la société |
| 📝 `edit` | Modifier | `editSociete(societe)` | Ouvre le modal de modification |
| 🗑️ `delete` | Supprimer | `deleteSociete(societe)` | Supprime la société après confirmation |

---

### **ÉTAPE 3 : Accéder à l'interface d'une société**

**Action à faire :**
1. Dans la page **Sociétés**, cliquez sur le bouton **🟢 vert** (icône `login`) d'une société
2. Une popup de confirmation apparaît

**Popup de confirmation :**
```
┌──────────────────────────────────────────┐
│  ℹ️  Accéder à l'interface de Lejecolia │
│                                           │
│  Vous allez accéder à l'espace de        │
│  gestion de Lejecolia.                   │
│                                           │
│  Vous pourrez voir et gérer les          │
│  articles, clients, commandes et         │
│  paiements de cette société.             │
│                                           │
│  [ Annuler ]      [ 🟢 Accéder ]         │
└──────────────────────────────────────────┘
```

3. Cliquez sur **"Accéder"**

**Ce qui se passe :**
- ✅ La société est sauvegardée dans le store
- ✅ Redirection vers `/societe/{id}/dashboard`
- ✅ Message de confirmation : "Vous êtes maintenant dans l'interface de Lejecolia"

---

### **ÉTAPE 4 : Interface Société (Vue SuperAdmin)**

```
URL : /societe/1/dashboard
Page : src/pages/societe/Dashboard.vue
Layout : src/layouts/SocieteLayout.vue
```

**Interface disponible :**

```
┌─────────────────────────────────────────────────────────┐
│  Sidebar                    Navbar                       │
├──────────┬──────────────────────────────────────────────┤
│          │  📊 SOCIÉTÉ : Lejecolia                      │
│ 🏠 Logo  │                                               │
│          │  🔙 Retour SuperAdmin  👤 Votre nom          │
│ ⚠️ Mode  │                                               │
│ SuperAdmin├──────────────────────────────────────────────┤
│          │                                               │
│ Menu :   │  📋 DASHBOARD                                │
│ ━━━━━━   │                                               │
│ Dashboard│  [Contenu du dashboard de la société]        │
│ Articles │                                               │
│ Clients  │                                               │
│ Commandes│                                               │
│ Paiements│                                               │
│ Employés │                                               │
│          │                                               │
└──────────┴──────────────────────────────────────────────┘
```

**Indicateurs visuels SuperAdmin :**

1. **Badge "Mode SuperAdmin"** 🟡
   - Visible dans la sidebar
   - Couleur orange/jaune
   - Icône admin

2. **Bouton "Retour SuperAdmin"** 🔙
   - Visible en haut à droite dans la navbar
   - Permet de revenir à `/superadmin/societes`
   - Visible **UNIQUEMENT** pour les SuperAdmin

---

### **ÉTAPE 5 : Navigation dans l'interface Société**

**Menu disponible :**

| Page | URL | Module | Statut |
|------|-----|--------|--------|
| Dashboard | `/societe/{id}/dashboard` | Vue d'ensemble | ✅ Accessible |
| Articles | `/societe/{id}/articles` | Gestion produits | ✅ **COMPLET** |
| Clients | `/societe/{id}/clients` | Gestion clientèle | ✅ **COMPLET** |
| Commandes | `/societe/{id}/commandes` | Gestion commandes | ✅ **COMPLET** |
| Paiements | `/societe/{id}/paiements` | Gestion règlements | ✅ **COMPLET** |
| Employés | `/societe/{id}/employes` | Gestion RH | ⚠️ Page existe |

**Ce que vous pouvez faire :**
- ✅ Voir tous les articles de la société
- ✅ Créer, modifier, supprimer des articles
- ✅ Gérer les clients
- ✅ Consulter les commandes
- ✅ Suivre les paiements
- ✅ **TOUT est filtré automatiquement** par la société consultée

---

### **ÉTAPE 6 : Retour à l'interface SuperAdmin**

**2 méthodes pour revenir :**

**Méthode 1 : Bouton "Retour SuperAdmin"** ⭐ **RECOMMANDÉ**
- Visible en haut à droite dans la navbar
- Clic sur **"Retour SuperAdmin"**
- Redirection immédiate vers `/superadmin/societes`

**Méthode 2 : Navigation manuelle**
- Cliquez sur le logo Mombongo dans la sidebar SuperAdmin
- Ou utilisez le menu SuperAdmin

---

## 🎨 APERÇU VISUEL DES BOUTONS

### **Page SuperAdmin → Sociétés**

```
╔═══════════════════════════════════════════════════════╗
║  Société      Abonnement   Statut      Actions        ║
╠═══════════════════════════════════════════════════════╣
║  Lejecolia    Premium      ✅ Actif    🟢 📝 🗑️      ║
║                                                        ║
║  Boutons :                                             ║
║  🟢 Vert   → Accéder à l'interface (NOUVEAU !)        ║
║  📝 Bleu   → Modifier la société                      ║
║  🗑️ Rouge  → Supprimer la société                     ║
╚═══════════════════════════════════════════════════════╝
```

### **Interface Société (quand SuperAdmin connecté)**

```
╔════════════════════════════════════════════════════════╗
║  Navbar SuperAdmin                                     ║
╠════════════════════════════════════════════════════════╣
║                                                         ║
║  Lejecolia  >  Dashboard                               ║
║                                                         ║
║          [🔙 Retour SuperAdmin]  👤 Votre nom          ║
║                                                         ║
╚════════════════════════════════════════════════════════╝
```

---

## 💡 FONCTIONNEMENT TECHNIQUE

### **Code de la fonction `accederSociete` :**

```javascript
function accederSociete(societe) {
  // 1. Confirmation avec SweetAlert2
  Swal.fire({
    title: 'Accéder à l\'interface de ' + societe.nom,
    html: `Vous allez accéder à l'espace de <strong>${societe.nom}</strong>`,
    icon: 'info',
    showCancelButton: true,
    confirmButtonText: 'Accéder',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      // 2. Sauvegarder la société dans le store Pinia
      societeStore.setSociete(societe)
      
      // 3. Redirection vers le dashboard de la société
      router.push(`/societe/${societe.id}/dashboard`)
      
      // 4. Message de confirmation
      Swal.fire({
        title: 'Connecté !',
        html: `Interface de <strong>${societe.nom}</strong>`,
        icon: 'success',
        timer: 2000
      })
    }
  })
}
```

### **Vérification de sécurité :**

Dans `SocieteLayout.vue` :
```javascript
// Badge visible uniquement si SuperAdmin
<div v-if="isSuperAdmin" class="text-center mt-2">
  <span class="badge bg-gradient-warning">
    Mode SuperAdmin
  </span>
</div>

// Bouton retour visible uniquement si SuperAdmin
<li class="nav-item" v-if="isSuperAdmin">
  <router-link to="/superadmin/societes">
    Retour SuperAdmin
  </router-link>
</li>
```

---

## 📝 RÉSUMÉ DES FICHIERS MODIFIÉS

| Fichier | Modification | Raison |
|---------|-------------|--------|
| `src/pages/superadmin/Societes.vue` | ✅ Ajout bouton "Accéder" | Permettre navigation vers société |
| `src/pages/superadmin/Societes.vue` | ✅ Fonction `accederSociete()` | Logique de navigation |
| `src/layouts/SocieteLayout.vue` | ✅ Bouton "Retour SuperAdmin" | Permettre retour interface admin |
| `src/layouts/SocieteLayout.vue` | ✅ Badge "Mode SuperAdmin" | Indicateur visuel |
| `src/layouts/SocieteLayout.vue` | ✅ Computed `isSuperAdmin` | Vérification du rôle |

---

## 🧪 TEST - PROCÉDURE COMPLÈTE

### **Scénario de test :**

1. **Connexion SuperAdmin**
   ```
   - Aller sur : http://localhost:5173/login
   - Email : votre@email.com
   - Mot de passe : ********
   - Clic "Se connecter"
   → Vous êtes redirigé vers /superadmin/societes
   ```

2. **Voir la liste des sociétés**
   ```
   - Vous voyez : Lejecolia, KAMUL-INTER, etc.
   - 3 boutons par société : 🟢 📝 🗑️
   ```

3. **Accéder à l'interface de Lejecolia**
   ```
   - Clic sur le bouton VERT 🟢 de "Lejecolia"
   - Popup : "Accéder à l'interface de Lejecolia"
   - Clic "Accéder"
   → Redirection vers /societe/1/dashboard
   ```

4. **Vous êtes maintenant dans l'interface de Lejecolia**
   ```
   - Sidebar : Logo + "Lejecolia" + Badge "Mode SuperAdmin"
   - Navbar : Bouton "Retour SuperAdmin" visible
   - Menu : Dashboard, Articles, Clients, Commandes, Paiements, Employés
   ```

5. **Navigation dans les modules**
   ```
   - Clic "Articles" → Voir les articles de Lejecolia
   - Clic "Clients" → Voir les clients de Lejecolia
   - Clic "Commandes" → Voir les commandes de Lejecolia
   - Clic "Paiements" → Voir les paiements de Lejecolia
   ```

6. **Retour à l'interface SuperAdmin**
   ```
   - Clic sur "Retour SuperAdmin" (en haut à droite)
   → Retour immédiat à /superadmin/societes
   ```

7. **Accéder à une autre société**
   ```
   - Clic sur le bouton VERT 🟢 de "KAMUL-INTER"
   → Vous êtes maintenant dans l'interface de KAMUL-INTER
   → Toutes les données affichées sont celles de KAMUL-INTER
   ```

---

## 🔐 SÉCURITÉ ET PERMISSIONS

### **Contrôles d'accès :**

1. **Router Guard** (déjà en place)
   ```javascript
   // Vérification automatique dans src/router/index.js
   if (to.meta.requiresSuperAdmin) {
     // Seuls les SuperAdmin peuvent accéder
   }
   ```

2. **Filtrage automatique des données**
   ```javascript
   // Dans chaque store (articles, clients, etc.)
   const societeId = authStore.user?.idSite
   await articlesApi.getArticlesBySociete(societeId)
   ```

3. **Badge visuel "Mode SuperAdmin"**
   - Visible uniquement si `user.role === 'superadmin'`
   - Rappel permanent que vous êtes en mode SuperAdmin

4. **Bouton "Retour SuperAdmin"**
   - Visible uniquement pour les SuperAdmin
   - Caché pour les admins/employés normaux

---

## 🎯 AVANTAGES DE CETTE APPROCHE

✅ **Navigation facile** - Un simple clic pour accéder
✅ **Indicateurs visuels** - Badge "Mode SuperAdmin" toujours visible
✅ **Retour rapide** - Bouton dédié dans la navbar
✅ **Séparation claire** - Chaque société a son espace dédié
✅ **Données isolées** - Pas de mélange entre sociétés
✅ **Multi-société** - Vous pouvez naviguer entre plusieurs sociétés
✅ **Sécurité** - Guards et vérifications automatiques

---

## 📊 SCHÉMA DE NAVIGATION COMPLET

```
┌─────────────────────────────────────────────────────────────┐
│                     CONNEXION (/login)                      │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────┐
        │   Rôle : SUPERADMIN ?        │
        └─────┬──────────────────┬─────┘
              │ OUI              │ NON
              ▼                  ▼
    ┌─────────────────┐   ┌──────────────────┐
    │  /superadmin/   │   │  /societe/{id}/  │
    │   societes      │   │   dashboard      │
    └────────┬────────┘   └──────────────────┘
             │
             │ Clic bouton "Accéder" 🟢
             │
             ▼
    ┌─────────────────────────────────┐
    │  /societe/{id}/dashboard        │
    │                                  │
    │  ┌─────────────────────────┐   │
    │  │  🔙 Retour SuperAdmin   │   │
    │  └─────────────────────────┘   │
    │                                  │
    │  📋 Menu :                      │
    │  • Dashboard                    │
    │  • Articles    ✅ COMPLET       │
    │  • Clients     ✅ COMPLET       │
    │  • Commandes   ✅ COMPLET       │
    │  • Paiements   ✅ COMPLET       │
    │  • Employés                     │
    │                                  │
    └──────────┬──────────────────────┘
               │
               │ Clic "Retour SuperAdmin"
               │
               ▼
    ┌─────────────────┐
    │  /superadmin/   │
    │   societes      │
    └─────────────────┘
```

---

## 🚀 PRÊT À TESTER !

### **Commandes pour démarrer :**

```bash
# 1. Lancer l'application
npm run dev

# 2. Ouvrir dans le navigateur
# http://localhost:5173

# 3. Se connecter avec vos identifiants SuperAdmin

# 4. Vous verrez la page Sociétés avec le nouveau bouton vert 🟢
```

---

## 📌 NOTES IMPORTANTES

### ✅ **Ce qui fonctionne maintenant :**

- Navigation SuperAdmin → Société
- Badge "Mode SuperAdmin" dans l'interface société
- Bouton "Retour SuperAdmin"
- Filtrage automatique des données par société
- Isolation complète des données

### ⚠️ **À savoir :**

- Le **bouton vert "Accéder"** est maintenant le **premier bouton** dans les actions
- Le **badge "Mode SuperAdmin"** apparaît sous le logo dans la sidebar
- Le **bouton "Retour SuperAdmin"** est en haut à droite dans la navbar
- Toutes les **données sont filtrées** automatiquement par société

---

**🎉 Vous pouvez maintenant naviguer librement entre votre interface SuperAdmin et les interfaces de vos sociétés clientes !** 

Voulez-vous tester ou avez-vous d'autres questions ? 🚀
