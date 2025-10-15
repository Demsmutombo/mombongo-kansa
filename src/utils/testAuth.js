/**
 * Système de test pour l'authentification par identifiant
 * À utiliser en attendant que le backend soit configuré
 */

const TEST_MODE = true // Activer le mode test

/**
 * Sauvegarder un compte de test
 */
export function sauvegarderCompteTest(societe, identifiant, motDePasse) {
  if (!TEST_MODE) return
  
  const comptes = getComptesTest()
  
  comptes[identifiant] = {
    identifiant,
    motDePasse,
    societe: {
      id: societe.id || societe.idSociete,
      idSociete: societe.id || societe.idSociete,
      nomSociete: societe.nom || societe.nomSociete,
      email: societe.email,
      contact: societe.contact,
      ...societe
    },
    dateCreation: new Date().toISOString()
  }
  
  localStorage.setItem('mombongo_test_comptes', JSON.stringify(comptes))
  console.log('💾 Compte de test sauvegardé:', identifiant)
}

/**
 * Récupérer tous les comptes de test
 */
export function getComptesTest() {
  if (!TEST_MODE) return {}
  
  const data = localStorage.getItem('mombongo_test_comptes')
  return data ? JSON.parse(data) : {}
}

/**
 * Vérifier un compte de test
 */
export function verifierCompteTest(identifiant, motDePasse) {
  if (!TEST_MODE) return null
  
  const comptes = getComptesTest()
  const compte = comptes[identifiant]
  
  if (!compte) {
    console.log('❌ Identifiant non trouvé dans les comptes de test')
    return null
  }
  
  if (compte.motDePasse !== motDePasse) {
    console.log('❌ Mot de passe incorrect')
    return null
  }
  
  console.log('✅ Compte de test validé:', identifiant)
  return compte
}

/**
 * Connexion en mode test
 */
export async function loginTest(identifiant, motDePasse) {
  if (!TEST_MODE) return null
  
  console.log('🧪 MODE TEST: Tentative de connexion avec', identifiant)
  
  const compte = verifierCompteTest(identifiant, motDePasse)
  
  if (!compte) {
    throw new Error('Identifiant ou mot de passe incorrect')
  }
  
  // Simuler une réponse API
  const response = {
    data: {
      token: 'test_token_' + Date.now(),
      utilisateur: {
        id: compte.societe.id,
        idUtilisateur: compte.societe.id,
        identifiant: compte.identifiant,
        nomSociete: compte.societe.nomSociete,
        email: compte.societe.email,
        contact: compte.societe.contact,
        idSociete: compte.societe.id,
        role: 'client',
        ...compte.societe
      }
    }
  }
  
  console.log('✅ MODE TEST: Connexion simulée réussie')
  return response
}

/**
 * Mettre à jour le mot de passe en mode test
 */
export function updateMotDePasseTest(identifiant, ancienMotDePasse, nouveauMotDePasse) {
  if (!TEST_MODE) return false
  
  const compte = verifierCompteTest(identifiant, ancienMotDePasse)
  
  if (!compte) {
    throw new Error('Ancien mot de passe incorrect')
  }
  
  const comptes = getComptesTest()
  comptes[identifiant].motDePasse = nouveauMotDePasse
  localStorage.setItem('mombongo_test_comptes', JSON.stringify(comptes))
  
  console.log('✅ MODE TEST: Mot de passe changé')
  return true
}

/**
 * Afficher tous les comptes de test (debug)
 */
export function afficherComptesTest() {
  if (!TEST_MODE) return
  
  const comptes = getComptesTest()
  console.log('📋 Comptes de test disponibles:')
  console.table(Object.keys(comptes).map(id => ({
    identifiant: id,
    motDePasse: comptes[id].motDePasse,
    societe: comptes[id].societe.nomSociete
  })))
}

export default {
  TEST_MODE,
  sauvegarderCompteTest,
  verifierCompteTest,
  loginTest,
  updateMotDePasseTest,
  afficherComptesTest,
  getComptesTest
}

