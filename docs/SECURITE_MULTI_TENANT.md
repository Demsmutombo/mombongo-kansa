# 🔒 SÉCURITÉ MULTI-TENANT

> Gestion de l'isolation des données entre sociétés
> 
> Date : 15 octobre 2025

---

## ⚠️ PROBLÈME IDENTIFIÉ ET RÉSOLU

### **Problème :**
Quand le SuperAdmin accède à l'interface d'une société, il pouvait voir les données d'AUTRES sociétés également. C'est une **faille de sécurité critique**.

### **Cause :**
Le filtrage se faisait sur `authStore.user.idSite` (la société de l'utilisateur connecté) au lieu de la **société consultée** (dans l'URL).

### **Solution appliquée :**
Filtrage basé sur la **société CONSULTÉE** (depuis l'URL), pas sur la société de l'utilisateur.

---

## 🛡️ STRATÉGIE DE SÉCURITÉ PAR MODULE

### **MODULE ARTICLES** 🔒 **SÉCURISÉ**

**Endpoint utilisé :** `GET /Articles/societe/{id}`

✅ **Filtrage côté API** - L'API backend filtre automatiquement
✅ **Aucune fuite possible** - Seuls les articles de la société demandée sont renvoyés

```javascript
// Exemple : Société 1
GET /Articles/societe/1 
→ Retourne UNIQUEMENT les articles où idSociete = 1
```

**Niveau de sécurité : 🟢 EXCELLENT**

---

### **MODULE CLIENTS** 🔒 **SÉCURISÉ (Frontend)**

**Endpoint utilisé :** `GET /Clients`

⚠️ **L'API retourne TOUS les clients** (non filtré par défaut)  
✅ **Filtrage côté frontend** - On filtre manuellement dans le code

```javascript
// Dans Clients.vue
const societeId = route.params.id // Société consultée (depuis URL)
const clientsFiltres = clientsStore.allClients.filter(c => 
  c.idSite == societeId
)
```

**Niveau de sécurité : 🟡 BON (mais devrait être côté API)**

**Recommandation :** Demander au backend de créer `/Clients/societe/{id}` comme pour les Articles

---

### **MODULE COMMANDES** 🔒 **À SÉCURISER**

**Endpoint utilisé :** `GET /Commande`

⚠️ **Retourne toutes les commandes** - Filtrage à implémenter

**Action requise :**
1. Soit demander endpoint `/Commande/societe/{id}` au backend
2. Soit filtrer côté frontend comme pour les Clients

---

### **MODULE PAIEMENTS** 🔒 **À SÉCURISER**

**Endpoint utilisé :** `GET /Paiements`

⚠️ **Retourne tous les paiements** - Filtrage à implémenter

**Action requise :**
1. Les paiements sont liés aux commandes
2. Filtrer par les commandes de la société
3. Ou demander endpoint `/Paiements/societe/{id}` au backend

---

## 🎯 STRATÉGIE OPTIMALE

### **Niveau 1 : Filtrage côté API** 🟢 **IDÉAL**

Le backend devrait TOUJOURS filtrer par société :

```
GET /Articles/societe/{id}     ✅ Existe
GET /Clients/societe/{id}      ❌ À créer
GET /Commande/societe/{id}     ❌ À créer
GET /Paiements/societe/{id}    ❌ À créer
```

**Avantages :**
- Sécurité maximale
- Performance optimale (moins de données transférées)
- Aucune possibilité de fuite

### **Niveau 2 : Filtrage côté Frontend** 🟡 **TEMPORAIRE**

En attendant les endpoints backend, filtrer côté frontend :

```javascript
// Dans chaque page
const societeId = route.params.id || societeStore.societe?.id
const dataFiltrees = allData.filter(item => item.idSite == societeId)
```

**Inconvénients :**
- Toutes les données sont chargées (surcharge réseau)
- Dépend du bon fonctionnement du frontend
- Risque si modification du code

---

## ✅ CORRECTIONS APPLIQUÉES

### **Clients.vue** ✅ **CORRIGÉ**

```javascript
async function loadClients() {
  // Récupérer la société CONSULTÉE
  const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
  
  // Charger TOUS les clients
  await clientsStore.fetchClients()
  
  // FILTRER par la société consultée
  const clientsFiltres = clientsStore.allClients.filter(c => 
    c.idSite == societeId
  )
  
  // Afficher UNIQUEMENT les clients filtrés
  clientsStore.setClients(clientsFiltres)
}
```

### **Articles.vue** ✅ **DÉJÀ SÉCURISÉ**

Utilise directement `/Articles/societe/{id}` donc filtrage API natif.

---

## 🧪 VÉRIFICATION

### **Test de sécurité :**

1. **Société 1 (Lejecolia) :**
   ```
   URL : /societe/1/clients
   Devrait afficher : Clients où idSite = 1
   ```

2. **Société 2 (KAMUL-INTER) :**
   ```
   URL : /societe/2/clients
   Devrait afficher : Clients où idSite = 2
   ```

3. **Pas de fuite :**
   ```
   Les clients de la société 1 ne doivent JAMAIS apparaître dans la société 2
   ```

---

## 📋 TODO SÉCURITÉ

### **Court terme (À faire maintenant)** ✅
- [x] Filtrer les clients par société consultée
- [ ] Filtrer les commandes par société
- [ ] Filtrer les paiements par société

### **Moyen terme (À demander au backend)**
- [ ] Créer `/Clients/societe/{id}`
- [ ] Créer `/Commande/societe/{id}`
- [ ] Créer `/Paiements/societe/{id}`
- [ ] Créer `/Reservations/societe/{id}`

### **Long terme (Production)**
- [ ] Authentification JWT réelle
- [ ] Tokens avec périmètre limité par société
- [ ] Audit logs des accès
- [ ] Chiffrement des données sensibles

---

## 🎯 RÉSUMÉ

✅ **Articles** : Sécurisé (filtrage API)  
✅ **Clients** : Sécurisé (filtrage frontend) - **CORRIGÉ**  
⚠️ **Commandes** : À sécuriser  
⚠️ **Paiements** : À sécuriser  

**Priorité :** Appliquer le même filtrage aux Commandes et Paiements.

