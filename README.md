# Horizon Stuff Builder

Application web non officielle de simulation d'équipement pour Eden Eternal Horizon.

**Site :** https://kerianed.github.io/horizon-stuff-builder/

Le logiciel fonctionne dans le navigateur sans serveur Python. Les builds sont conservés localement. Un catalogue initial intégré présente les références et les statistiques numériques actuellement collectées ; la couverture est partielle. Les sources rapportées et vérifiées sont distinguées. Aucun identifiant, cookie, archive HTML ou fichier SQLite ne fait partie du dépôt.

Le catalogue public est chargé automatiquement, sans téléchargement manuel. Les données complémentaires privées sont importables au format JSON pour une utilisation locale.

## Maintenance
- `index.html` : application web statique.
- `engine.js` : moteur de calcul, unités, validation partielle et classement pondéré.
- `catalog.json`, `items-*.json` : catalogue intégré compact.
- GitHub Pages déploie automatiquement les commits de `main`.

Le projet demeure en développement : la database complète, les règles de fortification, procs et le calcul exact du DPS/BiS restent à vérifier.
