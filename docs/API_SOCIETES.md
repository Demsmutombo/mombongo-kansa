# 🏢 API Sociétés - Documentation

## 📡 **Endpoint Principal**

```
GET https://mombongo.asdc-rdc.org/api/Societes
```

---

## ✅ **Configuration Actuelle**

### **1. API Axios (`src/api/axios.js`)**
```javascript
baseURL: 'https://mombongo.asdc-rdc.org'
```

### **2. Proxy Vite (`vite.config.js`)**
```javascript
proxy: {
  '/api': {
    target: 'https://mombongo.asdc-rdc.org',
    changeOrigin: true,
    secure: false
  }
}
```

### **3. Appel dans le Code**
```javascript
axios.get('/api/Societes')
// → https://mombongo.asdc-rdc.org/api/Societes
```

---

## 📊 **Structure de Données Attendue**

### **Réponse API (Array)**
```json
[
  {
    "idSociete": "1",
    "nomSociete": "Société XYZ",
    "emailSociete": "contact@xyz.com",
    "telephoneSociete": "+243 XXX XXX XXX",
    "adresseSociete": "Kinshasa, RDC",
    "logoSociete": "https://...",
    "couleurSociete": "#17a2b8",
    "statutSociete": true,
    "dateCreation": "2024-01-01T00:00:00",
    "dateModification": "2024-01-15T00:00:00",
    "typeAbonnement": "premium",
    "dateDebutAbonnement": "2024-01-01T00:00:00",
    "dateFinAbonnement": "2024-12-31T00:00:00"
  },
  ...
]
```

---

## 🔄 **Mapping des Données**

### **API → Frontend**

| Champ API | Champ Frontend | Type |
|-----------|----------------|------|
| `idSociete` | `id` | String/Number |
| `nomSociete` | `nom` | String |
| `emailSociete` | `email` | String |
| `telephoneSociete` | `telephone` | String |
| `adresseSociete` | `adresse` | String |
| `logoSociete` | `logo` | String (URL) |
| `couleurSociete` | `couleur` | String (hex) |
| `statutSociete` | `statut` | Boolean → 'active'/'inactive' |
| `typeAbonnement` | `abonnement.type` | String |
| `dateDebutAbonnement` | `abonnement.dateDebut` | Date |
| `dateFinAbonnement` | `abonnement.dateFin` | Date |

---

## 🛠️ **Flux de Chargement**

```
1. Page Societes.vue monte
   ↓
2. onMounted() → loadSocietes()
   ↓
3. societeStore.fetchSocietes()
   ↓
4. societeApi.getAllSocietes()
   ↓
5. axios.get('/api/Societes')
   ↓
6. Proxy Vite → https://mombongo.asdc-rdc.org/api/Societes
   ↓
7. Réponse API (JSON)
   ↓
8. Store met à jour societes.value
   ↓
9. DataTable affiche les données
```

---

## 🎯 **Affichage dans le Tableau**

### **Colonnes Configurées**

```javascript
const columns = [
  { key: 'societe', label: 'Société', class: '' },
  { key: 'abonnement', label: 'Abonnement', class: 'ps-2' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'utilisateurs', label: 'Utilisateurs', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]
```

### **Slots Personnalisés**

**1. Colonne Société :**
```vue
<template #societe="{ item }">
  <div class="d-flex">
    <img :src="item.logo || placeholder" class="avatar">
    <div>
      <h6>{{ item.nom }}</h6>
      <p>{{ item.email }}</p>
    </div>
  </div>
</template>
```

**2. Colonne Statut :**
```vue
<template #statut="{ item }">
  <span class="badge" :class="item.statut === 'active' ? 'bg-success' : 'bg-secondary'">
    {{ item.statut === 'active' ? 'Actif' : 'Inactif' }}
  </span>
</template>
```

**3. Colonne Actions :**
```vue
<template #actions="{ item }">
  <button @click="editSociete(item)">✏️</button>
  <button @click="deleteSociete(item)">🗑️</button>
</template>
```

---

## 🔍 **Gestion des Erreurs**

### **Erreur de Connexion**
```javascript
catch (error) {
  Swal.fire({
    title: 'Erreur',
    text: 'Impossible de charger les sociétés',
    icon: 'error',
    confirmButtonText: 'Réessayer'
  })
}
```

### **Aucune Donnée**
```javascript
if (societes.length === 0) {
  // DataTable affiche automatiquement
  // "Aucune donnée disponible"
}
```

---

## 🧪 **Tests**

### **Test 1 : Chargement Réussi**
```
✅ Console : "🏢 Récupération de toutes les sociétés depuis l'API"
✅ Console : "✅ Sociétés récupérées: [...]"
✅ Console : "📊 Nombre de sociétés: X"
✅ Table : Affiche les sociétés
```

### **Test 2 : Erreur API**
```
❌ Console : "❌ Erreur récupération sociétés"
❌ SweetAlert : "Impossible de charger les sociétés"
❌ Bouton : "Réessayer"
```

### **Test 3 : Aucune Société**
```
✅ Console : "📊 Nombre de sociétés: 0"
✅ Table : "Aucune donnée disponible"
```

---

## 🔧 **Commandes de Debug**

### **Dans la Console du Navigateur (F12)**

```javascript
// Voir les sociétés chargées
console.log(societes.value)

// Recharger manuellement
await loadSocietes()

// Voir le store
import { useSocieteStore } from '@/store/societe'
const store = useSocieteStore()
console.log(store.allSocietes)
```

---

## 📝 **Exemple de Réponse API**

```json
[
  {
    "idSociete": "1",
    "nomSociete": "Mombongo SARL",
    "emailSociete": "contact@mombongo.com",
    "telephoneSociete": "+243 123 456 789",
    "adresseSociete": "Kinshasa, RDC",
    "logoSociete": null,
    "couleurSociete": "#17a2b8",
    "statutSociete": true,
    "typeAbonnement": "premium",
    "dateCreation": "2024-01-01T00:00:00",
    "nombreUtilisateurs": 5
  }
]
```

---

## 🚀 **Prochaines Étapes**

1. ✅ Chargement dynamique configuré
2. ⏳ Tester l'affichage
3. ⏳ Adapter le mapping si nécessaire
4. ⏳ Implémenter la création/modification/suppression

---

## 🔗 **Endpoints Complets**

| Action | Méthode | Endpoint |
|--------|---------|----------|
| **Lister** | GET | `/api/Societes` |
| Créer | POST | `/api/Societes` |
| Récupérer | GET | `/api/Societes/{id}` |
| Modifier | PUT | `/api/Societes/{id}` |
| Supprimer | DELETE | `/api/Societes/{id}` |

---

**🎉 L'affichage dynamique est maintenant configuré !**

**Testez en rechargeant la page : http://localhost:3002**


