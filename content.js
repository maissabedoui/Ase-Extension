let editMode = false;
let hiddenCount = 0;

// Fonction pour obtenir un sélecteur unique pour un élément
function getUniqueSelector(el) {
  if (el.id) return `#${el.id}`;
  
  let path = [];
  while (el && el.nodeType === Node.ELEMENT_NODE) {
    let selector = el.nodeName.toLowerCase();
    
    if (el.className) {
      selector += '.' + Array.from(el.classList).join('.');
    }
    
    let sibling = el;
    let nth = 1;
    while (sibling.previousElementSibling) {
      sibling = sibling.previousElementSibling;
      if (sibling.nodeName.toLowerCase() === selector.split('.')[0]) nth++;
    }
    
    if (nth > 1) selector += `:nth-of-type(${nth})`;
    
    path.unshift(selector);
    el = el.parentElement;
    
    if (path.length > 3) break; // Limite la profondeur
  }
  
  return path.join(' > ');
}

// Fonction pour cacher un élément et sauvegarder
async function hideElement(el) {
  const selector = getUniqueSelector(el);
  const hostname = window.location.hostname;
  
  // Récupérer les données existantes
  const data = await chrome.storage.local.get(hostname);
  const siteData = data[hostname] || { selectors: [], count: 0 };
  
  // Ajouter le nouveau sélecteur
  if (!siteData.selectors.includes(selector)) {
    siteData.selectors.push(selector);
    siteData.count++;
  }
  
  // Sauvegarder
  await chrome.storage.local.set({ [hostname]: siteData });
  
  // Cacher l'élément
  el.style.display = 'none';
  hiddenCount = siteData.count;
}

// Fonction pour réappliquer les éléments cachés au chargement
async function applyHiddenElements() {
  const hostname = window.location.hostname;
  const data = await chrome.storage.local.get(hostname);
  const siteData = data[hostname];
  
  if (siteData && siteData.selectors) {
    siteData.selectors.forEach(selector => {
      try {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          el.style.display = 'none';
        });
      } catch (e) {
        console.warn('Sélecteur invalide:', selector);
      }
    });
    hiddenCount = siteData.count;
  }
}

// Appliquer les éléments cachés au chargement de la page
applyHiddenElements();

// Gestion du mode édition
document.addEventListener('click', async (e) => {
  if (!editMode) return;
  
  e.preventDefault();
  e.stopPropagation();
  
  const target = e.target;
  await hideElement(target);
  
  // Afficher une confirmation visuelle
  const flash = document.createElement('div');
  flash.textContent = '✓ Élément supprimé';
  flash.style.cssText = 'position:fixed;top:20px;right:20px;background:#10b981;color:white;padding:12px 20px;border-radius:8px;z-index:999999;font-family:system-ui;box-shadow:0 4px 12px rgba(0,0,0,0.3);';
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 2000);
}, true);

// Écouter les messages du popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'toggleEdit') {
    editMode = !editMode;
    document.body.style.cursor = editMode ? 'crosshair' : 'default';
    
    if (editMode) {
      document.body.style.outline = '3px solid #10b981';
    } else {
      document.body.style.outline = 'none';
    }
  }
  
  if (msg.action === 'getCount') {
    sendResponse({ count: hiddenCount });
  }
  
  return true;
});