# 🧪 GUIDE DE TEST RAPIDE

## 🎯 PROCÉDURE DE TEST COMPLÈTE

### **ÉTAPE 1 : Redémarrer proprement**

```
1. Fermez TOUS les onglets du navigateur de l'application
2. Effacez le cache (Ctrl+Shift+Delete)
3. Ouvrez un NOUVEL onglet
4. Allez sur : http://localhost:3002/
```

---

### **ÉTAPE 2 : Connexion**

```
URL : http://localhost:3002/login

Connectez-vous avec vos identifiants SuperAdmin
→ Redirection automatique vers /superadmin/societes
```

---

### **ÉTAPE 3 : Vérifier la liste des sociétés**

```
Dans la console (F12), vous devriez voir :
🏢 Gestion des sociétés chargée
🔄 Chargement des sociétés...
✅ Sociétés dans la page: [...]

Dans l'interface :
→ Liste des sociétés visible
→ Chaque société a 3 boutons : 🟢 📝 🗑️
```

**AVANT de cliquer sur "Accéder" :**

Dans la console, tapez :
```javascript
// Copier-coller dans la console
console.table(document.querySelector('tbody').textContent)
```

Ou simplement **cliquez sur une société** et regardez dans la console :
```
🔍 Accès à la société: {id: "1", nom: "Lejecolia", ...}
📍 ID disponibles: {id: "1", idSociete: undefined}
```

**Copiez-moi ces messages !**

---

### **ÉTAPE 4 : Accéder à la société**

```
1. Clic sur le bouton VERT 🟢 de "Lejecolia"
2. Dans la console, vous devriez voir :
   🔍 Accès à la société: {...}
   📍 ID disponibles: {...}
   ✅ Redirection vers société ID: 1
3. Popup de confirmation
4. Clic "Accéder"
5. Vérifier l'URL dans le navigateur
```

**L'URL devrait être :** `http://localhost:3002/societe/1/dashboard`

**PAS :** `http://localhost:3002/societe/undefined/dashboard`

---

### **SI L'URL EST "undefined" :**

Cela signifie que `societe.id` est `undefined`. Causes possibles :

1. Les sociétés sont mal chargées
2. Le fallback des données réelles a un problème
3. L'API ne renvoie pas `idSociete`

**Dans ce cas, dans la console tapez :**

```javascript
// Vérifier les sociétés chargées
console.log('Sociétés:', JSON.stringify(document.querySelectorAll('tbody tr')))
```

---

## 🔧 SOLUTION TEMPORAIRE

Si le problème persiste, utilisez le **bouton "Charger Données Test"** :

```
1. Sur la page Sociétés
2. Si aucune société n'est visible
3. Clic "Charger Données Test"
4. Les vraies sociétés de votre BDD seront chargées
5. Puis clic sur le bouton VERT 🟢
```

---

## 💬 CE DONT J'AI BESOIN

**Copiez-moi ces logs exactement :**

1. **Avant de cliquer sur "Accéder"** (dans la console F12)
2. **Après avoir cliqué sur "Accéder"** (tous les messages)
3. **L'URL finale** dans la barre d'adresse

Comme ça je pourrai corriger précisément ! 🎯

