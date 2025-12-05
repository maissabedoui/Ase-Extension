document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('list');
  const clearAll = document.getElementById('clearAll');

  chrome.storage.sync.get('blocked', data => {
    const blocked = data.blocked || {};
    const domains = Object.keys(blocked).sort();

    if (domains.length === 0) {
      list.innerHTML = '<p class="text-center text-gray-500">Aucun site nettoyé pour le moment.</p>';
      return;
    }

    domains.forEach(domain => {
      const selectors = blocked[domain];
      const div = document.createElement('div');
      div.className = 'site';
      div.innerHTML = `
        <div class="flex justify-between items-center">
          <strong>${domain}</strong>
          <span class="count">${selectors.length} élément(s) masqué(s)</span>
        </div>
        <button class="btn mt-3 reset-site" data-domain="${domain}">Supprimer le nettoyage de ce site</button>
      `;
      list.appendChild(div);
    });
  });

  // Reset un site
  list.addEventListener('click', e => {
    if (e.target.classList.contains('reset-site')) {
      const domain = e.target.dataset.domain;
      if (confirm(`Supprimer tout le nettoyage de ${domain} ?`)) {
        chrome.storage.sync.get('blocked', data => {
          delete data.blocked[domain];
          chrome.storage.sync.set({blocked: data.blocked}, () => location.reload());
        });
      }
    }
  });

  // Tout supprimer
  clearAll.onclick = () => {
    if (confirm("Êtes-vous sûr de TOUT supprimer ? Cette action est irréversible.")) {
      chrome.storage.sync.clear(() => {
        list.innerHTML = '<p class="text-center text-green-600 font-bold">Tout a été supprimé !</p>';
      });
    }
  };
});