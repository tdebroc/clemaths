// Usage : node validate.js y1g1   (lit periods/y1g1.js)
const fs=require('fs'),vm=require('vm'),path=require('path');
const key=process.argv[2],dir=__dirname,file=path.join(dir,'periodes',key+'.js');
const src=fs.readFileSync(file,'utf8');
const errs=[],warns=[];const E=m=>errs.push(m),W=m=>warns.push(m);
// noms globaux préfixés
for(const m of src.matchAll(/^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm))if(!m[1].startsWith(key+'_'))E('Nom global non préfixé par '+key+'_ : '+m[1]);
const ctx={document:{querySelector:()=>null},window:{},matchMedia:()=>({matches:false}),PERIODS:[],console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir,'_helpers.js'),'utf8').replace(/^const /gm,'var '),ctx);
try{vm.runInContext(src,ctx,{filename:key+'.js'})}catch(e){console.error('ERREUR JS : '+e.stack);process.exit(1)}
const P=ctx.PERIODS.find(p=>p.key===key);if(!P){console.error('PERIODS.push({key:"'+key+'"...}) absent');process.exit(1)}
['y','tr','n','t','tip'].forEach(f=>{if(P[f]==null||P[f]==='')E('Période : champ '+f+' manquant')});
const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s\u00a0\u202f]/g,'');
const bal=(h,where)=>{for(const t of ['div','p','b','ul','ol','li','table','tr','svg','span']){const o=(h.match(new RegExp('<'+t+'[\\s>]','g'))||[]).length,c=(h.match(new RegExp('</'+t+'>','g'))||[]).length;if(o!==c)E(where+' : balises <'+t+'> déséquilibrées ('+o+' ouvertes, '+c+' fermées)')}
 if(/undefined|NaN/.test(h))E(where+' : contient undefined/NaN')};
