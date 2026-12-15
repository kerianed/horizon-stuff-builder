/* Pure engine: verified raw bonuses + explicitly labelled classic stat model. */
(function(root){
const RACES={Human:0,Zumi:1,Anura:2,Ursun:3,Halfkin:4};
const coreSlots=['weapon','offhand','head','body','waist','hands','legs','cloak','necklace','ring1','ring2','trophy1','trophy2','amulet'];
const standardStat={'Strength':'STR','Agility':'AGI','Intelligence':'INT','Wisdom':'WIS','Luck':'LCK','patk':'P-ATK','matk':'M-ATK','hp':'HP','mp':'MP','str':'STR','agi':'AGI','int':'INT','wis':'WIS','lck':'LCK','atkSpd':'ATK SPD','castSpd':'Cast SPD','critDmg':'CRIT DMG','mcritDmg':'M-CRIT DMG'};
const norm=s=>standardStat[s]||s;
const finite=v=>v!==null&&v!==''&&Number.isFinite(Number(v));
const race=(c,b)=>c?.raw?.races?.find(r=>r.race===RACES[b.race]);
function basicStats(text){
 const result={};for(const part of String(text||'').split(/[;\n]/)){
  let m=part.trim().match(/^([A-Za-z][A-Za-z -]{0,40})\s+([+-]\d+(?:\.\d+)?)\s*(%|Pts)?\.?$/);
  if(m)result[norm(m[1].trim())+(m[3]==='%'?' %':'')]=Number(m[2]);
 }return result;
}
// Horizon taxonomy from the archived item-type list (IDs 17–37).
// Classic equipment rules: https://edeneternal.fandom.com/wiki/Category:Weapons
// Dual pistols classified as two-handed conservatively, pending direct Horizon confirmation.
const HAND_IDS={17:'one',18:'one',19:'one',20:'two',21:'two',22:'two',23:'assumed-two',24:'one',25:'one',26:'one',27:'two',28:'assumed-two',29:'two',30:'two',31:'assumed-two',32:'assumed-two',33:'assumed-two',34:'two',35:'two',36:'two',37:'shield'};
const HAND_NAMES={
 dagger:'one',rapier:'one',onehandedsword:'one',sword:'one',scepters:'one',scepter:'one',mace:'one',gauntlets:'one',gauntlet:'one',cestus:'one',claw:'one',metalclub:'one',club:'one',
 katana:'two',greatsword:'two',greataxe:'two',axe:'two',greathammer:'two',hammer:'two',bow:'two',cannon:'two',artillerygun:'two',gun:'two',guitar:'two',staff:'two',spellbook:'two',grimoire:'two',
 pike:'assumed-two',nunchaku:'assumed-two',sickleshot:'assumed-two',dualpistols:'assumed-two',dualpistol:'assumed-two',dualguns:'assumed-two',shuriken:'assumed-two',shield:'shield'
};
function handKind(item){
 if(!item||!['weapon','offhand'].includes(item.slot))return null;
 const n=String(item.type||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 return HAND_IDS[item.type_id]||HAND_IDS[item.raw?.typeId]||HAND_NAMES[n]||(item.slot==='offhand'?'unknown':'unknown');
}
function occupiesBoth(item){return ['two','assumed-two'].includes(handKind(item))}
function offhandLock(b,items){
 const id=b.equipment?.weapon?.id;if(!id)return null;
 const x=items[id],kind=handKind(x);
 if(!x||kind==='unknown'||!kind)return {reason:'Type de l’arme principale à vérifier',kind:'unknown'};
 if(occupiesBoth(x))return {reason:'Occupée par '+x.name,kind,weapon:x};
 return null;
}
function slotMatches(item,slot){
 if(!item)return false;
 if(slot==='weapon')return item.slot==='weapon'&&handKind(item)!=='shield';
 if(slot==='offhand')return ['one','shield'].includes(handKind(item));
 return item.slot===slot;
}
function handConflict(item,b,items,slot){
 if(item?.pet&&slot!=='pet')return 'Ce familier doit occuper l’emplacement Familier.';
 if(!['weapon','offhand'].includes(slot))return handKind(item)?'Les armes et boucliers doivent être équipés dans une main.':null;
 if(!slotMatches(item,slot))return slot==='offhand'?'Main secondaire : seules les armes à une main et les boucliers sont autorisés.':'Arme principale : un bouclier ne peut pas être équipé ici.';
 if(slot==='offhand'){let lock=offhandLock(b,items);if(lock)return lock.reason+'. Main secondaire indisponible.'}
 return null;
}
function activeEquipment(b,items){
 return Object.entries(b.equipment||{}).filter(([slot,r])=>r.id&&!(slot==='offhand'&&offhandLock(b,items))&&(!items[r.id]||!handConflict(items[r.id],b,items,slot)));
}
function compatibility(item,b,cls,expectedSlot){
 if(!item)return {ok:false,why:'Référence absente'};
 if(item.level!=null&&item.level>b.level)return {ok:false,why:'Niveau insuffisant'};
 if(expectedSlot&&!slotMatches(item,expectedSlot))return {ok:false,why:'Type différent'};
 const raw=cls?.raw;
 if(Array.isArray(item.classes)&&item.classes.length){
  const valid=item.classes.some(x=>String(x?.id??x?.classId??x)===String(b.classId)||String(x?.name??x).toLowerCase()===String(cls?.name||'').toLowerCase());
  if(!valid)return {ok:false,why:'Restriction de classe (JSON)'};
 }
 const armor=raw?.armorPieces;
 if(['head','body','waist','hands','legs'].includes(item.slot)&&Array.isArray(armor)&&armor.length&&item.type_id!=null){
  if(!armor.some(x=>x.id===item.type_id))return {ok:false,why:'Armure incompatible (JSON)'};
 }
 if(item.slot==='weapon'&&expectedSlot!=='offhand'&&raw?.weapons?.length&&item.type_id!=null&&!raw.weapons.some(x=>x.id===item.type_id))return {ok:false,why:'Arme incompatible (JSON)'};
 if(!raw&&cls?.reported_gear){
  const g=cls.reported_gear;
  if(item.slot==='weapon'&&g.weapon&&/Dual Pistols/i.test(g.weapon)&&!(/dual.pistol/i.test(item.type)))return {ok:false,why:'Arme différente des Dual Pistols rapportés'};
  if(['head','body','waist','hands','legs'].includes(item.slot)&&g.armor&&/Light Armor/i.test(g.armor)&&!(/light/i.test(item.type)))return {ok:false,why:'Armure différente de la Light Armor rapportée'};
 }
 return {ok:true,why:raw?'Restrictions connues respectées':'Compatibilité partielle, à confirmer'};
}
function direct(item,reported){
 if(!item)return null;
 if(item.source!=='index')return item.stats||{};
 if(reported&&Object.keys(item.reported_stats||{}).length)return item.reported_stats;
 return null;
}
const LEGACY = {"Hunter":{"rows":[[105,105,107,115,100,100,121],[98,115,105,115,100,100,123],[110,99,107,119,100,100,117],[111,101,110,115,100,100,118],[97,121,105,116,100,100,122]],"source":"https://edeneternal.fandom.com/wiki/Hunter"},"Bard":{"rows":[[111,93,100,114,112,117,100],[104,103,100,117,112,114,100],[111,93,95,112,117,126,100],[118,89,100,117,109,117,100],[101,109,100,114,112,117,100]],"source":"https://edeneternal.fandom.com/wiki/Bard"},"Thief":{"rows":[[109,97,112,124,100,100,107],[105,100,110,126,100,100,107],[111,98,109,124,100,100,110],[116,93,115,121,100,100,107],[100,113,110,125,100,100,108]],"source":"https://edeneternal.fandom.com/wiki/Thief"},"Magician":{"rows":[[97,121,100,106,125,100,112],[91,131,100,109,122,100,112],[101,114,100,106,128,100,109],[103,117,100,106,122,100,115],[90,137,100,106,125,100,112]],"source":"https://edeneternal.fandom.com/wiki/Magician"},"Knight":{"rows":[[119,77,118,118,100,100,107],[112,87,115,121,100,100,107],[123,72,113,120,100,100,110],[127,73,121,116,100,100,106],[108,93,112,120,100,100,111]],"source":"https://edeneternal.fandom.com/wiki/Knight"},"Blade Dancer":{"rows":[[115,85,115,121,100,100,107],[108,95,113,123,100,100,107],[120,79,112,121,100,100,110],[123,81,118,119,100,100,106],[105,101,113,122,100,100,108]],"source":"https://edeneternal.fandom.com/wiki/Blade_Dancer"},"Martial Artist":{"rows":[[117,81,123,115,100,100,105],[110,91,121,117,100,100,105],[121,76,120,115,100,100,108],[125,77,126,112,100,100,105],[106,97,121,116,100,100,106]],"source":"https://edeneternal.fandom.com/wiki/Martial_Artist"},"Shaman":{"rows":[[101,113,100,100,116,122,105],[95,123,100,100,116,119,108],[110,102,95,95,116,129,107],[107,109,100,100,113,124,106],[93,129,100,100,116,122,105]],"source":"https://edeneternal.fandom.com/wiki/Shaman"},"Engineer":{"rows":[[107,101,107,112,100,100,124],[100,111,105,112,100,100,126],[112,95,107,116,100,100,120],[114,97,110,112,100,100,121],[98,117,105,113,100,100,125]],"source":"https://edeneternal.fandom.com/wiki/Engineer"},"Templar":{"rows":[[121,73,122,113,100,108,100],[114,83,119,116,100,108,100],[125,68,117,114,100,112,100],[129,69,125,112,100,106,100],[109,89,116,117,100,110,100]],"source":"https://edeneternal.fandom.com/wiki/Templar"},"Illusionist":{"rows":[[95,125,100,108,120,100,115],[89,135,100,110,117,100,115],[99,118,100,108,123,100,112],[100,121,100,110,117,100,116],[89,141,100,108,120,100,115]],"source":"https://edeneternal.fandom.com/wiki/Illusionist"},"Ranger":{"rows":[[113,89,112,112,100,100,119],[106,99,110,112,100,100,121],[118,83,112,116,100,100,115],[120,85,115,112,100,100,116],[103,105,110,112,100,100,121]],"source":"https://edeneternal.fandom.com/wiki/Ranger"},"Luminary":{"rows":[[101,113,100,110,118,100,115],[97,123,100,113,115,100,115],[105,106,100,110,121,100,112],[107,109,100,112,115,100,116],[93,129,100,110,118,100,115]],"source":"https://edeneternal.fandom.com/wiki/Luminary"},"Dragon Knight":{"rows":[[120,90,100,118,100,117,108],[111,99,100,117,100,118,108],[115,95,100,116,100,115,112],[118,92,100,116,100,112,115],[110,100,100,120,100,113,100]],"source":"https://edeneternal.fandom.com/wiki/Dragon_Knight"},"Samurai":{"rows":[[119,76,117,120,100,100,106],[112,86,112,125,100,100,106],[124,70,114,119,100,100,110],[128,72,120,117,100,100,106],[108,92,115,121,100,100,107]],"source":"https://edeneternal.fandom.com/wiki/Samurai"},"Adjudicator":{"rows":[[103,109,95,95,113,135,105],[96,119,95,95,113,132,108],[108,103,95,95,113,137,103],[109,105,95,95,110,133,110],[95,125,95,95,113,135,105]],"source":"https://edeneternal.fandom.com/wiki/Adjudicator"},"Warlock":{"rows":[[99,117,100,112,122,100,109],[93,127,100,115,119,100,109],[103,110,100,112,125,100,106],[105,113,100,113,119,100,111],[92,133,100,112,122,100,109]],"source":"https://edeneternal.fandom.com/wiki/Warlock"},"Inquisitor":{"rows":[[115,85,114,120,92,92,127],[115,85,114,120,92,92,127],[115,85,114,120,92,92,127],[115,85,114,120,92,92,127],[115,85,114,120,92,92,127]],"source":"https://edeneternal.fandom.com/wiki/Inquisitor"},"Sage":{"rows":[[113,89,100,114,110,119,100],[106,99,100,116,110,117,100],[118,86,100,114,109,120,100],[120,85,100,113,108,122,100],[103,105,100,114,110,119,100]],"source":"https://edeneternal.fandom.com/wiki/Sage"},"Warrior":{"rows":[[123,69,125,114,100,100,104],[116,79,122,117,100,100,104],[127,64,120,116,100,100,107],[131,65,128,112,100,100,103],[111,85,119,116,100,100,108]],"source":"https://edeneternalbr.blogspot.com/2012/03/defense-warrior-todos-os-guerreiros-sao.html"},"Cleric":{"rows":[[103,109,100,100,113,125,105],[96,119,100,100,113,122,108],[108,103,100,100,113,127,103],[109,105,100,100,110,123,110],[95,125,100,100,113,125,105]],"source":"https://edeneternalbr.blogspot.com/2012/03/defense-warrior-todos-os-guerreiros-sao.html"}};
// V0.7 — hypothèses de simulation, jamais des données Horizon extraites.
// Parents pondérés et ajustements en points de coefficient [HP,MP,STR,AGI,INT,WIS,LCK].
// Conserve les écarts entre races des classes de référence.
const ESTIMATE_RULES={
 'Agent':{parents:{Engineer:.6,Ranger:.4},delta:[-2,2,1,5,0,0,2],role:'DPS physique à distance, mobilité et critique (double pistolet)'},
 'Wyvern Lord':{parents:{'Dragon Knight':.65,Samurai:.35},delta:[2,-2,11,1,0,-7,2],role:'Combattant draconique hybride, accent physique'},
 'Ninja':{parents:{Thief:.65,Samurai:.35},delta:[-3,3,0,2,0,0,2],role:'DPS de mêlée agile, critique et esquive'},
 'Berserker':{parents:{Warrior:1},delta:[1,-2,5,-2,0,0,2],role:'DPS physique offensif'},
 'Shielder':{parents:{Warrior:1},delta:[5,0,0,1,0,0,-3],role:'Tank et blocage'},
 'Arch-Elementalist':{parents:{Magician:1},delta:[-2,4,0,-1,5,0,2],role:'Magie élémentaire offensive'},
 'Gravity Manipulator':{parents:{Magician:1},delta:[1,3,0,3,2,0,0],role:'Contrôle magique et vitesse'},
 'Trainer':{parents:{Hunter:1},delta:[2,2,1,1,0,0,0],role:'DPS à distance avec familier'},
 'Devil Hunter':{parents:{Hunter:1},delta:[-1,1,3,0,0,0,4],role:'DPS à distance critique'},
 'Equilibrian':{parents:{Cleric:1},delta:[2,2,0,0,3,3,0],role:'Soin et magie polyvalents'},
 'Assassin':{parents:{Thief:1},delta:[-2,0,4,2,0,0,4],role:'Burst physique de mêlée'},
 'Kage':{parents:{Thief:1},delta:[0,2,1,5,0,0,0],role:'Mobilité, esquive et vitesse'},
 'Battlefield Poet':{parents:{Bard:1},delta:[1,2,1,2,3,0,0],role:'Soutien offensif'},
 'Life Worshipper':{parents:{Bard:1},delta:[2,3,0,0,0,5,0],role:'Soutien et soins'},
 'Executioner':{parents:{Knight:1},delta:[0,0,3,1,0,0,2],role:'Chevalier offensif'},
 'Glacier Knight':{parents:{Knight:1},delta:[4,2,0,0,2,0,-1],role:'Tank et contrôle'},
 'Mecha Ares':{parents:{Engineer:1},delta:[4,0,3,0,0,0,0],role:'Artillerie robuste'},
 'Annihilator':{parents:{Engineer:1},delta:[-1,1,3,1,0,0,4],role:'Artillerie offensive'},
 'Asura':{parents:{'Martial Artist':1},delta:[2,-1,4,1,0,0,1],role:'Mêlée physique puissante'},
 'Rakshasa':{parents:{'Martial Artist':1},delta:[-1,2,1,4,0,0,3],role:'Mêlée agile'},
 'Demon Summoner':{parents:{Illusionist:1},delta:[1,4,0,0,4,0,0],role:'Invocations et magie'},
 'Chronologist':{parents:{Illusionist:1},delta:[0,3,0,4,1,0,1],role:'Contrôle et cadence magique'},
 'Blade Acrobat':{parents:{'Blade Dancer':1},delta:[-2,1,2,4,0,0,2],role:'DPS acrobatique'},
 'Elegant Dancer':{parents:{'Blade Dancer':1},delta:[1,2,0,3,0,3,0],role:'Danse de soutien'},
 'Druid':{parents:{Shaman:1},delta:[2,3,0,0,0,5,0],role:'Soin et soutien naturel'},
 'Archimage':{parents:{Shaman:1},delta:[-1,4,0,1,5,-2,2],role:'Magie offensive'},
 'Blood Knight':{parents:{Templar:1},delta:[3,0,4,0,0,-1,1],role:'Tank offensif'},
 'Paladin':{parents:{Templar:1},delta:[4,2,0,-1,0,4,0],role:'Tank de soutien'},
 'Deadly Arrow':{parents:{Ranger:1},delta:[-1,0,3,1,0,0,5],role:'Archer à haut critique'},
 'Holy Arrow':{parents:{Ranger:1},delta:[1,2,0,1,4,3,0],role:'Archer hybride'},
 'Demon Tamer':{parents:{Warlock:1},delta:[2,3,0,0,3,0,1],role:'Magie et invocations'},
 'Conjurer':{parents:{Warlock:1},delta:[-1,4,0,2,4,0,2],role:'Magie et conjuration'},
 'Blade Master':{parents:{Samurai:1},delta:[1,-1,4,1,0,0,2],role:'Maîtrise offensive du katana'},
 'Master Fencer':{parents:{Samurai:1},delta:[0,1,1,4,0,0,2],role:'Duel et parade'},
 'Holy Lamentor':{parents:{Sage:1},delta:[1,3,0,0,1,5,0],role:'Soutien et soins sacrés'},
 'Litigator':{parents:{Sage:1},delta:[2,1,4,2,2,-2,1],role:'Soutien de mêlée hybride'},
 'Dragon Lord':{parents:{'Dragon Knight':1},delta:[3,0,5,0,2,0,0],role:'Combattant draconique robuste'},
 'Dragon Tamer':{parents:{'Dragon Knight':1},delta:[0,3,1,2,2,2,0],role:'Combattant draconique polyvalent'},
 'Dark Sword':{parents:{Luminary:1},delta:[0,2,4,1,3,0,2],role:'Épée magique offensive'},
 'Light Sword':{parents:{Luminary:1},delta:[2,2,2,1,1,3,0],role:'Épée magique de soutien'},
 'Reaver':{parents:{Inquisitor:.75,Knight:.25},delta:[3,-1,4,1,0,0,1],role:'DPS physique rapproché'},
 'Rifleteer':{parents:{Inquisitor:.75,Ranger:.25},delta:[-1,1,2,1,0,0,4],role:'DPS à distance critique'},
 'Commander':{parents:{Agent:1},delta:[2,3,0,1,3,2,-1],role:'Pistolets et soutien tactique'},
 'Gunslinger':{parents:{Agent:1},delta:[-1,1,3,2,0,0,4],role:'Double pistolet offensif'},
 'Draconic Sovereign':{parents:{'Wyvern Lord':1},delta:[4,0,3,0,1,1,0],role:'Combattant draconique puissant'},
 'Dragonsbane Envoy':{parents:{'Wyvern Lord':1},delta:[0,2,3,3,0,0,2],role:'DPS draconique mobile'},
 'Lord of Shinobi':{parents:{Ninja:1},delta:[0,2,1,4,0,0,2],role:'Ninja de mobilité et précision'},
 'Yaksha':{parents:{Ninja:1},delta:[2,0,4,1,0,0,3],role:'Ninja de burst physique'}
};
// Inquisitor historical rows happen to be identical; preserve this anchor,
// but mix a racialized reference for its hypothetical specializations.
const ESTIMATES={};
function buildEstimate(name){
 if(LEGACY[name])return LEGACY[name];
 if(ESTIMATES[name])return ESTIMATES[name];
 const rule=ESTIMATE_RULES[name];if(!rule)return null;
 const parents=Object.entries(rule.parents).map(([name,weight])=>({name,weight,table:buildEstimate(name)}));
 if(parents.some(p=>!p.table))throw Error('Missing estimate parent: '+name);
 const rows=Array.from({length:5},(_,r)=>rule.delta.map((delta,k)=>Math.round(parents.reduce((v,p)=>v+p.weight*p.table.rows[r][k],0)+delta)));
 return ESTIMATES[name]={rows,kind:'hypothetical',parents:rule.parents,delta:rule.delta,role:rule.role};
}
for(const name of Object.keys(ESTIMATE_RULES))buildEstimate(name);
const PRIME=['STR','AGI','INT','WIS','LCK'];
const BASE_KEYS=['HP','MP',...PRIME,'P-ATK','M-ATK','DEF','ACC','EVA','Block','Parry','ATK SPD','Cast SPD','CRIT Rate','M-CRIT Rate','CRIT DMG %','M-CRIT DMG %','G-Healing','P-Healing'];
const CONVERSIONS={STR:{'P-ATK':5,Block:1},AGI:{EVA:1,Parry:.8,'ATK SPD':.5,'Cast SPD':1},INT:{'M-ATK':5},LCK:{'CRIT Rate':.8,'M-CRIT Rate':1,ACC:1}};
function profileKey(b){return [b.classId,b.race,b.level].join('|')}
function baseModel(b,cls){
 const p=b.baseProfile||{}, mode=p.mode||'classic', table=LEGACY[cls?.name]||ESTIMATES[cls?.name], row=table?.rows[RACES[b.race]], raw={}, source=table?.source, level=Math.max(1,Number(b.level)||1);
 let growth=finite(p.growth)&&Number(p.growth)>=1&&Number(p.growth)<=2?Number(p.growth):1;
 if(mode==='classic'&&row){for(let i=0;i<5;i++)raw[PRIME[i]]=Math.round((10+(level-1)*growth)*row[i+2]/100)}
 if(mode==='manual')for(let k of BASE_KEYS)if(finite(p.values?.[k])&&Number(p.values[k])>=0)raw[k]=Number(p.values[k]);
 const derived={};if(p.conversions!==false)for(const [k,factors] of Object.entries(CONVERSIONS))if(k in raw)for(const [target,factor] of Object.entries(factors))if(!(target in raw))derived[target]=(derived[target]||0)+raw[k]*factor;
 const status=mode==='off'?'Désactivée':mode==='manual'?(Object.keys(raw).length?'Valeurs saisies':'À renseigner'):row?(table.kind==='hypothetical'?'Profil hypothétique':'Estimation classique'):'Coefficients inconnus';
 return {raw,derived,status,mode,row,source,kind:table?.kind||'historical',model:table?.kind==='hypothetical'?table:null,growth,conversions:p.conversions!==false};
}
// Chibi passive/prayer percentages are explicit Horizon API values.
// Keep percent bonuses separate from scores: the exact stacking rules are not known.
const PET_PERCENT_KEYS={
 'ATK':['P-ATK %'],'M-ATK':['M-ATK %'],'DEF':['DEF %'],
 'DMG CRIT':['CRIT DMG %'],'DMG M-CRIT':['M-CRIT DMG %'],
 'taux CRIT':['CRIT Rate %'],'taux M-CRIT':['M-CRIT Rate %'],
 'HP max':['HP %'],'MP max':['MP %'],
 "vitesse d'attaque":['ATK SPD %'],"vitesse d'incantation":['Cast SPD %'],
 'vitesse de déplacement':['Move SPD %'],'esquive':['EVA %'],'précision':['ACC %'],
 'soins prodigués':['Healing done %'],'résistances physiques':['Physical Resistance %'],
 'résistances élémentaires':['Elemental Resistance %'],
 'tous les attributs':['STR %','AGI %','INT %','WIS %','LCK %'],
 'FOR et AGI':['STR %','AGI %'],'INT et SAG':['INT %','WIS %'],'AGI et CHA':['AGI %','LCK %']
};
function petEffect(text){
 const raw=String(text||'').split('obtient : ').pop().trim().replace(/\.$/,'');
 let stats={},unknown=[];
 for(const part of raw.split(',').map(p=>p.trim()).filter(Boolean)){
  let m=part.match(/^(.+?)\s*\+(\d+(?:\.\d+)?)%$/);
  let keys=m&&PET_PERCENT_KEYS[m[1]],val=m&&Number(m[2]);
  if(!keys){
   m=part.match(/^(\d+(?:\.\d+)?)% de dégâts( physiques| magiques)? subis en moins$/);
   if(m){keys=[m[2]===' physiques'?'Physical DMG taken reduction %':m[2]===' magiques'?'Magical DMG taken reduction %':'DMG taken reduction %'];val=Number(m[1])}
   else{m=part.match(/^(\d+(?:\.\d+)?)% des dégâts des attaques normales vous soignent$/);if(m){keys=['Normal attack lifesteal %'];val=Number(m[1])}}
  }
  if(keys)for(const k of keys)stats[k]=(stats[k]||0)+val;else unknown.push(part);
 }
 return {stats,unknown};
}
function petState(item,r){
 if(!item?.pet)return null;
 const mode=r?.petMode==='prayer'?'prayer':r?.petMode==='off'?'off':'summoned';
 const prayerList=item.pet.prayers||[],passiveList=(item.pet.skills||[]).filter(s=>/^Passif\./i.test(s.text||''));
 const prayerId=prayerList.some(x=>String(x.id)===String(r?.prayerId))?String(r.prayerId):String(prayerList[0]?.id??'');
 const selected=mode==='summoned'?passiveList:mode==='prayer'?(r?.allPrayers===true?prayerList:prayerList.filter(p=>String(p.id)===prayerId)):[];
 return {mode,prayerId,allPrayers:mode==='prayer'&&r?.allPrayers===true,selected,prayerList,passiveList,combat:(item.pet.skills||[]).filter(s=>!/^Passif\./i.test(s.text||''))};
}
function compute(b,d,reported){
 const I=d.items,C=d.classes,sets=d.sets;let t={},sources=[],issues=[],unknown=0,verified=0,estimated=0;
 function add(k,v,source){if(!finite(v))return;t[k]=(t[k]||0)+Number(v);sources.push({stat:k,value:Number(v),source});}
 function object(o,source){for(const [k,v] of Object.entries(o||{}))add(k,v,source)}
 function one(id,source){let item=I[id],v=direct(item,reported);if(v===null){unknown++;issues.push('Stats manquantes : '+(item?.name||id));return}if(item.source==='index')estimated++;else verified++;object(v,source+' : '+item.name)}
 for(const [sid,r] of Object.entries(b.equipment||{})){
  if(!r.id)continue;const item=I[r.id];
  const lock=sid==='offhand'?offhandLock(b,I):null;
  if(lock){issues.push('Main secondaire exclue : '+lock.reason+' (objet conservé mais inactif).');continue}
  if(item?.pet&&sid!=='pet'){issues.push('Familier exclu : emplacement incorrect.');continue}
  const handIssue=item&&handConflict(item,b,I,sid);if(handIssue){issues.push('Objet exclu : '+(item.name||r.id)+' — '+handIssue);continue}
  if(handKind(item)==='assumed-two')issues.push('Arme classée à deux mains par hypothèse : '+item.name+' ; à confirmer sur Horizon.');
  const comp=compatibility(item,b,C[b.classId],sid==='offhand'?'offhand':null);if(!comp.ok)issues.push((item?.name||r.id)+' : '+comp.why);
  if(sid==='pet'&&item?.pet){
   const ps=petState(item,r);verified++;
   for(const skill of ps.selected){const eff=petEffect(skill.text);object(eff.stats,item.name+' · '+(ps.mode==='prayer'?'Prière':'Invoqué')+' · '+skill.name);if(eff.unknown.length)issues.push(item.name+' : effet non interprété '+eff.unknown.join(', '))}
   if(ps.allPrayers)issues.push('Les 3 prières simultanées sont une hypothèse non confirmée.');
   if(ps.mode==='summoned')issues.push(item.name+' : compétences temporaires décrites, non appliquées automatiquement (durée active et CD inconnus).');
   if(ps.mode!=='off')issues.push(item.name+' : bonus en % affichés séparément des points, pas de multiplication/stacking supposé.');
   if(ps.mode!=='off')for(const m of r.manual||[])if(m.stat)add(m.stat,m.value,'Bonus saisi familier');
   continue;
  }
  let include=coreSlots.includes(sid)||r.countExtra===true;
  if(include)one(r.id,sid);else issues.push((item?.name||r.id)+' : stat auxiliaire exclue par défaut');
  if((r.gems||[]).length>(r.sockets||0))issues.push('Châsses dépassées : '+sid);
  if(include){for(const id of r.gems||[])one(id,'Gemme '+sid);for(const id of r.enh||[]){const x=I[id];if(x?.slot==='scroll'){issues.push(x.name+' : parchemin, bonus de fortification non déduit');continue}one(id,'Amélioration '+sid);}
  for(const m of r.manual||[])if(m.stat)add(m.stat,m.value,'Bonus saisi '+sid)}
  if(r.fort>0&&!(r.manual||[]).length)issues.push('Fortification +'+r.fort+' non calculée : '+sid)
 }
 let c=C[b.classId], rr=race(c,b);
 if(!c?.raw)issues.push('Fiche de classe incomplète.');
 if(b.autoPassives&&rr){
  for(const p of rr.passives||[])object(basicStats(p.description),'Passif : '+p.name);
 }
 if(b.expertise!==''&&c?.raw){
  let row=c.raw.expertise?.find(x=>x.level===Number(b.expertise));
  if(row)for(const v of row.stats||[])add(norm(v.key),v.value,'Expertise choisie Nv '+row.level);
 }
 {
  let eq=activeEquipment(b,I).map(([,r])=>String(r.id));
  for(const s of sets||[]){
   let ids=new Set((s.members||[]).map(m=>String(m.id)));
   let n=new Set(eq.filter(id=>ids.has(id))).size;
   if(s.arenaOnly){
    let active=(s.arenaBonuses||[]).filter(v=>n>=Number(v.pieces));
    if(active.length){
     if(b.arenaBonuses===true){
      for(const v of active)object(v.stats,'Bonus arène : '+s.name+' ('+v.pieces+' pièces)');
      if(active.length>1&&!s.arenaStackingConfirmed)issues.push(s.name+' : cumul des bonus 2/5 simulé, non confirmé en jeu.');
     }else issues.push(s.name+' : bonus PV d’arène inactifs dans cette simulation.');
    }
    continue;
   }
   if(b.autoSet&&reported){if(n>=2)object(basicStats(s.bonus2),'Set rapporté : '+s.name+' (2)');if(n>=5)object(basicStats(s.bonus5),'Set rapporté : '+s.name+' (5)')}
  }
 }
 for(const m of b.manual||[])if(m.stat)add(m.stat,m.value,'Saisie globale');
 // Base and equipment are computed separately. Base secondary values manually entered
 // already include natural attributes: do not convert them again.
 const bonus={...t},base=baseModel(b,c);
 for(const [k,value] of Object.entries(base.raw))add(k,value,base.mode==='manual'?'Base saisie':base.kind==='hypothetical'?'Base hypothétique (simulation)':'Base classique estimée');
 for(const [k,value] of Object.entries(base.derived))add(k,value,'Conversion classique de la base');
 if(base.conversions)for(const [k,factors] of Object.entries(CONVERSIONS))if(finite(bonus[k]))for(const [target,factor] of Object.entries(factors))add(target,bonus[k]*factor,'Conversion classique des bonus '+k);
 if(base.mode==='classic'&&base.kind==='hypothetical')issues.push('Coefficients inventés pour simulation (non mesurés) : '+Object.keys(base.model.parents).join(' + ')+'.');
 if(base.mode==='classic'&&base.row)issues.push('Base indicative : croissance supposée '+base.growth+'/niveau ; coefficients Horizon et arrondis non confirmés. HP/MP naturels inconnus.');
 if(base.mode==='classic'&&!base.row)issues.push('Coefficients de base non documentés pour cette classe ; saisir les valeurs Horizon.');
 if(base.mode==='manual'&&PRIME.some(k=>!(k in base.raw)))issues.push('Profil naturel partiel : attributs manquants.');
 if(base.conversions)issues.push('Conversions attributs → scores historiques, à vérifier sur Horizon ; pas de conversion en taux %.');
 // Only explicit percent units; raw CRIT DMG points are intentionally untouched.
 const capStat={};for(const k of ['CRIT DMG %','M-CRIT DMG %'])if(t[k]!=null)capStat[k]={raw:t[k],capped:Math.min(300,t[k])};
 return {t,unknown,verified,reported:estimated,issues,sources,capStat,base,bonus};
}
function ranked(items,b,cls,slot,weights,reported){
 return items.filter(x=>x.level!==null&&compatibility(x,b,cls,slot).ok&&direct(x,reported)!==null&&Object.keys(direct(x,reported)).length)
 .map(x=>({item:x,score:Object.entries(weights).reduce((sum,[k,w])=>sum+Number(w||0)*Number(direct(x,reported)[k]||0),0)}))
 .sort((a,b)=>b.score-a.score||a.item.name.localeCompare(b.item.name));
}
const api={compute,ranked,compatibility,basicStats,race,direct,RACES,coreSlots,petEffect,petState,handKind,occupiesBoth,offhandLock,slotMatches,handConflict,activeEquipment,baseModel,profileKey,BASE_KEYS,PRIME,LEGACY,ESTIMATES,ESTIMATE_RULES,CONVERSIONS};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
