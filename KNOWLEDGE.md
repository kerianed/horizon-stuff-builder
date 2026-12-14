# Horizon — carnet de connaissances de jeu

Ce document est un registre évolutif des données et mécaniques utiles au stuff builder. Chaque entrée distingue les données de Horizon, les indications du joueur, les règles historiques et les hypothèses. Ne pas traiter une hypothèse comme une mesure. Conserver les liens vers les fiches et les références aux captures (sans publier de captures privées).

## Règle permanente — enrichissement du builder à chaque analyse

- À chaque comparaison, recherche ou analyse Horizon, intégrer dans le même tour les données nouvelles vérifiées au projet, avec l'identifiant de la fiche, son URL, les valeurs brutes, les unités, les effets conditionnels et les sources disponibles. Dédupliquer et mettre à jour les entrées existantes plutôt que les écraser avec des données moins complètes.
- Corriger simultanément le catalogue et, lorsque nécessaire, le moteur de calcul et les affichages. Distinguer les points de score, les points de pourcentage, les multiplicateurs, les dégâts élémentaires fixes, les déclenchements et les caps. Ne jamais convertir des scores en pourcentages sans relation vérifiée.
- Conserver les données de référence séparément des hypothèses et des observations en jeu ; ne pas publier les captures, identifiants de personnage ni données personnelles du joueur.
- Valider les fichiers modifiés et la cohérence des données, puis publier la mise à jour dans ce dépôt. Si l'accès, la validation ou la publication échoue, signaler explicitement ce qui reste à intégrer ; ne jamais annoncer une mise à jour non réalisée.

## Priorité de simulation PvE
- Serveur Horizon, cap initial niveau 60 ; personnage Ursun, Agent et Ninja (Ninja actuellement), orientation dégâts physiques et farm PvE.
- Préférer une comparaison de builds à niveau, classe, race et conditions de combat identiques.
- Prendre en compte les statistiques naturelles, le stuff, les gemmes, enchantements, améliorations, sets, talents, compétences, familiers, passifs et buffs, ainsi que l'uptime et les caps lorsqu'ils sont connus.

## Règles mémorisées
| Mécanique | État | Application |
| --- | --- | --- |
| Dégâts critiques supplémentaires : cap 300 % | Indication joueur ; convention exacte à confirmer | Plafond sur les valeurs explicitement en % ; pas sur les points de score |
| Plusieurs gemmes identiques sur un même équipement | Indication joueur | Cumul dans la limite des châsses autorisées |
| Dual Pistols type Horizon 32 | Type attesté par l'archive Horizon ; occupation des deux mains indiquée par le joueur, pas encore confirmée en jeu | Main secondaire désactivée, objet et bonus inactifs |
| Armes classiques à deux mains et boucliers | Règle historique Eden Eternal | Incompatibles ; une arme à une main peut cohabiter avec bouclier ou arme à une main |
| Contribution d'ATK/M-ATK de l'arme secondaire : 30 % | Documentation classique, non confirmée Horizon | Non appliquée tant qu'elle n'est pas vérifiée |
| Conversions des attributs | Documentation classique, non confirmée Horizon | STR→ATK/Block, AGI→EVA/Parry/ATK SPD/Cast SPD, INT→M-ATK, LCK→CRIT/M-CRIT/ACC ; aucun taux en % déduit du score |
| Base raciale/classe | 21 classes historiques / 48 classes hypothétiques | 345 profils ; valeurs Horizon mesurées peuvent remplacer l'estimation |
| HP/MP naturels absolus | Inconnus | Ne pas inventer de valeurs confirmées |

## Sources
- Catalogue Horizon : https://eehorizon.com/database
- Dual Pistols type 32 : https://eehorizon.com/database/items?type=32
- Exemple Lightning Twins Horizon : https://eehorizon.com/database/items/65032
- Armes : https://edeneternal.fandom.com/wiki/Category:Weapons
- Attributs : https://edeneternal.fandom.com/wiki/Character_stat
- Familiers : https://edeneternal.fandom.com/wiki/Pet (système historique uniquement)

## À documenter
- Familiers Chibi du lancement : https://eehorizon.com/database/items?search=chibi — liste exacte, compétences, bonus du maître, bonus propres au familier, durée/cooldown, conditions, distinction combat/prière ; comparaison PvE à compléter à réception des fiches.
- Passifs, valeurs des compétences, progression naturelle par niveau, taux de critique et résistance, fortification, restrictions des gemmes et des enchantements.