const isNum=a=>/^-?[\d\s\u202f]+(,\d+)?$/.test(a);
function chkQ(q,where){
 if(!q||typeof q!=='object'){E(where+' : question invalide');return}
 if(!q.q||typeof q.q!=='string')E(where+' : q manquant');else if(!/[?.:!»)]$/.test(q.q.trim()))E(where+' : la question doit finir par ? . ou : → '+q.q);
 if(!q.x)E(where+' : explication x manquante');
 if(q.v){if(typeof q.v!=='function')E(where+' : v doit être une fonction ()=>html');else{try{bal(String(q.v()),where+' v()')}catch(e){E(where+' : v() plante '+e.message)}}}
 const y=q.y;
 if(y==='mcq'){if(!Array.isArray(q.c)||q.c.length<2)E(where+' : mcq avec au moins 2 choix (c[0] = bonne réponse)');else{if(new Set(q.c.map(norm)).size!==q.c.length)E(where+' : choix en double');if(q.fixed&&!(q.o||[]).includes(q.c[0]))E(where+' : fixed sans o contenant c[0]')}}
 else if(y==='tf'){if(typeof q.a!=='boolean')E(where+' : tf a doit être true/false')}
 else if(y==='in'){if(!Array.isArray(q.a)||!q.a.length)E(where+' : in : a = tableau de réponses acceptées');else{if(q.n!=null){const v=Number(q.a[0].replace(/[\s\u202f]/g,'').replace(',','.'));if(Math.abs(v-q.n)>1e-9)E(where+' : n ≠ a[0]')}if(!q.a.every(a=>isNum(a)||/^\d+\/\d+$/.test(a)))W(where+' : réponse texte libre ('+q.a.join(' | ')+') : préférer un QCM sauf mot très court')}}
 else if(y==='order'){if(!Array.isArray(q.items)||q.items.length<3)E(where+' : order : items ≥ 3 (dans le bon ordre)');if(!q.sep)E(where+' : order : sep manquant (ex. "<")')}
 else if(y==='sort'){if(!Array.isArray(q.cats)||q.cats.length<2)E(where+' : sort : cats ≥ 2');if(!Array.isArray(q.items)||q.items.length<3||!q.items.every(it=>Array.isArray(it)&&typeof it[0]==='string'&&Number.isInteger(it[1])&&it[1]<q.cats.length))E(where+' : sort : items = [[texte, indexCat]]')}
 else if(y==='pairs'){if(!Array.isArray(q.p)||q.p.length<3||!q.p.every(p=>Array.isArray(p)&&p.length===2))E(where+' : pairs : p = [[gauche, droite]] × ≥3')}
 else E(where+' : type inconnu '+y);
}
const ids=new Set(),texts=new Set();let nLess=0,nQ=0;
if(!Array.isArray(P.levels)||P.levels.length<3)E('levels : au moins 3 niveaux');
(P.levels||[]).forEach((l,li)=>{const w='Niveau '+(l.id||li);
 if(!l.id||!l.id.startsWith(key+'-'))E(w+' : id doit commencer par "'+key+'-"');if(ids.has(l.id))E(w+' : id en double');ids.add(l.id);
 ['t','s','c','d'].forEach(f=>{if(!l[f])E(w+' : champ '+f+' manquant')});
 if(!Array.isArray(l.lesson)||l.lesson.length<6)E(w+' : au moins 6 fiches de cours');
 const L=l.lesson||[];if(L.length&&!L[L.length-1].tip)E(w+' : la dernière fiche doit être tip:true (« Avec votre enfant »)');
 const content=L.filter(c=>!c.tip),withK=content.filter(c=>c.k).length;if(content.length&&withK/content.length<.7)E(w+' : au moins 70 % des fiches doivent avoir une question k ('+withK+'/'+content.length+')');
 L.forEach((c,ci)=>{if(!c.h||!c.b)E(w+' fiche '+ci+' : h et b requis');else bal(c.b,w+' fiche '+ci);if(c.k){chkQ(c.k,w+' fiche '+ci+' k');texts.add(norm(c.k.q))}});nLess+=L.length;
 if(!Array.isArray(l.quiz)||l.quiz.length<12||l.quiz.length>15)E(w+' : atelier de 12 à 15 exercices (actuellement '+(l.quiz||[]).length+')');
 (l.quiz||[]).forEach((q,qi)=>{chkQ(q,w+' atelier '+qi);texts.add(norm(q.q)+'|'+norm(JSON.stringify(q.c||q.a||q.items||q.p||'')))});nQ+=(l.quiz||[]).length;
 const ys=new Set((l.quiz||[]).map(q=>q.y));if(ys.size<3)W(w+' : varier les types d\'exercices (seulement '+[...ys].join(',')+')');
 if(!l.pp||!Array.isArray(l.pp.d)||l.pp.d.length<2||!Array.isArray(l.pp.p)||l.pp.p.length<2)E(w+' : pp = {d:[2 phrases qui aident], p:[2 pièges]}');
});
const used=new Set();
if(!Array.isArray(P.skills)||!P.skills.length)E('skills manquant');
(P.skills||[]).forEach(([g,items],gi)=>{if(!g||!Array.isArray(items))E('skills['+gi+'] : [titre, [[texte, id ou [ids]]...]]');else items.forEach((it,si)=>{if(!Array.isArray(it)||typeof it[0]!=='string')E('skills['+gi+']['+si+'] format');else[].concat(it[1]).forEach(id=>{if(!ids.has(id))E('skills : id inconnu '+id);used.add(id)})})});
ids.forEach(id=>{if(!used.has(id))E('skills : le niveau '+id+' n\'est relié à aucune notion')});
// bilan final : toutes les questions (au moins 32, et 5 par niveau) ; chaque question est rattachée à son niveau (l) pour les bilans partiels
{const ids=(P.levels||[]).map(l=>l.id),nb=(P.bilan||[]).length,min=Math.max(32,5*ids.length);
 if(!Array.isArray(P.bilan)||nb<min)E('bilan : au moins '+min+' questions (actuellement '+nb+')');
 (P.bilan||[]).forEach((q,i)=>{if(!ids.includes(q.l))E('bilan '+i+' : champ l (niveau de la question) manquant ou inconnu : '+q.l)});
 ids.forEach(id=>{const n=(P.bilan||[]).filter(q=>q.l===id).length;if(n<5)E('bilan : au moins 5 questions pour le niveau '+id+' (actuellement '+n+')')});}
const bt=new Set();(P.bilan||[]).forEach((q,i)=>{chkQ(q,'bilan '+i);const t=norm(q.q);if(bt.has(t+norm(JSON.stringify(q.c||q.a||''))))E('bilan '+i+' : en double');bt.add(t+norm(JSON.stringify(q.c||q.a||'')));if([...texts].some(x=>x===t||x.split('|')[0]===t&&x.split('|')[1]===norm(JSON.stringify(q.c||q.a||q.items||q.p||''))))E('bilan '+i+' : identique à une question du cours ou d\'un atelier : '+q.q)});
console.log(key+' : '+(P.levels||[]).length+' niveaux, '+nLess+' fiches, '+nQ+' exercices, '+(P.bilan||[]).length+' questions de bilan');
warns.forEach(w=>console.log('  avertissement : '+w));errs.forEach(e=>console.log('  ERREUR : '+e));
console.log(errs.length?errs.length+' erreur(s)':'OK');process.exit(errs.length?1:0);
