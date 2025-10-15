# 🚨 ACTIONS BACKEND URGENTES - SÉCURITÉ MULTI-TENANT

## ⚠️ PROBLÈMES DE SÉCURITÉ CRITIQUES DÉTECTÉS

Date : 15 octobre 2025  
Priorité : **CRITIQUE** 🔴  
Impact : **Violation de confidentialité des données**

---

## 📋 PROBLÈMES IDENTIFIÉS

### 1️⃣ **Commandes** - CRITIQUE 🔴

**Problème actuel :**
- L'endpoint `GET /api/Commande` retourne **TOUTES les commandes** de toutes les sociétés
- Une société peut voir les commandes des autres sociétés
- **Violation de confidentialité client**

**Ce qui se passe :**
```
Utilisateur de "Lejecolia" → GET /Commande
Reçoit : [Commandes Lejecolia + Commandes Kamul + Commandes autres...]
```

**Solution requise :**
```http
GET /api/Commande/societe/{idSociete}
```

**Exemple :**
```http
GET /api/Commande/societe/1
→ Retourne SEULEMENT les commandes où idUtilisateur.idSite = 1
```

**Logique backend :**
```sql
SELECT * FROM Commande c
INNER JOIN Utilisateurs u ON c.idUtilisateur = u.idUtilisateur
WHERE u.idSite = @idSociete
```

---

### 2️⃣ **Paiements** - CRITIQUE 🔴

**Problème actuel :**
- L'endpoint `GET /api/Paiements` retourne **TOUS les paiements** de toutes les sociétés
- Une société peut voir les paiements des autres sociétés
- **Violation de confidentialité financière**

**Solution requise :**
```http
GET /api/Paiements/societe/{idSociete}
```

**Logique backend :**
```sql
SELECT p.* FROM Paiements p
INNER JOIN Commande c ON p.idCommande = c.idCommande
INNER JOIN Utilisateurs u ON c.idUtilisateur = u.idUtilisateur
WHERE u.idSite = @idSociete

UNION

SELECT p.* FROM Paiements p
INNER JOIN Reservations r ON p.idReservation = r.idReservation
-- Ajouter le filtrage par société pour les réservations
```

---

### 3️⃣ **Clients** - MOYEN 🟡

**Problème actuel :**
- L'endpoint `GET /api/Clients` retourne tous les clients
- Filtrage actuellement fait côté **frontend** (non sécurisé)

**Solution requise :**
```http
GET /api/Clients/societe/{idSociete}
```

**Logique backend :**
```sql
SELECT * FROM Clients
WHERE idSite = @idSociete
```

---

### 4️⃣ **Réservations** - À VÉRIFIER 🟡

**À vérifier :**
- Est-ce que `GET /api/Reservations` filtre par société ?
- La table `Reservations` a-t-elle un lien avec `idSite` ?

**Solution si nécessaire :**
```http
GET /api/Reservations/societe/{idSociete}
```

---

### 5️⃣ **Stocks** - AMÉLIORATION 🟢

**Amélioration demandée :**
- Créer endpoint pour récupérer les stocks par société

**Solution :**
```http
GET /api/Stocks/societe/{idSociete}
GET /api/Stocks/{id}  # Pour récupérer le détail avec l'article
```

---

## 🎯 PRIORITÉS D'IMPLÉMENTATION

### Phase 1 - URGENT (24-48h) 🔴
1. ✅ **Articles** - Déjà implémenté `GET /Articles/societe/{id}`
2. 🚨 **Commandes** - Créer `GET /Commande/societe/{id}`
3. 🚨 **Paiements** - Créer `GET /Paiements/societe/{id}`

### Phase 2 - IMPORTANT (3-5 jours) 🟡
4. 🟡 **Clients** - Créer `GET /Clients/societe/{id}` (actuellement filtré frontend)
5. 🟡 **Réservations** - Vérifier et créer si nécessaire

### Phase 3 - AMÉLIORATION (1-2 semaines) 🟢
6. 🟢 **Stocks** - Créer `GET /Stocks/societe/{id}`
7. 🟢 **Utilisateurs** - Créer `GET /Utilisateurs/societe/{id}`

---

## 📊 TABLEAU RÉCAPITULATIF

| Module | Endpoint actuel | Problème | Endpoint requis | Priorité |
|--------|----------------|----------|-----------------|----------|
| ✅ Articles | `/Articles/societe/{id}` | Aucun | - | ✅ OK |
| ❌ Commandes | `/Commande` | Toutes sociétés | `/Commande/societe/{id}` | 🔴 URGENT |
| ❌ Paiements | `/Paiements` | Toutes sociétés | `/Paiements/societe/{id}` | 🔴 URGENT |
| ⚠️ Clients | `/Clients` | Filtrage frontend | `/Clients/societe/{id}` | 🟡 MOYEN |
| ❓ Réservations | `/Reservations` | À vérifier | `/Reservations/societe/{id}` | 🟡 MOYEN |
| 🆕 Stocks | N/A | Non accessible | `/Stocks/societe/{id}` | 🟢 AMÉLIORATION |

---

## 🧪 COMMENT TESTER

1. Créer 2 sociétés avec des données différentes
2. Se connecter en tant qu'utilisateur de la **Société A**
3. Appeler `GET /Commande`
4. **Vérifier** : On ne doit voir QUE les commandes de la Société A

**Actuellement** : On voit TOUTES les commandes (❌)  
**Attendu** : On voit SEULEMENT les siennes (✅)

---

## 📞 CONTACT

Si vous avez des questions sur ces modifications :
- Frontend développeur : Disponible pour clarifications
- Documentation API : Consulter Swagger après modifications

---

## ✅ CHECKLIST BACKEND

- [ ] Créer `GET /Commande/societe/{id}`
- [ ] Tester le filtrage Commandes
- [ ] Créer `GET /Paiements/societe/{id}`
- [ ] Tester le filtrage Paiements
- [ ] Créer `GET /Clients/societe/{id}`
- [ ] Vérifier l'endpoint Réservations
- [ ] Créer `GET /Stocks/societe/{id}` (optionnel)
- [ ] Mettre à jour la documentation Swagger
- [ ] Tester avec 2 sociétés différentes

---

**Date création :** 15/10/2025  
**Dernière mise à jour :** 15/10/2025  
**Statut :** 🔴 EN ATTENTE D'ACTION BACKEND

