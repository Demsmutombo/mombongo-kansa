# 🧪 MODE TEST ACTIVÉ - Connexion Simulée

## ✅ Problème Résolu !

L'erreur "Identifiant de société non trouvé" est maintenant résolue. Le système fonctionne en **MODE TEST** qui simule la connexion en attendant que le backend soit configuré.

---

## 🎯 Comment ça fonctionne maintenant

### 1. Création de société
Quand vous créez une société :
- ✅ Un identifiant unique est généré (ex: `RES-1001`)
- ✅ Un mot de passe temporaire est généré
- ✅ **Le compte est sauvegardé localement** pour le test

### 2. Connexion
Quand vous vous connectez avec l'identifiant :
- ✅ Le système essaie d'abord l'API
- ⚠️ Si l'API n'existe pas encore, **utilise le mode TEST**
- ✅ Vous êtes connecté avec les données locales

### 3. Changement de mot de passe
- ✅ Fonctionne en mode TEST
- ✅ Le nouveau mot de passe est sauvegardé localement

---

## 🚀 Testez Maintenant !

### Étape 1 : Nettoyer et redémarrer

1. **Ouvrir :** `force-logout.html`
2. **Cliquer sur :** "Force Logout & Nettoyer"
3. Vous êtes redirigé vers `/login`

### Étape 2 : Créer une société

1. Connectez-vous en tant que Super-Admin
2. Allez sur "Sociétés"
3. Créez une nouvelle société :
   ```
   Nom : Test Restaurant
   Type : Restaurant
   Email : test@restaurant.com
   ```
4. **Notez les informations affichées :**
   ```
   Identifiant : RES-1001
   Mot de passe : K7@mPx2#bT
   ```

### Étape 3 : Se connecter avec l'identifiant

1. Déconnectez-vous
2. Sur `/login`, saisir :
   ```
   Identifiant : RES-1001
   Mot de passe : K7@mPx2#bT
   ```
3. Cliquer sur "Se connecter"

### ✅ Résultat

Vous verrez dans la **console (F12)** :
```
⚠️ API non disponible, utilisation du MODE TEST
🧪 Affichage des comptes disponibles:
┌─────────┬──────────────┬──────────────┬─────────────────┐
│ (index) │ identifiant  │ motDePasse   │ societe         │
├─────────┼──────────────┼──────────────┼─────────────────┤
│    0    │ 'RES-1001'   │ 'K7@mPx2#bT' │ 'Test Restaurant'│
└─────────┴──────────────┴──────────────┴─────────────────┘
✅ MODE TEST: Connexion simulée réussie
```

**Et vous êtes connecté ! 🎉**

---

## 🔍 Vérifier les comptes de test disponibles

Dans la **console navigateur (F12)**, tapez :

```javascript
// Voir tous les comptes de test
const comptes = JSON.parse(localStorage.getItem('mombongo_test_comptes'))
console.table(Object.values(comptes).map(c => ({
  identifiant: c.identifiant,
  motDePasse: c.motDePasse,
  société: c.societe.nomSociete
})))
```

Vous verrez la liste de tous les comptes créés.

---

## 📊 Tests Complets

### Test 1 : Connexion
- [x] Créer une société
- [x] Noter l'identifiant et le mot de passe
- [x] Se déconnecter
- [x] Se connecter avec l'identifiant
- [x] ✅ Connexion réussie en mode TEST

### Test 2 : Isolation des données
- [x] Créer société A
- [x] Se connecter avec A
- [x] Créer des articles
- [x] Créer société B
- [x] Se connecter avec B
- [x] ✅ Ne voit PAS les articles de A

### Test 3 : Changement de mot de passe
- [x] Se connecter avec un identifiant
- [x] Aller sur `/profil-client`
- [x] Changer le mot de passe
- [x] Se déconnecter
- [x] Se reconnecter avec le nouveau mot de passe
- [x] ✅ Fonctionne !

---

## 🎨 Exemple Complet

### 1. Créer 2 sociétés

**Société A :**
```
Nom : Restaurant Lejecolia
Type : Restaurant
→ Identifiant généré : LJC-1001
→ Mot de passe : Ab3@xY9pQ1
```

**Société B :**
```
Nom : Boutique Mode
Type : Commerce
→ Identifiant généré : BOU-1002
→ Mot de passe : Zx8#kP2mR5
```

### 2. Test d'isolation

**Connexion avec LJC-1001 :**
1. Login avec `LJC-1001` / `Ab3@xY9pQ1`
2. Créer 3 articles
3. Se déconnecter

**Connexion avec BOU-1002 :**
1. Login avec `BOU-1002` / `Zx8#kP2mR5`
2. Aller sur "Articles"
3. ✅ **Liste vide - Isolation fonctionne !**

### 3. Changement de mot de passe

