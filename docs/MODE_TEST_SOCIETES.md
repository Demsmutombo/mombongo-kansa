# 🧪 Mode Test - Sociétés

## ✅ **SOLUTION IMPLÉMENTÉE**

### **Problème**
L'API `https://mombongo.asdc-rdc.org/api/Societes` n'est pas accessible actuellement.

### **Solution**
Mode test avec **bouton manuel** pour charger des données de démonstration.

---

## 🎯 **Comment Utiliser**

### **1. Accédez à la page**
```
http://localhost:3002/superadmin/societes
```

### **2. Vous verrez un message**
```
⚠️ Aucune société chargée. 
Cliquez sur "Charger Données Test" pour tester l'interface.
```

### **3. Cliquez sur le bouton**
```
[Charger Données Test]
```

### **4. Résultat**
✅ **3 sociétés de test** s'affichent dans le tableau !

---

## 📊 **Données de Test Disponibles**

| ID | Nom | Email | Téléphone | Statut | Abonnement | Utilisateurs |
|----|-----|-------|-----------|--------|------------|--------------|
| 1 | Société Test A | test-a@mombongo.com | +243 123 456 789 | Actif | Premium | 5 |
| 2 | Société Test B | test-b@mombongo.com | +243 987 654 321 | Actif | Basic | 2 |
| 3 | Mombongo SARL | contact@mombongo.com | +243 999 888 777 | Actif | Enterprise | 12 |

---

## 🎨 **Interface Complète**

Une fois les données chargées, vous pouvez tester :

### **1. Affichage**
- ✅ Logo de la société
- ✅ Nom et email
- ✅ Type d'abonnement
- ✅ Statut (badge coloré)
- ✅ Nombre d'utilisateurs

### **2. Actions**
- ✅ **Modifier** (icône ✏️) - Ouvre le modal de modification
- ✅ **Supprimer** (icône 🗑️) - Demande confirmation

### **3. Création**
- ✅ **Bouton "Nouvelle Société"** - Ouvre le formulaire complet

---

## 🔄 **Flux de Test**

```
1. Page charge
   ↓
2. Message : "Aucune société chargée"
   ↓
3. Clic sur "Charger Données Test"
   ↓
4. 3 sociétés apparaissent
   ↓
5. Testez les fonctionnalités :
   - Modifier une société
   - Supprimer une société
   - Créer une nouvelle société
```

---

## 🧪 **Tests Disponibles**

### **Test 1 : Affichage**
- [ ] Les 3 sociétés s'affichent
- [ ] Les logos sont visibles
- [ ] Les badges de statut sont colorés
- [ ] Les boutons d'actions sont présents

### **Test 2 : Modification**
1. Cliquez sur ✏️ (Edit) sur "Société Test A"
2. Le modal s'ouvre avec les données pré-remplies
3. Modifiez le nom → "Société Test A Modifiée"
4. Cliquez sur "Mettre à jour"
5. La société est mise à jour dans la liste

### **Test 3 : Suppression**
1. Cliquez sur 🗑️ (Delete) sur "Société Test B"
2. Confirmation SweetAlert
3. Cliquez sur "Oui, supprimer"
4. La société disparaît de la liste

### **Test 4 : Création**
1. Cliquez sur "+ Nouvelle Société"
2. Remplissez le formulaire
3. Cliquez sur "Créer"
4. La nouvelle société apparaît dans la liste

---

## 🔍 **Logs de Debug**

### **Console du Navigateur (F12)**

Vous verrez :
```
🏢 Gestion des sociétés chargée
🔄 Chargement des sociétés...
🏢 Récupération de toutes les sociétés depuis l'API
❌ Erreur dans fetchSocietes: [erreur]
⚠️ MODE TEST: Utilisation de données simulées
✅ Sociétés dans la page: [...]
📊 Nombre: 0 (au début)

[Après clic sur "Charger Données Test"]
🧪 Chargement manuel des données de test
✅ Données de test chargées: 3
```

---

## 🚀 **Quand l'API sera Disponible**

Une fois que l'API `https://mombongo.asdc-rdc.org/api/Societes` sera accessible :

1. Le code essaiera automatiquement l'API
2. Si succès → Données réelles s'affichent
3. Si échec → Fallback vers données de test

**Aucune modification de code nécessaire !**

---

## 📝 **Structure de Données**

Les données de test utilisent la même structure que l'API :

```javascript
{
  id: 1,
  nom: "Société Test A",
  email: "test-a@mombongo.com",
  telephone: "+243 123 456 789",
  statut: "active",
  abonnement: "premium",
  utilisateurs: 5,
  dateCreation: "2024-01-01"
}
```

---

## 🎯 **Avantages du Mode Test**

1. ✅ **Développement continu** même sans API
2. ✅ **Test de l'interface** complet
3. ✅ **Validation des fonctionnalités**
4. ✅ **Pas de blocage**

---

## 🔧 **Désactiver le Mode Test**

Quand l'API sera prête, supprimez simplement le bloc `catch` dans `src/store/societe.js` :

```javascript
// Supprimer cette partie
catch (err) {
  // MODE TEST : Retourner des données de test
  const testData = [...]
  setSocietes(testData)
  return testData
}

// Garder seulement
catch (err) {
  setError(err.message)
  setSocietes([])
  throw err
}
```

---

**🎉 Rechargez la page et cliquez sur "Charger Données Test" !**

Vous pourrez tester toute l'interface de gestion des sociétés ! 🚀


