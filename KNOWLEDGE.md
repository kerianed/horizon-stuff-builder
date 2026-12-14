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

## Trophées et capes niveau 0–60 — analyse complète
- 176/176 fiches type 40, 38/38 capes de qualité orange type 16, 105 capes indexées. Les objets de transformation, composants et Special Trophy consommables sont conservés sans être considérés équipables. Sculptures elfes : description Anura, compatibilité Ursun non vérifiée.
- Cape de réputation polyvalente : Cloud Cry Cloak (32530, Valencia Order 3400), DEF 145, STR 12, AGI 4, LCK 8, HP/MP 328, EVA 24, CRIT 17, glace 8 ; proc 5 % AGI +132 et dégâts obscurs +130 pendant 10 s. Cumuls avec Popper à vérifier. Les seuils de réputation issus du champ fame du JSON Horizon remplacent les valeurs historiques : Popper et Aziz 2000, Magnetic Ring 2000, Cloud Cry 3400.
- Trophées Ninja physique : Scion's Bloodlust Fire (35503, Trial: Crimson) LCK +42, P-ATK +250, proc CRIT score +249 ; Guillaume's Soul Essence (35517, Trial: Morticora) LCK +42, proc ATK +3054 et proc glace +120 ; Neondo's Imperial Contract (35512, Trial: Century), proc DEF cible -10 % et résistances élémentaires -5 ; Valmar (35513, Trial: Century) ACC +83 et proc DEF +1460/EVA +249 ; Robo VT080 (34950, Trial: Shale Cvrn) AGI +38, proc soin 1725 et dissipation ; Neondo's Devil Statue (34160, Century Party) proc soin 1725. Classement provisoire selon uptime, caps, compatibilité et effets de groupe ; ne pas assimiler points et pourcentages.
- Trophées de réputation : Crystal Anemoscope (35444, Hurricane Trade Union 2800) HP +312, CRIT +81 ; Champion Colossus (35208, Boulder 4900) DEF +520, MP +234 ; Electromagnetic Transducer (34103, Fantasy Researchers 2800) HP +272, proc ATK SPD +222 ; Holy King Badge (35212, Valencia Order 5000) MP +328, vitesse déplacement +10 %.
- Set léger Chevaliers du Temple niveau 60 Doomsday (290) : 2 pièces CRIT DMG et M-CRIT DMG +10 % ; 5 pièces STR et LCK +23 et 4 % double hit. Variante niveau 50 First Dawn (287) : 2 pièces STR +23 EVA +83 ; 5 pièces AGI +12, malice -4 %, P-ATK +217. Ne pas supposer laquelle est équipée sans confirmation.
- Les 9 fiches brutes de monstres sources sont archivées avec les coordonnées exactes. Les procs restent descriptifs, et les effets de set ne sont pas automatiquement appliqués tant que leur moteur n'est pas validé.

## Préférence temporaire de progression — Ninja PvE
- Tous les objets de Trial restent référencés et sélectionnables dans le builder : ne jamais les supprimer. Pour les recommandations actuelles du joueur uniquement, éviter les Trials jugés trop haut niveau et proposer les donjons classiques <Party>, les boss accessibles et les achats de réputation. Réévaluer lorsque le joueur sera prêt.
- Bob Johnson's Heavy Iron Footcuff (34163, Manor Party X132 Y78) : AGI +41 et proc CRIT score +246 (5 %, 10 s). Banks Johnson's Duplicate Key (34164, Manor Party X128 Y78) : proc ATK +2560 (5 %, 10 s). Duo DPS hors Trial. Pour la survie, Neondo's Devil Statue (34160, Century Party) : proc soin 1725 (5 %), ou Donatello's Head Skull (34050, Crooked Vein Party) : proc DEF +2556 (5 %). Crystal Anemoscope et Champion Colossus : progression par réputation sans Trial.