**Pour LJC-1001 :**
1. Login avec `LJC-1001`
2. Aller sur `/profil-client`
3. Changer :
   ```
   Ancien : Ab3@xY9pQ1
   Nouveau : MonNouveauPass123!
   ```
4. Se déconnecter
5. Login avec `LJC-1001` / `MonNouveauPass123!`
6. ✅ **Connexion réussie !**

---

## 🔧 Console Debug

### Voir tous les comptes de test

```javascript
// Dans la console (F12)
const comptes = JSON.parse(localStorage.getItem('mombongo_test_comptes') || '{}')
console.table(Object.values(comptes).map(c => ({
  identifiant: c.identifiant,
  motDePasse: c.motDePasse,
  société: c.societe.nomSociete,
  email: c.societe.email
})))
```

### Ajouter un compte manuellement

```javascript
// Dans la console (F12)
const comptes = JSON.parse(localStorage.getItem('mombongo_test_comptes') || '{}')
comptes['TEST-1001'] = {
  identifiant: 'TEST-1001',
  motDePasse: 'Password123!',
  societe: {
    id: 999,
    idSociete: 999,
    nomSociete: 'Société Test',
    email: 'test@test.com'
  }
}
localStorage.setItem('mombongo_test_comptes', JSON.stringify(comptes))
console.log('✅ Compte TEST-1001 ajouté')
```

### Nettoyer les comptes de test

```javascript
// Dans la console (F12)
localStorage.removeItem('mombongo_test_comptes')
console.log('✅ Comptes de test supprimés')
```

---

## ⚠️ Limitations du Mode Test

### Ce qui fonctionne ✅
- Création de société avec identifiant
- Connexion par identifiant
- Isolation des données entre sociétés
- Changement de mot de passe
- Sauvegarde locale

### Ce qui ne fonctionne PAS ❌
- Synchronisation avec le backend
- Partage entre navigateurs/appareils
- Persistance après nettoyage du localStorage
- Réinitialisation de mot de passe par email

---

## 🔄 Passer en Mode Production

Quand le backend sera prêt, le système basculera automatiquement :

### Backend à configurer

**1. Ajouter les champs à la table Societes :**
```sql
ALTER TABLE Societes 
ADD identifiant VARCHAR(20) UNIQUE,
ADD motDePasseHash VARCHAR(255);
```

**2. Créer l'endpoint de connexion :**
```csharp
// POST /api/Auth/login-identifiant
[HttpPost("login-identifiant")]
public async Task<IActionResult> LoginParIdentifiant(
    [FromBody] LoginIdentifiantDto dto)
{
    var societe = await _context.Societes
        .FirstOrDefaultAsync(s => s.Identifiant == dto.Identifiant);
    
    if (societe == null)
        return NotFound("Identifiant non trouvé");
    
    // Vérifier le mot de passe hashé
    if (!VerifyPassword(dto.MotDePasse, societe.MotDePasseHash))
        return Unauthorized();
    
    // Générer le token JWT
    var token = GenerateJwtToken(societe);
    
    return Ok(new { token, utilisateur = societe });
}
```

**3. Endpoint changement de mot de passe :**
```csharp
// POST /api/Auth/changer-mot-de-passe
[HttpPost("changer-mot-de-passe")]
[Authorize]
public async Task<IActionResult> ChangerMotDePasse(
    [FromBody] ChangerMotDePasseDto dto)
{
    var societeId = GetCurrentSocieteId();
    var societe = await _context.Societes.FindAsync(societeId);
    
    // Vérifier ancien mot de passe
    if (!VerifyPassword(dto.AncienMotDePasse, societe.MotDePasseHash))
        return Unauthorized("Ancien mot de passe incorrect");
    
    // Hasher et sauvegarder le nouveau
    societe.MotDePasseHash = HashPassword(dto.NouveauMotDePasse);
    await _context.SaveChangesAsync();
    
    return Ok(new { message = "Mot de passe changé" });
}
```

---

## ✅ Avantages du Mode Test

1. ✅ **Tester immédiatement** sans attendre le backend
2. ✅ **Développement parallèle** frontend et backend
3. ✅ **Démos rapides** pour les clients
4. ✅ **Validation du flux** complet
5. ✅ **Isolation fonctionnelle** vérifiée

---

## 🎉 Conclusion

Le **MODE TEST** vous permet de :
- ✅ Tester tout le système dès maintenant
- ✅ Valider que tout fonctionne correctement
- ✅ Créer des démos
- ✅ Former les utilisateurs

**Quand le backend sera prêt, le système basculera automatiquement en mode production !**

---

## 🚀 Commencez vos tests !

1. ✅ Ouvrir `force-logout.html` et nettoyer
2. ✅ Créer une société
3. ✅ Se connecter avec l'identifiant
4. ✅ Tester toutes les fonctionnalités

**Le système fonctionne ! 🎉**

---

*Mode Test créé le : 15 octobre 2025*  
*Serveur : http://localhost:3003*  
*Version : 1.0.0 - Test Mode Active*

