# Guide de Démarrage Rapide - Gestion Sociétés & Sites 🚀

Ce guide vous permet de démarrer rapidement avec la gestion des sociétés et sites.

## Prérequis

- Node.js 18+ installé
- Accès à l'API Mombongo
- Compte Super-Admin

---

## Étape 1 : Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le serveur démarre sur `http://localhost:3001`

---

## Étape 2 : Connexion

1. Ouvrez votre navigateur sur `http://localhost:3001`
2. Vous serez redirigé vers `/login`
3. Connectez-vous avec vos identifiants Super-Admin

---

## Étape 3 : Accéder aux Sociétés

1. Après connexion, vous êtes redirigé vers `/superadmin/societes`
2. Vous voyez la liste des sociétés existantes

### Actions disponibles :

| Icône | Action | Description |
|-------|--------|-------------|
| 📍 | Voir Sites | Affiche les sites de la société |
| 🔐 | Accéder | Ouvre l'interface de gestion de la société |
| ✏️ | Modifier | Modifie les informations de la société |
| 🗑️ | Supprimer | Supprime la société |

---

## Étape 4 : Créer votre première société

1. Cliquez sur **"Nouvelle Société"**
2. Remplissez le formulaire :

```
Nom de la société: Ma Société Test
Type d'activité: Commerce
Email: contact@masociete.com
Téléphone: +243 123 456 789

[Optionnel]
Province: Kinshasa
Ville: Kinshasa
Commune: Gombe
```

3. Cliquez sur **"Créer la Société"**
4. ✅ Votre société est créée !

---

## Étape 5 : Créer un site pour votre société

### Méthode 1 : Depuis la page Sociétés

1. Dans la liste des sociétés, cliquez sur l'icône **📍** de votre société
2. Vous êtes redirigé vers la page Sites avec un filtre sur votre société
3. Cliquez sur **"Nouveau Site"**

### Méthode 2 : Directement depuis la page Sites

1. Dans le menu latéral, cliquez sur **"Sites"**
2. Cliquez sur **"Nouveau Site"**

### Remplir le formulaire du site :

```
Société: [Sélectionnez votre société]
Nom du site: Site Principal
Contact: +243 900 000 000

[Optionnel]
Province: Kinshasa
Ville: Kinshasa
Commune: Gombe
Quartier: Centre
Avenue: Avenue de la Paix
Numéro: 10
```

3. Cliquez sur **"Créer le Site"**
4. ✅ Votre site est créé !

---

## Étape 6 : Tester les fonctionnalités

### Filtrer les sites par société

1. Allez sur la page **Sites**
2. Utilisez le menu déroulant **"Filtrer par société"**
3. Sélectionnez une société
4. Les sites sont filtrés automatiquement

### Rechercher un site

1. Allez sur la page **Sites**
2. Utilisez le champ **"Rechercher"**
3. Tapez le nom du site
4. Les résultats s'affichent en temps réel

### Modifier une société/site

1. Cliquez sur l'icône ✏️
2. Modifiez les informations
3. Cliquez sur **"Mettre à jour"**

---

## Étape 7 : Accéder à l'interface d'une société

1. Allez sur la page **Sociétés**
2. Cliquez sur l'icône 🔐 de la société
3. Confirmez l'accès
4. Vous êtes redirigé vers le tableau de bord de la société

Dans l'interface de la société, vous pouvez gérer :
- Articles
- Clients
- Commandes
- Paiements
- Stocks
- Ventes
- Employés

---

## Endpoints API utilisés

### Tester l'API avec cURL

#### Récupérer toutes les sociétés
```bash
curl -X GET 'https://mombongo.asdc-rdc.org/api/Societes' \
  -H 'accept: application/json'
```

#### Récupérer une société par ID
```bash
curl -X GET 'https://mombongo.asdc-rdc.org/api/Societes/1' \
  -H 'accept: application/json'
```

#### Récupérer tous les sites
```bash
curl -X GET 'https://mombongo.asdc-rdc.org/api/Sites' \
  -H 'accept: application/json'
```

#### Récupérer les sites d'une société
```bash
curl -X GET 'https://mombongo.asdc-rdc.org/api/Sites/societe/1' \
  -H 'accept: application/json'
```

#### Créer une société
```bash
curl -X POST 'https://mombongo.asdc-rdc.org/api/Societes' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "nomSociete": "Ma Société",
    "type": "Commerce",
    "email": "contact@masociete.com",
    "contact": "+243 123 456 789",
    "province": "Kinshasa",
    "ville": "Kinshasa",
    "commune": "Gombe",
    "statut": true
  }'
```

#### Créer un site
```bash
curl -X POST 'https://mombongo.asdc-rdc.org/api/Sites' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "nomSite": "Site Principal",
    "contact": "+243 900 000 000",
    "idSociete": 1,
    "province": "Kinshasa",
    "ville": "Kinshasa",
    "commune": "Gombe",
    "statut": true
  }'
```

---

## Dépannage rapide

### L'application ne démarre pas

```bash
# Vérifier que Node.js est installé
node --version

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install

# Redémarrer
npm run dev
```

### Les données ne s'affichent pas

1. **Vérifier la console du navigateur** (F12)
2. **Vérifier la connexion à l'API** :
   ```bash
   curl https://mombongo.asdc-rdc.org/api/Societes
   ```
3. **Vérifier le proxy Vite** dans `vite.config.js`

### Erreur CORS

Le proxy Vite devrait gérer CORS automatiquement en développement.

Si le problème persiste :
1. Vérifiez que le serveur dev est lancé sur le port 3001
2. Vérifiez la configuration du proxy dans `vite.config.js`
3. Redémarrez le serveur : `npm run dev`

### Les images (logos) ne s'affichent pas

1. Vérifiez que l'image fait moins de 2MB
2. Vérifiez le format (PNG, JPG, GIF)
3. Vérifiez la console pour les erreurs

---

## Configuration avancée

### Changer l'URL de l'API

**Option 1 : Fichier de configuration**

Modifiez `src/config/api.js` :
```javascript
export const API_CONFIG = {
  BASE_URL: 'https://votre-api.com/api',
  // ...
}
```

**Option 2 : Variable d'environnement**

Créez un fichier `.env` :
```env
VITE_API_URL=https://votre-api.com/api
```

### Changer le port du serveur

Modifiez `vite.config.js` :
```javascript
server: {
  port: 8080, // Votre port
  // ...
}
```

Redémarrez : `npm run dev`

---

## Prochaines étapes

1. ✅ Créer vos sociétés et sites
2. 📊 Configurer les données de base (articles, clients)
3. 💼 Gérer les opérations quotidiennes (commandes, ventes)
4. 📈 Consulter les statistiques

---

## Ressources

- 📖 [Documentation complète](./GESTION_SOCIETES_SITES.md)
- 🔌 [Endpoints API](./API_ENDPOINTS.md)
- 🏗️ [Architecture](./ARCHITECTURE.md)

---

## Aide

En cas de problème :

1. Consultez la documentation
2. Vérifiez la console du navigateur (F12)
3. Vérifiez les logs du serveur
4. Contactez l'équipe de développement

---

**Bonne gestion ! 🎉**

Dernière mise à jour : 15 octobre 2025