## Trials ciblés : Crimson, Century, Manor, Eroda, Morticora
- Sur demande explicite du joueur, comparer ces cinq Trials niveau 60, sans pour autant annuler sa préférence générale de progression hors Trial. 17 trophées principaux vérifiés et listes de loot / cartes archivées.
- Priorité DPS : Scion (35503, Crimson X154 Y28, LCK +42, P-ATK +250, proc CRIT score +249) et Guillaume (35517, Morticora X74 Y52, LCK +42, proc ATK +3054 et glace +120). Neondo (35512, Century X175 Y300, baisse DEF cible -10 % et résistances élémentaires -5) intéressant pour le groupe, si le débuff s'applique et se cumule. Valmar (35513, Century) pour survie/ACC, Jiro (35515, Eroda) ATK SPD et triple attaque, Garrot (35504, Crimson) STR et vitesse d'attaque ; Jala (35509, Manor) dispel et déplacement, pas une priorité DPS. Skleros (34166) défensif, Robin (35506) blocage peu pertinent pour Ninja sans blocage utilisable. Ne pas traiter Bob/Banks de Manor normal comme leurs variantes Trial (effets distincts).
- Les fiches de trophées ont classes=[] ; les entrées de loot associent cependant une classe à chaque trophée : conserver cette métadonnée séparément, ne pas conclure à une restriction d'équipement ni promettre une règle de drop sans vérification en jeu. Taux de drop non publié par les fiches consultées.

## Azuria — région Horizon et accessoires (14 décembre 2026)
- Azuria est une région endgame de farm en monde ouvert, via un portail d'Aven annoncé par les développeurs. Annonce de lancement : https://forum.ragezone.com/threads/officially-open-eden-eternal-horizon-servers-live-integrated-database-social-network-azuria-classes-cap-60-hd-client-no-p2w.1279704/ ; contenu annoncé après lancement, disponibilité en jeu non confirmée au 14/12/2026. La carte correspondante est Glowing Floodplain / Plaine Resplendissante (963). Le portail de sortie de la carte est X251 Y322 ; ne pas le confondre avec l'entrée à Aven.
- Accessoires qualité 8 : Ring of the Oath Horizon (65001) 8 % double strike ; Heart of Aurora Horizon (65002) 10 % de chance de réduire la DEF cible de 20 % pendant 10 s, soins effectués +5 % ; Wing of Dusk Horizon (65003) 8 % triple strike. Sources : 18 monstres niveau 60 de la carte et coffre d'Iridia (65014), sans taux de loot des monstres connu.
- Iridia (27118), X711 Y190. Le coffre indique 95 % butin commun et 5 % accessoire Horizon ou prisme pour un tirage ; liste d'objets de la fiche du boss vide, lien établi par fiche du coffre. Les développeurs annoncent récompense par courrier à chaque participant du world boss ; conditions effectives à vérifier.
- Prisme de réfraction (65004) relance les cinq enchantements aléatoires sans modifier pourcentage, stats de base et fortification ; Prisme de résonance (65060) relance le pourcentage entre 100 et 150 sans modifier enchantements, stats de base et fortification. Les deux viennent du coffre. Ne pas traiter les 5 enchantements comme connus ni présumer comment le pourcentage s'applique en calcul.
- 19 monstres, carte FR/EN, accessoires/prismes/coffre intégrés avec JSON bruts et sources. Point de départ farm conseillé : crabes et paons, au vu des nombreux spawns, rendement effectif non mesuré.

- Accès Azuria : le PNJ Portail de chaîne / Warp Portal (50360) est effectivement présent à Aven X220 Y299 et sur la Plaine Resplendissante X251 Y322. Vérifier la destination Azuria/Plaine Resplendissante dans son interface ; la base ne liste pas les destinations et l'ouverture live n'est pas confirmée.

## Guide de progression accessoires Horizon — Ninja Ursun PvE
- Le joueur confirme avoir trouvé Azuria en jeu. Ce constat est distinct d'une vérification générale de la date d'ouverture.
- Ordre de farm proposé : cape 65003 (triple strike 8 %, DEF/ACC/CRIT permanents), collier 65002 (proc DEF cible -20 % pendant 10 s à 10 %), premier anneau 65001 (double strike 8 %), puis second anneau si l'équipement simultané et les procs identiques sont compatibles. Ne pas présumer qu'un double anneau cumule deux procs. Conserver Fire Soul ou Magnetic selon besoin et vérifier les interactions (collier Horizon et débuff Fire Soul ; proc CRIT Magnetic). Ne pas convertir ces procs en % DPS sans coefficients des coups supplémentaires, compétences éligibles, cumul et règles de déclenchement.
- Farm : les 14 espèces ordinaires de la carte ont environ 16 284–16 286 HP et les mêmes 3 accessoires listés ; 4 mini-boss ont 89 574 HP, Iridia 1 221 435 HP. Prioriser kills/min sur les paons/crabes, pas le boss sauf avantage de loot mesuré. Les probabilités de drop des monstres, respawn et temps de réapparition d'Iridia ne sont pas publiés. Le coffre indique 5 % pour l'ensemble accessoires/prismes, pas 5 % par objet.
- Prismes séparés : 65004 relance les 5 enchantements simultanément ; 65060 relance le pourcentage 100–150 sans modifier les enchantements. Le catalogue ne fournit pas le pool, les valeurs ni la distribution des affixes ou des qualités ; ne pas inventer des seuils chiffrés de stats. Optimiser d'abord un ensemble complet, conserver les bons rolls, privilégier CRIT score/taux, P-ATK/STR, LCK, CRIT DMG selon cap 300 %, ACC si ratés, et AGI/DEF/HP si survie insuffisante. ATK SPD selon usage des attaques de base ; affixes à confirmer en jeu. Comparer les fiches réelles avant de relancer, privilégier les pièces de bonne qualité naturellement obtenues.