## Familiers Chibi du lancement — 12/12/2026
Source : API Horizon en français. Coffret [50203](https://eehorizon.com/database/items/50203). Consultation complète : 53/53 familiers dans le coffret, 42 profils uniques (variantes cosmétiques avec effet textuel identique), 212 entrées de compétences dont passifs, 159 prières. L'ensemble des réponses JSON est conservé dans [data/chibi-pets-fr.json](data/chibi-pets-fr.json). 
- Le coffret permet deux relances sans risque, puis une troisième à 30 % de risque de perdre coffre et récompense en attente. Aucun taux individuel par familier indiqué ; ne pas supposer équiprobabilité.
- Comparer séparément les effets invoqués (permanents tant que le familier est actif), les compétences temporaires (uptime inconnu) et les options de prière. Ne pas additionner invoqué et prière ni les trois prières sans vérifier leur règle de coexistence. Dégâts de base et CD des compétences non indiqués dans l'API du familier ; pas de DPS exact.
- Recommandation Ursun Agent PvE : Riven (63078) meilleur compromis proposé : ATK +4 % invoqué, buff ATK +4 % et réduction des dégâts reçus de 8 % pendant 8 s, DEF ennemi -12 % sur 12 m durant 8 s ; prière ATK +8 %, STR/AGI +7 %, résistances physiques +6 %. DEF -12 % ne signifie pas gain de dégâts de 12 %.
- Yone (63109) très bon profil DPS et prière offensive ; Zed (63119/63120/63121) critique, buff CRIT, vulnérabilité ennemie ; Miss Fortune (63068) rush mobilité et ATK ; Aatrox (63001/63003) zone DEF -12 % et sustain ; Briar (63021/63023) sustain et buff ATK/ATK SPD.
- Variantes de skins à compétences/prière textuellement identiques : Aatrox, Annie, Ashe, Blitzcrank, Briar, Irelia, Jhin, Jinx, Malphite (2 chacune), Zed (3). L'identité des valeurs de dégâts/cooldowns non exposées doit encore être confirmée.
- Prières offensives à surveiller : Yone, Zed, Katarina, Briar, Irelia, Vi, Aatrox. Le taux de critique et le DMG CRIT sont distincts ; à 300 % de dégâts critiques le surplus ne profite pas au build.

### Correction de méthodologie — familiers
- Règle confirmée par le joueur : mode attaque/invoqué OU mode prière, jamais simultanément. Les prières n'influencent pas le classement attaque. Le moteur V0.9 applique déjà cette exclusivité. Le nombre de prières actives simultanément reste à confirmer ; une est simulée par défaut.
- Pour un Agent PvE orienté DPS/rush, les résistances personnelles ne sont pas un critère offensif. Elles ne servent qu'à maintenir la survie/uptime.
- Révision du classement attaque (indicatif, CD/dégâts et impact vitesse d'attaque sur combos non établis) : Riven ; Miss Fortune ; Yone ; Tristana ; Zed ; Aatrox ; Akali ; Briar ; Caitlyn ; Irelia. Tristana (63097) : précision +3 %, ATK SPD +3 % permanents, ATK SPD +12 % pendant 8 s, compétences physiques 4 m / 6 m, renversement sans effet boss ; prières ATK SPD +10 %, CRIT +6 %, précision +9 %. Ne pas écarter Tristana lors d'un tirage.
- En prière : comparer les options seules selon manque du build (ATK +8 %, taux CRIT +6 %, ATK SPD +10 %, DMG CRIT +12 % sous plafond, précision +9 % si nécessaire). Briar, Irelia, Yone, Tristana et Yasuo offrent une bonne flexibilité. Ne pas traiter les trois options comme un cumul confirmé.

## Correction vérifiée — collier Aziz (ID 35441)
- CRIT DMG +8 et CRIT +18 : points bruts de fiche, pas +8 % multiplicatifs ni +18 points de pourcentage de chance critique. La conversion en valeur affichée en jeu reste à mesurer.
- Effet 54686 : +63 dégâts sacrés lors de l'attaque (l'anglais précise Holy DMG ; le français affiche seulement DMG). Ni +63 P-ATK, ni +63 %. Fréquence d'application et interactions avec les attaques multiples non confirmées.
- Source : https://eehorizon.com/database/items/35441 ; réponses JSON anglaise et française conservées dans le catalogue.
- Pour évaluer une amélioration, comparer les statistiques affichées avant/après, toutes conditions étant égales, et tenir compte du taux critique, des procs et de l'équipement remplacé.

## Comparaison PvE — colliers orange de réputation (Ninja physique, niveau 60)
- Comparer à emplacement vide si demandé, sans soustraire un collier fictif. Aziz (35441) et Popper (32563) partagent STR +12, LCK +4 et CRIT +18 (score). Aziz apporte AGI +8, CRIT DMG +8 et +63 dégâts sacrés à l'attaque ; Popper apporte WIS +8, EVA +26, résistance glace +8, HP et MP +328 au lieu de +320, et un proc AGI +165 / LCK +82 de 10 s à 5 % lors d'une attaque ou compétence. Pour un Ninja à faible taux critique qui recherche aussi la survie, Popper est le choix polyvalent provisoire si le proc se déclenche régulièrement ; Aziz est une alternative permanente. Le classement DPS n'est pas mesuré. Killing Necklace (30916) exclu du filtre réputation : recette de craft.
- Calcul de la composante critique : facteur moyen = 1 + chance critique × (multiplicateur critique − 1). Gain relatif = nouveau facteur / ancien facteur − 1. Les scores bruts doivent être convertis avec une formule de niveau/classe validée ; ne pas supposer que +8 CRIT DMG vaut forcément +8 points de pourcentage.
- Uptime illustratif d'un proc de 5 % pendant 10 s, si essais indépendants réguliers et rafraîchissement autorisé : 1 − 0,95^(10 × fréquence d'essais/s). Un essai par seconde donne environ 40 %, deux par seconde 64 %. La fréquence réelle et les règles de déclenchement/rafraîchissement doivent être mesurées. Ne pas traiter une chance de proc de 5 % comme un uptime de 5 %.
