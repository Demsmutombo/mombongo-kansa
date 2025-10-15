# 🧪 Guide de Test - Système de Login avec Identifiant Unique

## 🎯 Objectif

Tester le système d'authentification complet avec :
- ✅ Création de société avec identifiant unique
- ✅ Connexion par identifiant
- ✅ Isolation des données
- ✅ Changement de mot de passe

---

## 🚀 Démarrage en mode test

### Étape 1 : Nettoyer les données existantes

Avant de commencer, nettoyez le localStorage pour repartir à zéro.

**Option 1 : Console navigateur (F12)**
```javascript
// Copier-coller dans la console
localStorage.clear()
location.reload()
```

**Option 2 : Manuellement**
1. Ouvrir les DevTools (F12)
2. Aller dans l'onglet "Application" ou "Storage"
3. Cliquer sur "Local Storage"
4. Cliquer droit → "Clear"
5. Recharger la page (F5)

### Étape 2 : Démarrer le serveur

Le serveur tourne déjà sur :
```
http://localhost:3003
```

---

## 📋 Test Complet - Étape par Étape

### TEST 1 : Vérifier que l'app démarre par /login

1. ✅ Ouvrir : `http://localhost:3003`
2. ✅ **Vérifier** : Vous êtes automatiquement redirigé vers `/login`
3. ✅ **Vérifier** : La page de connexion s'affiche

**Si vous êtes déjà connecté :**
- Ouvrir la console (F12)
- Taper : `localStorage.clear(); location.reload()`

---

### TEST 2 : Créer une société avec identifiant

#### Connexion Super-Admin (pour créer la société)

1. Sur la page `/login`, saisir :
   ```
   Email : admin@mombongo.com
   Mot de passe : [votre mot de passe admin]
   ```
   
   **Note :** Si vous n'avez pas de compte admin, utilisez un email de test valide dans votre API

2. Cliquer sur "Se connecter"

3. ✅ **Vérifier** : Redirection vers `/superadmin/societes`

#### Créer une société de test

1. Cliquer sur **"Nouvelle Société"**

2. Remplir le formulaire :
   ```
   Nom : Restaurant Test
   Type : Restaurant
   Email : test@restaurant.com
   Contact : +243 900 000 000
   ```

3. Cliquer sur **"Créer la Société"**

4. ✅ **IMPORTANT** : Une fenêtre s'affiche avec :
   ```
   ✅ Société créée avec succès !
   
   🔑 Informations de connexion :
   
   Identifiant : RES-1001
   Mot de passe temporaire : K7@mPx2#bT
   ```

5. ✅ **NOTEZ CES INFORMATIONS** (vous en aurez besoin)
   - Identifiant : `__________`
   - Mot de passe : `__________`

6. Cliquer sur "J'ai noté les informations"

---

### TEST 3 : Connexion avec l'identifiant

#### Déconnexion du Super-Admin

1. Cliquer sur l'icône de déconnexion (logout)
2. ✅ **Vérifier** : Redirection vers `/login`

#### Connexion avec l'identifiant de la société

1. Sur la page `/login`, saisir :
   ```
   Identifiant : RES-1001  (celui que vous avez noté)
   Mot de passe : [le mot de passe temporaire noté]
   ```

2. ✅ **Vérifier** : Un message s'affiche :
   ```
   🏢 Connexion par identifiant de société
   ```

3. Cliquer sur **"Se connecter"**

4. ✅ **Vérifier** : 
   - Message de bienvenue avec le nom de la société
   - Redirection vers `/societe/[ID]/dashboard`

5. ✅ **Vérifier** : Vous êtes dans l'espace de la société
   - Le nom de la société s'affiche dans l'interface
   - Vous voyez le menu : Articles, Clients, Commandes, etc.

---

### TEST 4 : Isolation des données

#### Créer des données pour la société

1. Allez sur **"Articles"**
2. Créez quelques articles de test
3. Allez sur **"Clients"**  
4. Créez quelques clients de test

#### Déconnexion

1. Se déconnecter
2. ✅ **Vérifier** : Retour à `/login`

#### Créer une 2ème société

1. Connectez-vous en tant que Super-Admin
2. Créez une nouvelle société :
   ```
   Nom : Boutique Test
   Type : Commerce
   Email : boutique@test.com
   ```
3. Notez le nouvel identifiant (ex: `BOU-1002`)
4. Déconnectez-vous

#### Vérifier l'isolation

1. Connectez-vous avec la **2ème société** (BOU-1002)
2. Allez sur "Articles"
3. ✅ **Vérifier** : Vous ne voyez PAS les articles de la 1ère société
4. ✅ **Vérifier** : La liste est vide (pas de données)

5. Déconnectez-vous et reconnectez-vous avec la **1ère société** (RES-1001)
6. ✅ **Vérifier** : Vous voyez VOS articles créés précédemment

**✅ L'isolation fonctionne !**

---

### TEST 5 : Changement de mot de passe

