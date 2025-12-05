# 🧹 Ase – Nettoie le web comme toi tu le sens

Défi : **Platon Formation – Nuit de l’Info**  
Extension Chrome/Firefox pour nettoyer les sites web selon vos besoins.

---

## 🎯 Objectif

L’extension permet à l’utilisateur de **masquer définitivement** des éléments gênants sur les pages web (bannières, images, encarts, pop-ups…).  
Chaque élément masqué est **sauvegardé par site** et appliqué automatiquement lors des visites suivantes.

---

## ⚡ Fonctionnalités

### Mode édition
- Activez le mode édition depuis le popup.
- Survolez les éléments de la page pour les sélectionner.
- Cliquez sur un élément pour le **masquer définitivement**.
- Confirmation visuelle avec notification “✓ Élément supprimé”.

### Masquage persistant
- Les éléments masqués sont **sauvegardés dans `chrome.storage.local`** par domaine.
- À chaque visite sur le même site, les éléments sont **masqués automatiquement**.

### Gestion / reset
- Depuis le popup ou la page d’options, l’utilisateur peut :
  - Voir les sites nettoyés
  - Réinitialiser un site (remettre tous les éléments visibles)
  - Réinitialiser tous les sites (reset global)

### Bonus
- Indicateur visuel sur la page pour le mode édition.
- Interface simple et intuitive.
- Possibilité de désactiver temporairement le nettoyage.

---

## 🧩 Installation

### Chrome
1. Télécharger le projet (ZIP ou GitHub).
2. Ouvrir Chrome → `Menu > Plus d’outils > Extensions`.
3. Activer le **Mode développeur**.
4. Cliquer sur **Charger l’extension non empaquetée**.
5. Sélectionner le dossier du projet.

### Firefox
1. Aller sur `about:debugging#/runtime/this-firefox`.
2. Cliquer sur **Charger un module complémentaire temporaire**.
3. Sélectionner `manifest.json`.

---

## 🧪 Utilisation

1. Cliquer sur l’icône de l’extension.
2. Appuyer sur **Activer le mode nettoyage**.
3. Sur la page, survoler et cliquer sur les éléments à cacher.
4. Recharger la page pour vérifier que les éléments restent masqués.
5. Pour désactiver temporairement le mode édition, cliquer à nouveau sur le bouton.

---

## 📁 Structure du projet

