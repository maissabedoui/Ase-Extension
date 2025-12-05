document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleBtn');
  const siteName = document.getElementById('siteName');
  const counter = document.getElementById('counter');

  // Met à jour le nom du site et le compteur
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    const hostname = new URL(tabs[0].url).hostname;
    siteName.textContent = hostname;
    chrome.tabs.sendMessage(tabs[0].id, {action: 'getCount'}, (response) => {
      counter.textContent = (response?.count || 0) + ' éléments virés';
    });
  });

  toggleBtn.addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {action: 'toggleEdit'});
      toggleBtn.textContent = toggleBtn.textContent.includes('Activer') ? 'Mode actif – Cliquez pour arrêter' : 'Activer le mode nettoyage';
      toggleBtn.classList.toggle('bg-red-600');
      toggleBtn.classList.toggle('bg-green-600');
    });
  });

 document.getElementById('openOptions')?.addEventListener('click', e => {
  e.preventDefault();
  chrome.runtime.openOptionsPage(); // ouvre la page d’options dans un nouvel onglet
});
});