# 🔍 Debug API Sociétés

## ✅ **CONFIGURATION ACTUELLE**

### **Endpoint API**
```
https://mombongo.asdc-rdc.org/api/Societes
```

### **Mode de Fonctionnement**
1. **Tentative de connexion à l'API réelle**
2. **Si erreur → Affichage de données de test**

---

## 🛠️ **Modifications Effectuées**

### **1. Store Sociétés (`src/store/societe.js`)**

**Ajouts :**
- ✅ Logs détaillés pour debug
- ✅ Gestion d'erreur améliorée
- ✅ **Fallback automatique** vers données de test
- ✅ Pas d'interruption de l'application

**Comportement :**
```javascript
try {
  // Appel API réel
  const response = await societeApi.getAllSocietes()
  return response.data
} catch (error) {
  // En cas d'erreur, retourner des données de test
  return [
    { id: 1, nom: 'Société Test A', ... },
    { id: 2, nom: 'Société Test B', ... }
  ]
}
```

---

### **2. Page Sociétés (`src/pages/superadmin/Societes.vue`)**

**Ajouts :**
- ✅ Message informatif au lieu d'erreur
- ✅ Détection automatique des données de test
- ✅ Pas de blocage de l'interface

---

## 🔍 **Logs de Debug**

### **Console du Navigateur (F12)**

**Si API fonctionne :**
```
🏢 Gestion des sociétés chargée
🏢 Récupération de toutes les sociétés depuis l'API
📡 URL complète: https://mombongo.asdc-rdc.org/api/Societes
🔄 Appel API: GET /api/Societes
✅ Sociétés récupérées: [...]
📊 Nombre de sociétés: X
✅ Sociétés chargées: X
```

**Si API ne fonctionne pas :**
```
🏢 Gestion des sociétés chargée
🏢 Récupération de toutes les sociétés depuis l'API
📡 URL complète: https://mombongo.asdc-rdc.org/api/Societes
🔄 Appel API: GET /api/Societes
❌ Erreur récupération sociétés: [erreur]
❌ Erreur dans fetchSocietes: [erreur]
⚠️ MODE TEST: Utilisation de données simulées
✅ Sociétés chargées: 2
⚠️ Affichage de données de test (API non disponible)
```

---

## 🚨 **Causes Possibles d'Erreur**

### **1. Endpoint n'existe pas**
```
Status: 404 Not Found
```
**Solution :** Vérifier que `/api/Societes` existe sur le serveur

### **2. Problème CORS**
```
Error: CORS policy blocked
```
**Solution :** Le proxy Vite devrait résoudre ça

### **3. Timeout**
```
Error: connect ETIMEDOUT
```
**Solution :** Le serveur API est inaccessible

### **4. Authentification requise**
```
Status: 401 Unauthorized
```
**Solution :** Vérifier le token dans les headers

---

## 🧪 **Tests à Effectuer**

### **Test 1 : Vérifier l'Endpoint**

Ouvrez un nouvel onglet et testez directement :
```
https://mombongo.asdc-rdc.org/api/Societes
```

**Résultat attendu :**
- JSON avec liste de sociétés
- Ou erreur 401 (authentification requise)

---

### **Test 2 : Console Navigateur**

1. Ouvrez la page : `http://localhost:3002/superadmin/societes`
2. Ouvrez la console (F12)
3. Regardez les logs :
   - 🟢 Si API OK : Données réelles
   - 🟡 Si API KO : Données de test

---

### **Test 3 : Network Tab**

1. F12 → Onglet "Network"
2. Rechargez la page
3. Cherchez la requête `Societes`
4. Vérifiez :
   - Status Code
   - Response
   - Headers

---

## 🔧 **Solutions selon l'Erreur**

### **Erreur 404 - Endpoint inexistant**

L'endpoint `/api/Societes` n'existe peut-être pas. Essayez :
```
/api/Sites  (au lieu de Societes)
```

Ou vérifiez la documentation de l'API Mombongo.

---

### **Erreur 401 - Non autorisé**

L'API nécessite peut-être un token d'authentification spécifique pour le Super-Admin.

**Vérifiez :**
```javascript
// Dans src/api/axios.js
headers: {
  Authorization: `Bearer ${token}`
}
```

---

### **Erreur CORS**

Si le proxy ne fonctionne pas, essayez d'appeler directement l'API :

```javascript
// Dans src/api/societe.js
const response = await axios.get('https://mombongo.asdc-rdc.org/api/Societes', {
  headers: {
    'Access-Control-Allow-Origin': '*'
  }
})
```

---

## 💡 **Mode Test Activé**

En attendant que l'API soit accessible, **2 sociétés de test** s'affichent automatiquement :

| ID | Nom | Email | Statut | Abonnement |
|----|-----|-------|--------|------------|
| 1 | Société Test A | test-a@mombongo.com | Actif | Premium |
| 2 | Société Test B | test-b@mombongo.com | Actif | Basic |

**Avantages :**
- ✅ Vous pouvez tester l'interface
- ✅ Pas de blocage
- ✅ Développement continu

---

## 📋 **Checklist de Vérification**

- [ ] API accessible : `https://mombongo.asdc-rdc.org/api/Societes`
- [ ] Endpoint retourne un JSON
- [ ] Structure de données correcte
- [ ] Authentification configurée
- [ ] CORS résolu
- [ ] Proxy Vite fonctionne

---

## 🎯 **Prochaines Actions**

1. **Vérifier la console** pour voir l'erreur exacte
2. **Tester l'endpoint** directement dans le navigateur
3. **Adapter le code** selon la structure réelle de l'API
4. **Mapper les champs** si nécessaire

---

**🔄 Rechargez la page et consultez la console (F12) pour plus de détails !**

Les données de test s'affichent en attendant que l'API soit accessible. ✅


