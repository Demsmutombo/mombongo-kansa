/**
 * 📦 STOCK MANAGER - Gestion dynamique des stocks
 * Mombongo - Plateforme de Gestion
 */

// Configuration API
const API_BASE_URL = 'https://mombongo.asdc-rdc.org';
const API_STOCKS = '/api/Stocks';
const API_ARTICLES = '/api/Articles';
const PROXY_URL = 'http://localhost:3000';

// Variables globales
let allStocks = [];
let allArticles = [];
let stocksMap = new Map(); // Map pour accès rapide: idArticle -> stock

// Fonction pour obtenir les headers
function getHeaders() {
  const token = localStorage.getItem('mombongo_auth_token');
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
}

/**
 * Charger tous les stocks depuis l'API
 */
async function loadAllStocks() {
  try {
    console.log('📦 Chargement des stocks...');
    
    const response = await fetch(`${PROXY_URL}${API_STOCKS}`, {
      method: 'GET',
      headers: getHeaders(),
      mode: 'cors'
    });
    
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    
    const data = await response.json();
    allStocks = Array.isArray(data) ? data : (data.$values || data.data || []);
    
    // Créer la map pour accès rapide
    stocksMap.clear();
    allStocks.forEach(stock => {
      const idArticle = stock.idArticle || stock.articleId;
      if (idArticle) {
        stocksMap.set(idArticle.toString(), stock);
      }
    });
    
    console.log(`✅ ${allStocks.length} stocks chargés`);
    return allStocks;
    
  } catch (error) {
    console.error('❌ Erreur chargement stocks:', error);
    throw error;
  }
}

/**
 * Charger tous les articles depuis l'API
 */
async function loadAllArticles() {
  try {
    console.log('📋 Chargement des articles...');
    
    const response = await fetch(`${PROXY_URL}${API_ARTICLES}`, {
      method: 'GET',
      headers: getHeaders(),
      mode: 'cors'
    });
    
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    
    const data = await response.json();
    allArticles = Array.isArray(data) ? data : (data.$values || data.data || []);
    
    console.log(`✅ ${allArticles.length} articles chargés`);
    return allArticles;
    
  } catch (error) {
    console.error('❌ Erreur chargement articles:', error);
    throw error;
  }
}

/**
 * Obtenir le stock d'un article spécifique
 * @param {number|string} idArticle - ID de l'article
 * @returns {object|null} - Objet stock ou null
 */
function getStockByArticle(idArticle) {
  return stocksMap.get(idArticle.toString()) || null;
}

/**
 * Obtenir la quantité en stock d'un article
 * @param {number|string} idArticle - ID de l'article
 * @returns {number} - Quantité en stock
 */
function getStockQuantity(idArticle) {
  const stock = getStockByArticle(idArticle);
  if (!stock) return 0;
  
  const quantity = parseFloat(stock.quantiteStock || stock.quantite || 0);
  return isNaN(quantity) ? 0 : quantity;
}

/**
 * Vérifier si un article a un stock suffisant
 * @param {number|string} idArticle - ID de l'article
 * @param {number} quantiteRequise - Quantité demandée
 * @returns {boolean} - true si stock suffisant
 */
function hasEnoughStock(idArticle, quantiteRequise) {
  const quantiteDisponible = getStockQuantity(idArticle);
  return quantiteDisponible >= quantiteRequise;
}

/**
 * Obtenir le prix de vente d'un article depuis le stock
 * @param {number|string} idArticle - ID de l'article
 * @returns {number} - Prix de vente
 */
function getStockPrice(idArticle) {
  const stock = getStockByArticle(idArticle);
  if (!stock) return 0;
  
  const price = parseFloat(stock.prixVentHT || stock.prixVente || 0);
  return isNaN(price) ? 0 : price;
}

/**
 * Calculer le montant total pour une quantité
 * @param {number|string} idArticle - ID de l'article
 * @param {number} quantite - Quantité
 * @returns {number} - Montant total
 */
function calculateTotal(idArticle, quantite) {
  const prix = getStockPrice(idArticle);
  return prix * quantite;
}

/**
 * Mettre à jour le stock après une réservation
 * @param {number|string} idArticle - ID de l'article
 * @param {number} quantite - Quantité à déduire
 * @returns {Promise<object>} - Stock mis à jour
 */
async function updateStockAfterReservation(idArticle, quantite) {
  try {
    const stock = getStockByArticle(idArticle);
    if (!stock) {
      throw new Error(`Stock introuvable pour l'article ${idArticle}`);
    }
    
    const currentQuantity = parseFloat(stock.quantiteStock || 0);
    const newQuantity = currentQuantity - quantite;
    
    if (newQuantity < 0) {
      throw new Error(`Stock insuffisant. Disponible: ${currentQuantity}, Demandé: ${quantite}`);
    }
    
    console.log(`📦 Mise à jour stock article ${idArticle}: ${currentQuantity} → ${newQuantity}`);
    
    // Préparer les données pour la mise à jour
    const updatedStock = {
      ...stock,
      idStock: parseInt(stock.idStock),
      idArticle: parseInt(stock.idArticle),
      idSite: parseInt(stock.idSite),
      quantiteStock: parseFloat(newQuantity),
      prixAchat: parseFloat(stock.prixAchat || 0),
      prixVentHT: parseFloat(stock.prixVentHT || 0),
      seuilAlerte: parseInt(stock.seuilAlerte || 0)
    };
    
    // Appel API PUT pour mettre à jour
    const response = await fetch(`${PROXY_URL}${API_STOCKS}/${stock.idStock}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updatedStock)
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur HTTP ${response.status}`);
    }
    
    // Mettre à jour localement
    stock.quantiteStock = newQuantity.toString();
    stocksMap.set(idArticle.toString(), stock);
    
    console.log(`✅ Stock mis à jour avec succès`);
    
    // Vérifier le seuil d'alerte
    checkStockAlert(idArticle);
    
    return stock;
    
  } catch (error) {
    console.error('❌ Erreur mise à jour stock:', error);
    throw error;
  }
}