## Observation en jeu — Anneau du serment Horizon (65001)
- Préfixe Arcane, qualité 128 %, CRIT magique +21 affiché contrairement au JSON générique. Champs de base communs identiques à la fiche ; ne pas multiplier arbitrairement par 1,28. Les cinq enchantements observés sont régénération PV/PM +0,9 %, mouvement +1,1 %, résistances élémentaires +1,6 %, réduction coût PM +2 %, LCK +3 points. Échantillon isolé, sans preuve de maximum ou de restriction par emplacement.
- Pour Ninja physique : passif double frappe 8 % intéressant et qualité de départ correcte ; affixes principalement utilitaires, LCK +3 seul bonus offensif direct. Conserver et tester en farm en remplacement du Fire Soul Ring (garder Magnetic pour le critique) ; rôle du Fire Soul pour les boss à conserver en alternative, selon application du débuff. Ne relancer qu'après avoir testé les gains et disposé d'une réserve de prismes ; la réfraction remplace les cinq affixes en bloc.

- Tri des drops Horizon pour Ninja physique : comparer d'abord les attributs réellement affichés et les cinq affixes utiles (CRIT physique, P-ATK, STR, LCK, CRIT DMG sous plafond), puis la qualité ; Arcane +21 M-CRIT observé est moins adapté. Les noms et valeurs des autres préfixes restent inconnus. Conserver les bons exemplaires et tester le port simultané de deux anneaux avant de considérer leurs passifs comme cumulables.


## Comparaison PvP au niveau 60 — classes de base
- [data/pvp-class-analysis.json](data/pvp-class-analysis.json) : 23/23 guides de classes de base consultés (46 éveils non comparés), 40 fiches de compétences ciblées au niveau 60, portées, rayons, CD, effets, passifs Ursun et synthèse par classe. Transcription vérifiée des réponses JSON publiques, non archive brute exhaustive. Les dégâts de base directs sont généralement absents des fiches de compétences interrogées ; pas de DPS exact ni taux de victoire, ni immunités/DR PvP mesurés. Conserver les divergences description/effet, distinguer portée et rayon.
- Classement DPS PvP théorique, stuff égal : Inquisitor (59), Ninja (68), Dragon Knight (18), Wyvern Lord (65), Martial Artist (9), Templar (13, Ursun), Engineer (8), Agent (62), Luminary (19), Ranger (14). Pas de classement universel des supports : Sage remarquable pour la purge totale de groupe toutes les 5 s et les auras d'immunité mutuellement exclusives. Illusionist sommeil 12 s (interrompu par les dégâts), Shaman soins/totems, Cleric soins, Bard buff groupe.
- Inquisitor Ursun : DEF +10 %, résistances physiques +10 %, portée de plusieurs attaques 36 m, résistance perforation -10 points cumul 3 sur 10 s (CD1), Twin Flames double frappe +2 % PV par cible (CD2), Inferno Impact repousse et root 5 s (CD3, immunités à vérifier), Hunting Stance déplacement +80 % et dégâts reçus -40 % 8 s/CD40, Devastate niveau 60 effet 741 dégâts/s 10 s. Texte de maîtrise de la faux-fusil ambigu, ne pas multiplier +30 % par niveau. Meilleur choix DPS solo polyvalent proposé. Ninja reste meilleur investissement immédiat pour le joueur déjà équipé : portée 28 m, dispel trois buffs et teleport CD5, soin 10 % PV et parade +25 points de pourcentage CD10, triple frappe 100/50/25, vulnérabilité conditionnelle. Dragon Knight : charge 35 m CD3, contre immunité 1 s CD3, mode dépendant. Wyvern : DPS magique armure lourde, stun AoE rayon15, knockdown et anti-soins sous conditions. Le classement reste provisoire.
