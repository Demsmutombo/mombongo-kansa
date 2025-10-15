# 🧪 Guide de Test de l'API Sociétés

## 🎯 **Objectif**

Récupérer les vraies sociétés depuis votre base de données via l'API Mombongo.

---

## 📋 **ÉTAPES DE DIAGNOSTIC**

### **Étape 1 : Tester l'Endpoint Directement**

1. **Ouvrez un nouvel onglet** dans votre navigateur
2. **Allez sur** :
   ```
   https://mombongo.asdc-rdc.org/api/Societes
   ```
3. **Notez le résultat** :
   - ✅ Si vous voyez du JSON → L'endpoint fonctionne
   - ❌ Si erreur 404 → L'endpoint n'existe pas
   - ❌ Si erreur 401 → Authentification requise
   - ❌ Si timeout → Serveur inaccessible

---

### **Étape 2 : Utiliser l'Outil de Test**

1. **Ouvrez le fichier** :
   ```
   test-api-societes.html
   ```
2. **Double-cliquez** pour l'ouvrir dans le navigateur
3. **Cliquez sur** "Tester GET /api/Societes"
4. **Regardez les résultats** :
   - Status code
   - Données JSON
   - Structure des champs

---

### **Étape 3 : Tester avec Authentification**

Si l'API nécessite un token :

1. **Connectez-vous d'abord** dans l'application (`http://localhost:3002`)
2. **Retournez sur** `test-api-societes.html`
3. **Cliquez sur** "Tester avec Token"
4. Le token sera automatiquement récupéré du localStorage

---

## 🔍 **Cas Possibles**

### **Cas 1 : Endpoint n'existe pas (404)**

L'endpoint pourrait avoir un autre nom :

**Essayez ces variations :**
```
https://mombongo.asdc-rdc.org/api/Sites
https://mombongo.asdc-rdc.org/api/Entreprises
https://mombongo.asdc-rdc.org/api/Compagnies
https://mombongo.asdc-rdc.org/api/societes (minuscule)
```

---

### **Cas 2 : Authentification Requise (401)**

L'API nécessite un token valide.

**Solution :**
1. Connectez-vous dans l'application
2. Utilisez le bouton "Tester avec Token"
3. Le token sera envoyé automatiquement

---

### **Cas 3 : Structure Différente**

L'API pourrait retourner une structure différente :

**Exemple 1 - Array direct :**
```json
[
  { "id": 1, "nom": "Société A" },
  { "id": 2, "nom": "Société B" }
]
```

**Exemple 2 - Object avec data :**
```json
{
  "data": [
    { "id": 1, "nom": "Société A" }
  ],
  "total": 10
}
```

**Exemple 3 - Pagination :**
```json
{
  "items": [...],
  "page": 1,
  "pageSize": 10
}
```

---

### **Cas 4 : Noms de Champs Différents**

Les champs pourraient avoir des noms différents :

| Notre Code | API Possible |
|------------|--------------|
| `nom` | `nomSociete`, `name`, `raisonSociale` |
| `email` | `emailSociete`, `mail`, `contact` |
| `statut` | `statutSociete`, `status`, `actif` |
| `abonnement` | `typeAbonnement`, `plan`, `subscription` |

---

## 🛠️ **ACTIONS À FAIRE**

### **1. Testez l'endpoint et dites-moi :**

**Question 1 :** Quel est le status code ?
- 200 (OK)
- 404 (Not Found)
- 401 (Unauthorized)
- 500 (Server Error)
- Timeout

**Question 2 :** Que retourne l'API ?
- Un array JSON `[...]`
- Un object `{data: [...], ...}`
- Une erreur `{error: "..."}`
- Rien (vide)

**Question 3 :** Quelle est la structure des données ?
```json
Copiez-collez un exemple ici
```

---

### **2. Une fois la structure connue**

Je pourrai adapter le code pour :
- ✅ Mapper correctement les champs
- ✅ Gérer la pagination si nécessaire
- ✅ Afficher vos vraies sociétés

---

## 📞 **Questions pour Vous**

1. **L'endpoint `/api/Societes` existe-t-il dans votre API ?**
2. **Faut-il un token d'authentification pour y accéder ?**
3. **Avez-vous accès à la documentation de l'API ?**
4. **Y a-t-il déjà des sociétés dans votre base de données ?**

---

## 🚀 **Tests Rapides**

### **Test 1 : Navigateur**
```
https://mombongo.asdc-rdc.org/api/Societes
```

### **Test 2 : Avec notre outil**
```
Ouvrez: test-api-societes.html
Cliquez: "Tester GET /api/Societes"
```

### **Test 3 : Console du navigateur**
```javascript
fetch('https://mombongo.asdc-rdc.org/api/Societes')
  .then(r => r.json())
  .then(d => console.log(d))
```

---

**🔍 Testez et dites-moi ce que vous obtenez !**

Une fois que je connaîtrai la structure exacte, je pourrai adapter le code en 2 minutes ! ⚡