/**
 * Vérifier si le stock est en dessous du seuil d'alerte
 * @param {number|string} idArticle - ID de l'article
 * @returns {boolean} - true si alerte
 */
function checkStockAlert(idArticle) {
  const stock = getStockByArticle(idArticle);
  if (!stock) return false;
  
  const quantity = parseFloat(stock.quantiteStock || 0);
  const seuil = parseFloat(stock.seuilAlerte || 0);
  
  if (quantity <= seuil) {
    console.warn(`⚠️  ALERTE STOCK: Article ${idArticle} - Quantité: ${quantity}, Seuil: ${seuil}`);
    return true;
  }
  
  return false;
}

/**
 * Obtenir tous les articles avec stock bas
 * @returns {Array} - Liste des articles en alerte
 */
function getLowStockArticles() {
  return allStocks.filter(stock => {
    const quantity = parseFloat(stock.quantiteStock || 0);
    const seuil = parseFloat(stock.seuilAlerte || 0);
    return quantity <= seuil;
  });
}

/**
 * Formater les informations de stock pour l'affichage
 * @param {number|string} idArticle - ID de l'article
 * @returns {object} - Informations formatées
 */
function formatStockInfo(idArticle) {
  const stock = getStockByArticle(idArticle);
  const quantity = getStockQuantity(idArticle);
  const price = getStockPrice(idArticle);
  const isLow = checkStockAlert(idArticle);
  
  return {
    idArticle: idArticle,
    quantite: quantity,
    prix: price,
    disponible: quantity > 0,
    alerte: isLow,
    badge: quantity > 0 ? (isLow ? 'warning' : 'success') : 'danger',
    texte: quantity > 0 ? (isLow ? 'Stock bas' : 'En stock') : 'Rupture',
    details: stock
  };
}

/**
 * Créer un badge HTML pour afficher le stock
 * @param {number|string} idArticle - ID de l'article
 * @returns {string} - HTML du badge
 */
function createStockBadge(idArticle) {
  const info = formatStockInfo(idArticle);
  
  return `
    <span class="badge bg-gradient-${info.badge}" title="Quantité en stock: ${info.quantite}">
      <i class="material-symbols-rounded text-xs">inventory_2</i>
      ${info.quantite} ${info.texte}
    </span>
  `;
}

/**
 * Créer un indicateur de stock détaillé
 * @param {number|string} idArticle - ID de l'article
 * @returns {string} - HTML de l'indicateur
 */
function createStockIndicator(idArticle) {
  const info = formatStockInfo(idArticle);
  const percentage = Math.min(100, (info.quantite / 50) * 100); // Assuré sur 50 max
  
  return `
    <div class="stock-indicator mb-2">
      <div class="d-flex justify-content-between align-items-center mb-1">
        <span class="text-xs text-secondary">Stock disponible</span>
        <span class="text-xs font-weight-bold">${info.quantite} unités</span>
      </div>
      <div class="progress" style="height: 6px;">
        <div class="progress-bar bg-gradient-${info.badge}" 
             role="progressbar" 
             style="width: ${percentage}%" 
             aria-valuenow="${info.quantite}" 
             aria-valuemin="0" 
             aria-valuemax="50">
        </div>
      </div>
      ${info.alerte ? '<small class="text-warning mt-1 d-block"><i class="material-symbols-rounded text-xs">warning</i> Stock bas</small>' : ''}
    </div>
  `;
}

/**
 * Initialiser le gestionnaire de stocks
 */
async function initStockManager() {
  try {
    console.log('🚀 Initialisation du gestionnaire de stocks...');
    
    // Charger les données en parallèle
    await Promise.all([
      loadAllStocks(),
      loadAllArticles()
    ]);
    
    console.log('✅ Gestionnaire de stocks initialisé');
    console.log(`📊 ${allStocks.length} stocks | ${allArticles.length} articles`);
    
    // Vérifier les stocks bas
    const lowStock = getLowStockArticles();
    if (lowStock.length > 0) {
      console.warn(`⚠️  ${lowStock.length} article(s) avec stock bas`);
    }
    
    return {
      stocks: allStocks,
      articles: allArticles,
      lowStock: lowStock
    };
    
  } catch (error) {
    console.error('❌ Erreur initialisation stocks:', error);
    throw error;
  }
}

/**
 * Rafraîchir les données de stock
 */
async function refreshStocks() {
  console.log('🔄 Rafraîchissement des stocks...');
  return await loadAllStocks();
}

// Exporter les fonctions
window.StockManager = {
  init: initStockManager,
  refresh: refreshStocks,
  getStock: getStockByArticle,
  getQuantity: getStockQuantity,
  getPrice: getStockPrice,
  hasEnough: hasEnoughStock,
  calculateTotal: calculateTotal,
  updateAfterReservation: updateStockAfterReservation,
  checkAlert: checkStockAlert,
  getLowStock: getLowStockArticles,
  formatInfo: formatStockInfo,
  createBadge: createStockBadge,
  createIndicator: createStockIndicator,
  getAllStocks: () => allStocks,
  getAllArticles: () => allArticles
};

console.log('✅ Stock Manager chargé');

