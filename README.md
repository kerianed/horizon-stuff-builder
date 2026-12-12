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

## V0.6 — Statistiques naturelles
- 21 classes / 105 combinaisons race-classe historiques (wiki EN et guide brésilien 2012). Les sources sont accessibles dans le panneau Base du personnage.
- Le niveau du personnage est utilisé pour un scénario de progression réglable (10 au niveau 1, +1 à +2 par niveau avant coefficient, arrondi illustratif). Ce scénario n'est **pas** validé pour Horizon. Les HP/MP naturels restent inconnus.
- Les profils mesurés sont saisis par combinaison classe/race/niveau, partagés entre les builds et exportés avec eux. Les scores secondaires de base explicitement saisis ne sont pas recalculés une seconde fois.
- Les conversions classiques des attributs en scores sont désactivables. Pas de formule inventée pour les taux, les soins, les HP/MP ou le DPS. Les pourcentages explicites de dégâts critiques sont plafonnés à 300 %.
- Sources : https://edeneternal.fandom.com/wiki/Character_stat ; https://eden-eternal.fandom.com/fr/wiki/Caract%C3%A9ristiques ; tables raciales référencées dans le moteur. L'Agent et les autres classes non documentées n'héritent pas des valeurs d'une autre classe.

## V0.7 — Hypothèses pour les 48 classes restantes
- Les 69 classes × 5 races (345 profils) sont maintenant couvertes : 105 coefficients historiques et 240 profils hypothétiques.
- `ESTIMATE_RULES` dans le moteur définit pour chaque classe non documentée les classes de référence pondérées et les 7 ajustements en points de coefficient (HP, MP, STR, AGI, INT, WIS, LCK).
- Ces hypothèses utilisent les archétypes et les différences raciales déjà présentes dans les tables de référence. Elles ne sont ni extraites de Horizon ni validées en jeu. Le modèle et les coefficients sont visibles dans le panneau Base du personnage, et remplaçables par des valeurs saisies.
- Les HP/MP absolus restent inconnus (seuls leurs coefficients sont disponibles), et les taux de critique ne sont pas déduits des scores sans formule confirmée.

## V0.8 — Occupation des mains
- Les armes classiques à deux mains désactivent la main secondaire, y compris dans les calculs, les sets et la liste de farm.
- Les Dual Pistols (type Horizon 32), Pike, Nunchaku, Sickleshot et Shuriken sont traités à titre conservateur comme deux mains, avec mention explicite « à confirmer ». La catégorie des Dual Pistols est attestée par l'archive Horizon ; le nombre de mains n'a pas été vérifié directement en jeu.
- Une main secondaire ne peut accepter que les armes à une main ou les boucliers. Les boucliers sont exclus de la main principale. Les armes ne peuvent pas occuper une autre pièce d'équipement.
- L'équipement secondaire précédent est conservé (inactif, sans aucun bonus) et rétabli si le joueur revient à une arme à une main.
- Sources classiques : https://edeneternal.fandom.com/wiki/Category:Weapons ; https://edeneternal.fandom.com/wiki/Category:Shields ; https://eden-eternal.fandom.com/fr/wiki/Armes. Le coefficient d'attaque de 30 % de la main secondaire mentionné dans la documentation classique n'est pas appliqué tant que son équivalence Horizon n'a pas été confirmée.

## V0.9 — Familiers Chibi
- Les 53 fiches du coffret Horizon 50203, enregistrées dans `data/chibi-pets-fr.json`, sont automatiquement fusionnées au catalogue par ID (y compris les variantes).
- L'emplacement Familier est visible parmi les équipements. Son éditeur affiche les compétences, le passif et les trois prières.
- Modes exclusifs : invoqué, prière (une prière sélectionnée par défaut), inactif. Simuler les trois prières ensemble est une option explicitement hypothétique.
- Les 212 entrées de passifs/prière sont interprétées en pourcentages distincts des points. Aucun multiplicateur de score ni cumul de prières n'est supposé. Les buffs temporaires, dégâts, temps de recharge et durabilité ne sont pas simulés automatiquement.
- Les pourcentages de dégâts critiques suivent le même plafond 300 %. Les données de chaque build, mode et prière sont sauvegardées localement.
