# Horizon Stuff Builder

Application web non officielle de simulation d'équipement pour Eden Eternal Horizon.

**Site :** https://kerianed.github.io/horizon-stuff-builder/

## Utilisation

Le site fonctionne directement dans le navigateur, sans serveur Python, abonnement ou compte supplémentaire. Les builds A/B sont sauvegardés localement et exportables.

Ce dépôt public contient uniquement le logiciel et un petit catalogue de démonstration fictif. Il ne contient pas les données collectées sur Horizon, son archive SQLite, ses fiches HTML, ses assets ou des identifiants.

Le bouton **Importer catalogue privé** charge un fichier JSON compatible préparé hors ligne. Celui-ci est conservé dans IndexedDB sur cet appareil, sans transfert au serveur. L'import n'envoie aucune donnée à GitHub.

## Architecture / maintenance

- `index.html` : application web statique.
- `engine.js` : moteur de calcul, unités, validation partielle et classement pondéré.
- `catalog.json` : exemples fictifs pour tester les fonctionnalités.
- GitHub Pages déploie la branche `main` depuis la racine. Les mises à jour du code ne nécessitent aucune réinstallation.

## État de développement

Sommes directes, répétition de gemmes, plafond explicite de 300 % de dégâts critiques supplémentaires et classement pondéré. Les règles complètes de fortification, talents, procs, formules PvE/PvP et BiS restent à vérifier. Les valeurs brutes et les pourcentages ne sont pas confondus. Aucune valeur manquante de jeu n'est inventée.