1. Connecté en tant que client (avec l'identifiant)
2. Accédez à : `http://localhost:3003/profil-client`

3. ✅ **Vérifier** : Affichage des informations
   - Société : Restaurant Test
   - Identifiant : RES-1001
   - Email : test@restaurant.com

#### Changer le mot de passe

1. Dans la section "Changer le mot de passe" :
   ```
   Ancien mot de passe : [le mot de passe temporaire]
   Nouveau mot de passe : MonNouveauPass123!
   Confirmer : MonNouveauPass123!
   ```

2. ✅ **Vérifier** : Indicateurs en temps réel
   - ✅ Au moins 8 caractères (vert)
   - ✅ Une majuscule (vert)
   - ✅ Une minuscule (vert)
   - ✅ Un chiffre (vert)
   - ✅ Un symbole (vert)

3. ✅ **Vérifier** : Barre de force
   - Couleur : Verte
   - Texte : "Très fort ✅"

4. ✅ **Vérifier** : Correspondance
   - Message : "Les mots de passe correspondent ✅"

5. Cliquer sur **"Changer le mot de passe"**

6. ✅ **Vérifier** : Message de succès
   ```
   ✅ Votre mot de passe a été changé avec succès
   ```

#### Tester le nouveau mot de passe

1. Se déconnecter
2. Tenter de se connecter avec l'**ancien** mot de passe
3. ✅ **Vérifier** : Erreur "Identifiant ou mot de passe incorrect"

4. Se connecter avec le **nouveau** mot de passe
5. ✅ **Vérifier** : Connexion réussie !

---

### TEST 6 : Détection automatique du type de connexion

#### Test avec Email (Super-Admin)

1. Sur `/login`, saisir :
   ```
   Identifiant ou Email : admin@mombongo.com
   ```

2. ✅ **Vérifier** : PAS de message "Connexion par identifiant"
3. C'est détecté comme un email

#### Test avec Identifiant (Client)

1. Sur `/login`, saisir :
   ```
   Identifiant ou Email : RES-1001
   ```

2. ✅ **Vérifier** : Message affiché
   ```
   🏢 Connexion par identifiant de société
   ```

**✅ La détection automatique fonctionne !**

---

## 🎯 Checklist de validation complète

### Démarrage
- [ ] L'app démarre sur `/login`
- [ ] Impossible d'accéder aux pages sans être connecté
- [ ] Le localStorage vide force le login

### Création de société
- [ ] Génération automatique d'identifiant (format XXX-XXXX)
- [ ] Génération de mot de passe temporaire sécurisé
- [ ] Affichage des informations au Super-Admin
- [ ] Message clair avec instructions

### Connexion
- [ ] Connexion Super-Admin par email fonctionne
- [ ] Connexion Client par identifiant fonctionne
- [ ] Détection automatique du type (email vs identifiant)
- [ ] Message visuel différent selon le type
- [ ] Redirection correcte selon le rôle

### Isolation des données
- [ ] Société A ne voit que ses données
- [ ] Société B ne voit que ses données
- [ ] Impossible de voir les données d'une autre société
- [ ] Multi-tenant fonctionnel

### Changement de mot de passe
- [ ] Page profil accessible à `/profil-client`
- [ ] Affichage des informations correctes
- [ ] Formulaire de changement fonctionnel
- [ ] Validation en temps réel des exigences
- [ ] Indicateur de force du mot de passe
- [ ] Vérification de correspondance
- [ ] Changement effectif du mot de passe
- [ ] Ancien mot de passe ne fonctionne plus

### Sécurité
- [ ] Routes protégées inaccessibles sans auth
- [ ] Token stocké dans localStorage
- [ ] Déconnexion nettoie les données
- [ ] Mots de passe hashés (backend)

---

## 🐛 Dépannage

### Problème : Je reste bloqué sur une page

**Solution :**
```javascript
// Console navigateur (F12)
localStorage.clear()
location.href = '/login'
```

### Problème : "Identifiant ou mot de passe incorrect"

**Vérifications :**
1. ✅ Format de l'identifiant correct (ex: `RES-1001`)
2. ✅ Majuscules/minuscules respectées
3. ✅ Pas d'espaces avant/après
4. ✅ Mot de passe copié correctement

### Problème : Pas de message "Connexion par identifiant"

**Cause :** Format d'identifiant invalide

**Format attendu :**
- 2-3 lettres majuscules
- Tiret `-`
- 4 chiffres

**Exemples valides :**
- `LJC-1001` ✅
- `RES-1002` ✅
- `AB-1003` ✅

**Exemples invalides :**
- `ljc-1001` ❌ (minuscules)
- `RES1001` ❌ (pas de tiret)
- `R-1001` ❌ (1 seule lettre)

### Problème : L'API ne répond pas

**Vérifications :**
1. ✅ Serveur backend démarré
2. ✅ URL correcte dans `src/config/api.js`
3. ✅ Pas d'erreur CORS
4. ✅ Endpoints API existent

---

## 📊 Résultats attendus

À la fin de tous les tests, vous devriez avoir :

✅ **2 sociétés créées** avec identifiants uniques  
✅ **Connexion par identifiant** fonctionnelle  
✅ **Isolation des données** vérifiée  
✅ **Changement de mot de passe** testé  
✅ **Détection automatique** du type de connexion  

---

## 🚀 Commandes utiles

### Nettoyer et redémarrer

```bash
# Console navigateur (F12)
localStorage.clear()
sessionStorage.clear()
location.reload()
```

### Forcer le logout

```bash
# Console navigateur
localStorage.removeItem('mombongo_auth_token')
localStorage.removeItem('mombongo_user_data')
localStorage.removeItem('mombongo_societe_data')
location.href = '/login'
```

### Voir les données stockées

```bash
# Console navigateur
console.log('Token:', localStorage.getItem('mombongo_auth_token'))
console.log('User:', localStorage.getItem('mombongo_user_data'))
console.log('Société:', localStorage.getItem('mombongo_societe_data'))
```

---

## ✅ Validation finale

Si tous les tests passent, votre système est **100% opérationnel** ! 🎉

Vous pouvez maintenant :
1. ✅ Créer de vraies sociétés
2. ✅ Distribuer les identifiants aux clients
3. ✅ Mettre en production

---

**Bon test ! 🧪**

*Date : 15 octobre 2025*  
*Serveur : http://localhost:3003*

