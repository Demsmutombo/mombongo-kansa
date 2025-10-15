# 🎯 Afficher les Sociétés Réelles - Guide Complet

## ✅ **TOUT EST PRÊT !**

Le code est **100% configuré** pour afficher vos sociétés réelles depuis l'API.

---

## 🔄 **COMMENT AFFICHER VOS SOCIÉTÉS**

### **Méthode 1 : Bouton "Recharger API"**

1. Sur la page de gestion des sociétés
2. En haut à droite, cliquez sur **"Recharger API"** 🔄
3. Le système tentera de nouveau de se connecter à l'API
4. Si succès → Vos sociétés s'affichent !

---

### **Méthode 2 : Rechargement de Page**

1. Appuyez sur **Ctrl+R** ou **F5**
2. La page recharge et tente automatiquement de récupérer les sociétés

---

### **Méthode 3 : Console du Navigateur**

1. Ouvrez la console (F12)
2. Tapez et exécutez :
   ```javascript
   fetch('https://mombongo.asdc-rdc.org/api/Societes')
     .then(r => r.json())
     .then(d => console.table(d))
   ```
3. Si vous voyez les sociétés → L'API fonctionne
4. Rechargez l'application

---

## 🚨 **SI L'API NE RÉPOND TOUJOURS PAS**

### **Causes Possibles**

| Problème | Solution |
|----------|----------|
| **Serveur hors ligne** | Attendre que le serveur redémarre |
| **Certificat SSL** | Vérifier https://mombongo.asdc-rdc.org |
| **Pare-feu/Antivirus** | Autoriser la connexion |
| **VPN actif** | Désactiver temporairement le VPN |
| **Problème réseau** | Vérifier votre connexion internet |

---

### **Test Simple**

Ouvrez un nouvel onglet et allez sur :
```
https://mombongo.asdc-rdc.org
```

**Résultat :**
- ✅ Site s'affiche → Le serveur est en ligne
- ❌ Timeout → Le serveur est hors ligne

---

## 🎯 **CHECKLIST DE VÉRIFICATION**

### **Dans la Console (F12 → Console)**

Cherchez ces messages et **copiez-les** :

```
📡 Requête API: GET /api/Societes
[?] Quel message apparaît ici ?

❌ Erreur API: [?]
[?] Quelle est l'erreur exacte ?

⏱️ Timeout ?
🌐 Erreur réseau ?
🔐 Token invalide ?
🔍 Endpoint non trouvé ?
```

---

### **Dans l'Onglet Network (F12 → Network)**

1. Rechargez la page
2. Cherchez la ligne **"Societes"**
3. Cliquez dessus
4. Regardez :
   - **Status :** [?] (200, 401, 404, 500, failed?)
   - **Type :** [?] (xhr, fetch?)
   - **Time :** [?] (combien de temps avant timeout?)

---

## 💡 **SOLUTIONS ALTERNATIVES**

### **Si le Timeout Persiste**

**Option 1 : Augmenter encore le Timeout**

Dans `src/api/axios.js`, changez :
```javascript
timeout: 60000  →  timeout: 120000  // 2 minutes
```

**Option 2 : Désactiver le Timeout**

```javascript
timeout: 0  // Pas de timeout
```

---

### **Si Problème CORS**

Ajoutez dans `vite.config.js` :
```javascript
server: {
  proxy: {
    '/api': {
      target: 'https://mombongo.asdc-rdc.org',
      changeOrigin: true,
      secure: false,
      rewrite: (path) => path.replace(/^\/api/, '/api')
    }
  }
}
```

---

## 🧪 **TESTER L'API MANUELLEMENT**

### **Avec Fetch (Console Navigateur)**

```javascript
// Test basique
fetch('https://mombongo.asdc-rdc.org/api/Societes')
  .then(r => {
    console.log('✅ Status:', r.status);
    return r.json();
  })
  .then(d => {
    console.log('✅ Données:', d);
    console.log('📊 Nombre:', d.length);
    console.table(d);
  })
  .catch(e => {
    console.error('❌ Erreur:', e);
  })
```

### **Avec Token (si nécessaire)**

```javascript
const token = localStorage.getItem('mombongo_auth_token');

fetch('https://mombongo.asdc-rdc.org/api/Societes', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
  .then(r => r.json())
  .then(d => console.table(d))
  .catch(e => console.error(e))
```

---

## 📞 **INFORMATIONS DONT J'AI BESOIN**

Pour vous aider davantage, **copiez-collez les réponses** :

### **Question 1 : Status de l'API**
```
Allez sur : https://mombongo.asdc-rdc.org/api/Societes
Résultat : [?]
```

### **Question 2 : Logs de la Console**
```
F12 → Console
Message d'erreur complet : [?]
```

### **Question 3 : Network Tab**
```
F12 → Network → Societes
Status : [?]
Response : [?]
```

### **Question 4 : Test Fetch**
```
Résultat du test fetch dans la console : [?]
```

---

## 🚀 **EN ATTENDANT**

Vous pouvez continuer à travailler avec les données de test :

1. **Cliquez sur "Charger Données Test"**
2. **Testez toutes les fonctionnalités** :
   - Créer une société
   - Modifier une société
   - Supprimer une société
   - Formulaire complet

3. **Développez les autres pages** :
   - Dashboard Super-Admin
   - Abonnements
   - Statistiques

---

## 🎯 **OBJECTIF**

Faire afficher **"Lejecolia"** et vos autres sociétés réelles depuis la BDD !

**Pour ça, j'ai besoin de savoir pourquoi l'API ne répond pas.**

**Ouvrez la console (F12) et partagez-moi les messages d'erreur !** 🔍


