/* Pure engine: explicit units, no invented game conversions. */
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
function compatibility(item,b,cls,expectedSlot){
 if(!item)return {ok:false,why:'Référence absente'};
 if(item.level!=null&&item.level>b.level)return {ok:false,why:'Niveau insuffisant'};
 if(expectedSlot&&item.slot!==expectedSlot)return {ok:false,why:'Type différent'};
 const raw=cls?.raw;
 if(Array.isArray(item.classes)&&item.classes.length){
  const valid=item.classes.some(x=>String(x?.id??x?.classId??x)===String(b.classId)||String(x?.name??x).toLowerCase()===String(cls?.name||'').toLowerCase());
  if(!valid)return {ok:false,why:'Restriction de classe (JSON)'};
 }
 const armor=raw?.armorPieces;
 if(['head','body','waist','hands','legs'].includes(item.slot)&&Array.isArray(armor)&&armor.length&&item.type_id!=null){
  if(!armor.some(x=>x.id===item.type_id))return {ok:false,why:'Armure incompatible (JSON)'};
 }
 if(item.slot==='weapon'&&raw?.weapons?.length&&item.type_id!=null&&!raw.weapons.some(x=>x.id===item.type_id))return {ok:false,why:'Arme incompatible (JSON)'};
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
function compute(b,d,reported){
 const I=d.items,C=d.classes,sets=d.sets;let t={},sources=[],issues=[],unknown=0,verified=0,estimated=0;
 function add(k,v,source){if(!finite(v))return;t[k]=(t[k]||0)+Number(v);sources.push({stat:k,value:Number(v),source});}
 function object(o,source){for(const [k,v] of Object.entries(o||{}))add(k,v,source)}
 function one(id,source){let item=I[id],v=direct(item,reported);if(v===null){unknown++;issues.push('Stats manquantes : '+(item?.name||id));return}if(item.source==='index')estimated++;else verified++;object(v,source+' : '+item.name)}
 for(const [sid,r] of Object.entries(b.equipment||{})){
  if(!r.id)continue;const item=I[r.id];
  const comp=compatibility(item,b,C[b.classId],null);if(!comp.ok)issues.push((item?.name||r.id)+' : '+comp.why);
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
 if(b.autoSet&&reported){
  let eq=Object.values(b.equipment||{}).map(r=>r.id).filter(Boolean);
  for(const s of sets||[]){let ids=new Set((s.members||[]).map(m=>m.id));let n=new Set(eq.filter(id=>ids.has(id))).size;if(n>=2)object(basicStats(s.bonus2),'Set rapporté : '+s.name+' (2)');if(n>=5)object(basicStats(s.bonus5),'Set rapporté : '+s.name+' (5)')}
 }
 for(const m of b.manual||[])if(m.stat)add(m.stat,m.value,'Saisie globale');
 // Only explicit percent units; raw CRIT DMG points are intentionally untouched.
 const capStat={};for(const k of ['CRIT DMG %','M-CRIT DMG %'])if(t[k]!=null)capStat[k]={raw:t[k],capped:Math.min(300,t[k])};
 return {t,unknown,verified,reported:estimated,issues,sources,capStat};
}
function ranked(items,b,cls,slot,weights,reported){
 return items.filter(x=>x.level!==null&&compatibility(x,b,cls,slot).ok&&direct(x,reported)!==null&&Object.keys(direct(x,reported)).length)
 .map(x=>({item:x,score:Object.entries(weights).reduce((sum,[k,w])=>sum+Number(w||0)*Number(direct(x,reported)[k]||0),0)}))
 .sort((a,b)=>b.score-a.score||a.item.name.localeCompare(b.item.name));
}
const api={compute,ranked,compatibility,basicStats,race,direct,RACES,coreSlots};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
