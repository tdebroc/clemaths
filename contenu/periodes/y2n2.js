// y2n2 : Calculer avec les fractions
// rectangle partagé en cols × rows cases ; on(c,r) : 0 blanc, 1 jaune, 2 bleu
const y2n2_grid=(cols,rows,on,o={})=>{const cw=o.cw||40,ch=o.ch||40,W=cols*cw,H=rows*ch;
 let s='<svg viewBox="-3 -3 '+(W+6)+' '+(H+6)+'" width="100%" style="max-width:'+Math.min(o.max||320,W+6)+'px" role="img" aria-label="'+(o.al||'Rectangle partagé en parts égales')+'">';
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const v=on(c,r);s+='<rect x="'+c*cw+'" y="'+r*ch+'" width="'+cw+'" height="'+ch+'" fill="'+(v===2?'#4a5bd4':v===1?'#ffc531':'#fff')+'" stroke="#22284a" stroke-width="1.5"/>'}
 return s+'<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="none" stroke="#22284a" stroke-width="2.5"/></svg>'};
// n unités partagées chacune en parts égales ; les parts sont regroupées par paquets de grp (numérotés)
const y2n2_units=(n,parts,grp)=>{const per=n<=4?2:3,uw=120,uh=44,gx=16,gy=16,rows=Math.ceil(n/per),W=per*uw+(per-1)*gx,H=rows*uh+(rows-1)*gy,pw=uw/parts;
 let s='<svg viewBox="-3 -3 '+(W+6)+' '+(H+6)+'" width="100%" style="max-width:'+(W+6)+'px" role="img" aria-label="'+n+' unités partagées en '+parts+' parts égales">';
 for(let u=0;u<n;u++){const x0=(u%per)*(uw+gx),y0=Math.floor(u/per)*(uh+gy);
  for(let p=0;p<parts;p++){const g=Math.floor((u*parts+p)/grp),blue=g%2===0;
   s+='<rect x="'+(x0+p*pw).toFixed(1)+'" y="'+y0+'" width="'+pw.toFixed(1)+'" height="'+uh+'" fill="'+(blue?'#4a5bd4':'#ffc531')+'" stroke="#22284a" stroke-width="1.5"/>'+
    '<text x="'+(x0+p*pw+pw/2).toFixed(1)+'" y="'+(y0+uh/2+6)+'" text-anchor="middle" font-family="Lexend,sans-serif" font-size="16" font-weight="700" fill="'+(blue?'#fff':'#22284a')+'">'+(g+1)+'</text>'}
  s+='<rect x="'+x0+'" y="'+y0+'" width="'+uw+'" height="'+uh+'" fill="none" stroke="#22284a" stroke-width="3"/>'}
 return s+'</svg>'};
// fraction dont le numérateur et le dénominateur sont des expressions
const y2n2_fr=(n,d)=>'<span class="fr"><b>'+n+'</b><b>'+d+'</b></span>';
const y2n2_big=(n,d)=>'<div style="font-size:30px;font-weight:800">'+y2n2_fr(n,d)+'</div>';
// met en forme les fractions simples (chiffres/chiffres) d'une fiche
const y2n2_x=s=>s.replace(/(\d+)\/(\d+)/g,(m,a,b)=>fx('['+a+'/'+b+']'));

PERIODS.push({key:'y2n2',y:1,tr:'n',n:2,t:'Calculer avec les fractions',
 tip:'Simplifiez toujours le résultat : une fraction irréductible, c\'est la réponse attendue.',
 levels:[
 /* ---------------- 1 ---------------- */
 {id:'y2n2-1',t:'Fractions égales',s:'Fractions égales, fractions décimales, diviser par un décimal',c:'#4a5bd4',d:'#3846b0',
  lesson:[
  {h:`Rappel : qu'est-ce qu'une fraction ?`,b:`<p>Une fraction-partage est une <b>fraction d'unité</b> : on découpe l'unité en parts égales et on en prend un certain nombre. Dans 3/4, le dénominateur 4 dit en combien de parts on découpe, le numérateur 3 dit combien de parts on prend.</p><div class="key">Une fraction a un numérateur <b>entier</b> et un dénominateur <b>entier</b> (non nul).</div><p>2/5, 13/2, 14/20 ou 9/3 sont des fractions. En revanche ${fx('[9,4/3]')} ou ${y2n2_fr('26','7,8')} ne sont pas des fractions : on parle seulement d'écritures fractionnaires.</p>`,
   k:{y:'mcq',q:`Laquelle de ces écritures est une fraction ?`,c:['14/20','9,4/3','2,5/4','12,6/9'],x:`Seule 14/20 a un numérateur et un dénominateur entiers.`}},
  {h:`La fraction décimale`,b:`<p>Une <b>fraction décimale</b> a un numérateur entier et un dénominateur égal à 10, 100, 1 000…</p><p>Exemples : 1/10, 3/10, 36/100, 25/10. Mais ${fx('[25,6/10]')} n'en est pas une : son numérateur n'est pas entier.</p><div class="key">Toute fraction décimale est une fraction, mais toute fraction n'est pas une fraction décimale : 1/3 n'en est pas une.</div><p>Les fractions décimales font le lien avec les nombres décimaux : 36/100 = 0,36.</p>`,
   k:{y:'tf',q:`36/100 est une fraction décimale.`,a:true,x:`Son numérateur 36 est entier et son dénominateur est 100.`}},
  {h:`Deux fractions égales`,b:`<p>Le même rectangle est découpé deux fois. À gauche, en 6 parts égales : on colorie 5 parts. À droite, en 24 parts plus petites : on colorie 20 parts.</p><div class="vis"><div class="cap">${y2n2_grid(6,1,c=>c<5?1:0,{cw:30,ch:100,al:'Rectangle en 6 parts, 5 coloriées'})}<b>5/6</b></div><div class="cap">${y2n2_grid(6,4,c=>c<5?1:0,{cw:30,ch:25,al:'Rectangle en 24 parts, 20 coloriées'})}<b>20/24</b></div></div><p>La surface coloriée est exactement la même : on dit que les fractions sont <b>égales</b>. 5/6 = 20/24.</p>`,
   k:{y:'mcq',q:`Quelle fraction est égale à 5/6 ?`,c:['10/12','5/12','10/6','6/5'],x:`5 × 2 = 10 et 6 × 2 = 12 : 5/6 = 10/12.`}},
  {h:`La propriété des fractions égales`,b:`<p>Pour passer de 5/6 à 20/24, on a multiplié le numérateur <b>et</b> le dénominateur par le même nombre, 4 :</p><div class="vis" style="font-size:26px;font-weight:800">${fx('[5/6]')} = ${y2n2_fr('5 × 4','6 × 4')} = ${fx('[20/24]')}</div><div class="key">Une fraction ne change pas quand on <b>multiplie</b> ou quand on <b>divise</b> son numérateur et son dénominateur par un même nombre différent de 0.</div><p>Dans l'autre sens : 20/24 = 5/6 en divisant les deux termes par 4.</p>`,
   k:{y:'in',q:`Complète : 3/7 = ?/28.`,a:['12'],n:12,x:`28 = 7 × 4, donc on multiplie aussi 3 par 4 : 3/7 = 12/28.`}},
  {h:`Une infinité de fractions égales`,b:`<p>On peut multiplier par 2, par 4, par 6, par 100… À chaque fois, on obtient une nouvelle fraction égale.</p><div class="key">2/3 = 4/6 = 8/12 = 12/18 = 200/300 = …</div><p>Il y a donc une <b>infinité</b> de fractions égales à une fraction donnée. Elles désignent toutes le même nombre, comme « une demi-heure » et « 30 minutes » désignent la même durée.</p>`,
   k:{y:'tf',q:`Il existe exactement 10 fractions égales à 1/2.`,a:false,x:`Il y en a une infinité : 2/4, 3/6, 4/8, 50/100…`}},
  {h:`Trouver le nombre manquant`,b:`<p>Pour compléter 3/4 = ?/20, on cherche le nombre <i>k</i> qui fait passer de 4 à 20 : 20 = 4 × 5, donc <i>k</i> = 5 et ? = 3 × 5 = 15.</p><p>Pour 12/18 = 2/?, on divise : 12 : 6 = 2, donc ? = 18 : 6 = 3.</p><div class="warn">Parfois, <i>k</i> n'est pas un nombre décimal exact. Pour écrire 1/3 avec le dénominateur 10, il faudrait <i>k</i> = 10 : 3 = 3,333… : c'est impossible.</div>`,
   k:{y:'in',q:`Complète : 35/45 = 7/?.`,a:['9'],n:9,x:`35 : 5 = 7, donc on divise aussi 45 par 5 : 35/45 = 7/9.`}},
  {h:`Écrire une fraction en fraction décimale`,b:`<p>Certaines fractions <b>peuvent s'écrire</b> avec un dénominateur 10, 100 ou 1 000 :</p><div class="key">2/5 = 4/10&nbsp;;<br>13/2 = 65/10&nbsp;;<br>14/25 = 56/100&nbsp;;<br>9/3 = 3 = 30/10</div><p>Tout nombre entier peut s'écrire sous forme de fraction décimale. En revanche, 1/3, 5/6, 3/7 ou 25/3 ne peuvent pas s'écrire avec un dénominateur 10, 100, 1 000… : aucune multiplication de 3, 6 ou 7 ne donne une puissance de 10.</p>`,
   k:{y:'mcq',q:`Quelle fraction peut s'écrire avec le dénominateur 100 ?`,c:['7/25','1/3','5/6','2/7'],x:`25 × 4 = 100, donc 7/25 = 28/100. Pour 3, 6 et 7, c'est impossible.`}},
  {h:`Placer des fractions sur une droite graduée`,b:`<p>Pour placer 7/3, 13/6 et 3/2 sur la même droite, on choisit un découpage commun de l'unité : ici en <b>6</b>, car 3 et 2 divisent 6.</p><div class="key">7/3 = 14/6&nbsp;;<br>3/2 = 9/6</div><div class="vis">${nline({a:0,b:3,n:18,lab:6,pts:[['A',14],['B',13],['C',9]]})}</div><p>A = 14/6 = 7/3, B = 13/6, C = 9/6 = 3/2. Avec une unité de 3 cm, chaque sixième mesure 5 mm.</p>`,
   k:{y:'mcq',q:`Sur cette droite, l'unité est partagée en 6. Quel point correspond à 3/2 ?`,v:()=>nline({a:0,b:3,n:18,lab:6,pts:[['A',9],['B',4],['C',15]]}),c:['A','B','C'],x:`3/2 = 9/6 : il faut compter 9 sixièmes depuis 0. B vaut 4/6 et C vaut 15/6.`}},
  {h:`Diviser par un décimal : les quotients égaux`,b:`<p>La propriété des fractions égales sert aussi à <b>diviser par un nombre décimal</b>. Écrivons 3,25 : 2,5 sous forme fractionnaire, puis multiplions les deux termes par 10 :</p><div class="vis" style="font-size:24px;font-weight:800">${y2n2_fr('3,25','2,5')} = ${y2n2_fr('32,5','25')}</div><div class="key">On ne change pas un quotient en multipliant le dividende et le diviseur par le même nombre. Diviser 3,25 par 2,5 revient à diviser 32,5 par 25.</div><p>Il suffit que le <b>diviseur</b> devienne entier ; le dividende peut rester décimal.</p>`,
   k:{y:'mcq',q:`Diviser 4,8 par 0,12 revient à diviser :`,c:['480 par 12','48 par 12','4,8 par 12','480 par 120'],x:`On multiplie les deux nombres par 100 pour que le diviseur 0,12 devienne 12.`}},
  {h:`La division posée`,b:`<p>Pose et effectue l’opération suivante.<br><b>3,25 : 2,5</b></p><ol><li>On barre la virgule du diviseur : 2,5 devient 25 (× 10).</li><li>On décale la virgule du dividende d'autant de rangs : 3,25 devient 32,5.</li><li>On pose 32,5 : 25 et on place bien la virgule au quotient.</li></ol><div class="vis">${potence('32,5','25','1,3',['-25','  7 5',' -7 5','    0'])}</div><p>3,25 : 2,5 = 1,3. Autre exemple : 158,01 : 0,46 = 15 801 : 46 = 343,5 (× 100).</p>`,
   k:{y:'in',q:`Calcule 510 ÷ 6,8.`,a:['75'],n:75,x:`On multiplie par 10 : 5 100 ÷ 68 = 75.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Pliez une feuille en 3, coloriez 2 bandes, puis repliez en 6 : l'enfant voit que 2/3 = 4/6 sans changer la surface.</li><li>Jouez au « nombre manquant » à l'oral : « 3/5, c'est combien de vingtièmes ? »</li><li>Faites-lui dire la règle à voix haute : « je multiplie en haut <b>et</b> en bas par le même nombre ».</li><li>Avec la calculatrice, vérifiez que 3,25 : 2,5 et 32,5 : 25 donnent le même résultat.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Complète : 2/5 = ?/35.`,a:['14'],n:14,x:`35 = 5 × 7, donc 2 × 7 = 14.`},
  {y:'in',q:`Complète : 4/9 = 20/?.`,a:['45'],n:45,x:`20 = 4 × 5, donc 9 × 5 = 45.`},
  {y:'in',q:`Complète : 18/24 = ?/4.`,a:['3'],n:3,x:`24 : 6 = 4, donc 18 : 6 = 3.`},
  {y:'in',q:`Complète : 42/56 = 6/?.`,a:['8'],n:8,x:`42 : 7 = 6, donc 56 : 7 = 8.`},
  {y:'mcq',q:`Quelle fraction n'est pas égale à 3/4 ?`,c:['9/16','6/8','75/100','15/20'],x:`9 = 3 × 3 mais 16 = 4 × 4 : on n'a pas multiplié par le même nombre.`},
  {y:'tf',q:`Cette écriture est une fraction.`,v:()=>y2n2_big('26','7,8'),a:false,x:`Son dénominateur 7,8 n'est pas entier.`},
  {y:'tf',q:`25,6/10 est une fraction décimale.`,a:false,x:`Son numérateur 25,6 n'est pas entier.`},
  {y:'mcq',q:`Quelle fraction décimale est égale à 13/20 ?`,c:['65/100','13/100','26/10','65/10'],x:`20 × 5 = 100, donc 13 × 5 = 65 : 13/20 = 65/100.`},
  {y:'sort',q:`Classe chaque fraction : peut-elle s'écrire avec un dénominateur 10, 100 ou 1 000 ?`,cats:['Oui','Non'],items:[['3/5',0],['7/4',0],['9/3',0],['2/3',1],['5/6',1],['4/7',1]],why:["3/5 = 6/10.","7/4 = 175/100.","9/3 = 3 = 30/10.","Le dénominateur irréductible 3 ne divise aucune puissance de 10.","Le dénominateur irréductible 6 contient le facteur 3.","Le dénominateur irréductible 7 ne divise aucune puissance de 10."],x:`3/5 = 6/10, 7/4 = 175/100 et 9/3 = 3 = 30/10. Pour 2/3, 5/6 et 4/7, c'est impossible.`},
  {y:'pairs',q:`Associe chaque nombre à un nombre qui lui est égal.`,p:[['14/8','7/4'],['15/10','1,5'],['45/105','3/7'],['33/100','0,33']],x:`14/8 = 7/4 (÷ 2), 15/10 = 1,5, 45/105 = 3/7 (÷ 15), 33/100 = 0,33.`},
  {y:'in',q:`Sur une droite graduée en sixièmes, le point A est à 14 graduations de 0. Quelle fraction repère le point A ?`,v:()=>nline({a:0,b:3,n:18,lab:6,pts:[['A',14]]}),a:['14/6','7/3'],h:`Écris par exemple 2/7`,x:`14 sixièmes : 14/6, que l'on peut simplifier en 7/3.`},
  {y:'in',q:`Calcule 360,45 ÷ 4,5.`,a:['80,1'],n:80.1,x:`On multiplie par 10 : 3 604,5 ÷ 45 = 80,1.`},
  {y:'in',q:`Calcule 608 ÷ 0,64.`,a:['950'],n:950,x:`On multiplie par 100 : 60 800 ÷ 64 = 950.`},
  {y:'mcq',q:`Pour calculer 158,01 ÷ 0,46, par quel nombre multiplie-t-on le dividende et le diviseur ?`,c:['100','10','1 000','46'],x:`0,46 × 100 = 46 devient entier. On calcule 15 801 ÷ 46 = 343,5.`}
  ],
  pp:{d:['« On multiplie en haut et en bas par le même nombre : la part coloriée reste la même, elle est juste découpée plus finement. »','« Avant de poser la division, rends d\'abord le diviseur entier. »'],p:['Ajouter le même nombre en haut et en bas : 2/3 et 4/5 ne sont pas égales.','Décaler la virgule du diviseur sans décaler d\'autant celle du dividende.']}},

 /* ---------------- 2 ---------------- */
 {id:'y2n2-2',t:'Simplifier une fraction',s:'Facteurs premiers, PGCD, fraction irréductible',c:'#ff8a3d',d:'#e0661c',
  lesson:[
  {h:`Simplifier, c'est quoi ?`,b:`<p><b>Simplifier</b> une fraction, c'est chercher une fraction qui lui est égale, avec un dénominateur plus petit. On divise le numérateur et le dénominateur par un même nombre.</p><div class="key">12/18 = 6/9 = 2/3</div><p>Quand on ne peut plus simplifier, la fraction est <b>irréductible</b>. C'est la forme attendue pour un résultat. 2/3 est irréductible : 2 et 3 n'ont aucun diviseur commun à part 1.</p><div class="tip">${mascot()}<div>« Irréductible » est un mot difficile : faites-le répéter et expliquer, « qu'on ne peut plus réduire ».</div></div>`,
   k:{y:'tf',q:`Simplifier une fraction change sa valeur.`,a:false,x:`La fraction simplifiée est égale à la fraction de départ : seule l'écriture change.`}},
  {h:`Cas simple : un facteur commun visible`,b:`<p>On écrit le numérateur et le dénominateur sous forme de <b>produits</b>, puis on barre le facteur commun :</p><div class="vis" style="font-size:24px;font-weight:800">${fx('[15/20]')} = ${y2n2_fr('3 × <s>5</s>','4 × <s>5</s>')} = ${fx('[3/4]')}</div><p>Les tables de multiplication sont ici indispensables : il faut « voir » que 15 et 20 sont tous deux dans la table de 5.</p>`,
   k:{y:'in',q:`Simplifie 21/28 au maximum.`,a:['3/4'],h:`Écris par exemple 2/7`,x:`21 = 3 × 7 et 28 = 4 × 7 : on barre le 7, il reste 3/4.`}},
  {h:`Rappel : les nombres premiers`,b:`<p>Un <b>nombre premier</b> n'a que deux diviseurs : 1 et lui-même. Les premiers sont 2, 3, 5, 7, 11, 13, 17, 19, 23…</p><p>Tout nombre se <b>décompose</b> en produit de nombres premiers : 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.</p><div class="key">Divisible par 2 : se termine par 0, 2, 4, 6, 8&nbsp;;<br>par 3 : la somme des chiffres est dans la table de 3&nbsp;;<br>par 5 : se termine par 0 ou 5&nbsp;;<br>par 9 : la somme des chiffres est dans la table de 9</div>`,
   k:{y:'mcq',q:`Quelle est la décomposition de 60 en facteurs premiers ?`,c:['2 × 2 × 3 × 5','2 × 3 × 5','2 × 2 × 2 × 5','3 × 4 × 5'],x:`60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Dans 3 × 4 × 5, le 4 n'est pas premier.`}},
  {h:`Simplifier en décomposant`,b:`<p>Pour une fraction moins évidente, on décompose les deux nombres en facteurs premiers, puis on barre les facteurs communs :</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[72/120]')} = ${y2n2_fr('<s>2 × 2 × 2 × 3</s> × 3','<s>2 × 2 × 2 × 3</s> × 5')} = ${fx('[3/5]')}</div><div class="warn">On barre toujours un facteur <b>commun</b> en haut et en bas, une fois de chaque côté.</div>`,
   k:{y:'in',q:`Simplifie 36/84 au maximum.`,a:['3/7'],h:`Écris par exemple 2/7`,x:`36 = 2 × 2 × 3 × 3 et 84 = 2 × 2 × 3 × 7 : on barre 2 × 2 × 3, il reste 3/7.`}},
  {h:`Une grande fraction`,b:`<p>Simplifions ${fx('[729/1 701]')}. Les sommes des chiffres (18 et 9) sont dans la table de 9 : on divise par 9 tant que c'est possible.</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[729/1 701]')} = ${y2n2_fr('9 × 9 × 9','9 × 9 × 21')}</div><p>On décompose ensuite 9 = 3 × 3 et 21 = 3 × 7, puis on barre les facteurs communs 9 × 9 × 3 au numérateur et au dénominateur :</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[729/1 701]')} = ${y2n2_fr('<s>9 × 9 × 3</s> × 3','<s>9 × 9 × 3</s> × 7')} = ${fx('[3/7]')}</div>`,
   k:{y:'tf',q:`Le nombre 1 701 est divisible par 9.`,a:true,x:`1 + 7 + 0 + 1 = 9, qui est dans la table de 9.`}},
  {h:`Deuxième méthode : le PGCD`,b:`<p>Le <b>PGCD</b> (plus grand commun diviseur) est le produit des facteurs premiers communs. Diviser par le PGCD donne directement la fraction irréductible.</p><div class="key">PGCD (729 ; 1 701) = 9 × 9 × 3 = 243&nbsp;;<br>729 = 243 × 3 et 1 701 = 243 × 7</div><p>On divise le numérateur et le dénominateur par 243 :</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[729/1 701]')} = ${y2n2_fr('729 : 243','1 701 : 243')} = ${fx('[3/7]')}</div><p>Pour de très grands nombres, la calculatrice peut aider à trouver le PGCD.</p>`,
   k:{y:'in',q:`Simplifie la fraction 168/180 à l’aide du PGCD.`,a:['14/15'],h:`Écris par exemple 2/7`,x:`168 = 2 × 2 × 2 × 3 × 7.
180 = 2 × 2 × 3 × 3 × 5.
PGCD (168 ; 180) = 2 × 2 × 3 = 12.
On divise le numérateur et le dénominateur par 12 : 168 : 12 = 14 et 180 : 12 = 15.
La fraction irréductible est donc 14/15.`}},
  {h:`Une somme ? On calcule d'abord`,b:`<p>Si le numérateur ou le dénominateur contient une <b>somme</b> ou une <b>différence</b>, on la calcule avant de simplifier :</p><div class="vis" style="font-size:24px;font-weight:800">${y2n2_fr('7 + 8','12 + 8')} = ${fx('[15/20]')} = ${fx('[3/4]')}</div><div class="warn">On ne barre jamais un nombre dans une somme ! Barrer les 8 donnerait 7/12, qui n'est pas égal à 3/4.</div>`,
   k:{y:'in',q:`Quelle est la forme irréductible de cette fraction ?`,v:()=>y2n2_big('6 + 9','10 + 15'),a:['3/5'],h:`Écris par exemple 2/7`,x:`On calcule d'abord : 15/25, puis on simplifie par 5 : 3/5.`}},
  {h:`Un produit ? On simplifie d'abord`,b:`<p>Si la fraction contient des <b>produits</b>, on ne les effectue pas : on décompose chaque facteur et on barre.</p><div class="vis" style="font-size:20px;font-weight:800">${y2n2_fr('8 × 15','12 × 25')} = ${y2n2_fr('2 × <s>2 × 2</s> × <s>3 × 5</s>','<s>2 × 2 × 3</s> × 5 × <s>5</s>')} = ${fx('[2/5]')}</div><p>Ce réflexe évite de calculer 120/300 puis de chercher comment le simplifier.</p>`,
   k:{y:'in',q:`Sans effectuer les produits, donne la valeur de cette fraction.`,v:()=>y2n2_big('9 × 14','21 × 6'),a:['1','1/1'],h:`Simplifie les facteurs communs.`,x:`9 × 14 = 3 × 3 × 2 × 7 et 21 × 6 = 3 × 7 × 2 × 3 : tous les facteurs communs se simplifient. On obtient 1/1 = 1.`}},
  {h:`Irréductible ou pas ?`,b:`<p>Avant de rendre un résultat, on vérifie que la fraction est irréductible :</p><ul><li>Les deux nombres sont pairs ? On peut encore diviser par 2.</li><li>Les sommes des chiffres sont toutes deux dans la table de 3 ? On peut diviser par 3.</li><li>Les deux se terminent par 0 ou 5 ? On peut diviser par 5.</li></ul><p>Exemple : 13/39 semble irréductible, mais 39 = 3 × 13, donc 13/39 = 1/3.</p>`,
   k:{y:'sort',q:`Classe chaque fraction : est-elle irréductible ou simplifiable ?`,cats:['Irréductible','Simplifiable'],items:[['7/12',0],['9/15',1],['11/13',0],['14/21',1]],why:["7 et 12 n'ont aucun diviseur commun autre que 1.","9/15 = 3/5 en divisant par 3.","11 et 13 n'ont aucun diviseur commun autre que 1.","14/21 = 2/3 en divisant par 7."],x:`9/15 = 3/5 et 14/21 = 2/3. 7/12 et 11/13 n'ont aucun facteur commun.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Révisez les tables de multiplication par petits défis : c'est la clé pour voir les facteurs communs.</li><li>Faites décomposer des nombres en « arbre » : 60, puis 30 et 2, puis 15 et 2…</li><li>Demandez toujours : « Peux-tu encore simplifier ? » avant de valider une réponse.</li><li>Montrez le piège de la somme avec un exemple chiffré : 7 + 8 sur 12 + 8, ce n'est pas 7/12.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Simplifie 24/36 au maximum.`,a:['2/3'],h:`Écris par exemple 2/7`,x:`On divise par 12 : 2/3.`},
  {y:'in',q:`Simplifie 45/60 au maximum.`,a:['3/4'],h:`Écris par exemple 2/7`,x:`On divise par 15 : 3/4.`},
  {y:'in',q:`Simplifie 56/98 au maximum.`,a:['4/7'],h:`Écris par exemple 2/7`,x:`56 = 2 × 2 × 2 × 7 et 98 = 2 × 7 × 7 : on barre 2 × 7, il reste 4/7.`},
  {y:'in',q:`Simplifie 150/250 au maximum.`,a:['3/5'],h:`Écris par exemple 2/7`,x:`On divise par 50 : 3/5.`},
  {y:'in',q:`Simplifie 360/840 au maximum.`,a:['3/7'],h:`Écris par exemple 2/7`,x:`On divise par 10 (36/84), puis par 12 : 3/7. Le PGCD est 120.`},
  {y:'mcq',q:`Quelle est la décomposition de 2 385 en facteurs premiers ?`,c:['3 × 3 × 5 × 53','3 × 5 × 53','3 × 3 × 5 × 43','2 × 3 × 5 × 53'],x:`2 385 = 5 × 477 = 5 × 9 × 53 = 3 × 3 × 5 × 53. Les autres produits ne donnent pas 2 385.`},
  {y:'tf',q:`La fraction 17/51 est irréductible.`,a:false,x:`51 = 3 × 17, donc 17/51 = 1/3.`},
  {y:'tf',q:`La fraction 16/45 est irréductible.`,a:true,x:`16 = 2 × 2 × 2 × 2 et 45 = 3 × 3 × 5 : aucun facteur commun.`},
  {y:'mcq',q:`Quel est le PGCD de 72 et 120 ?`,c:['24','360','5','144'],x:`72 = 2 × 2 × 2 × 3 × 3 et 120 = 2 × 2 × 2 × 3 × 5 : PGCD = 2 × 2 × 2 × 3 = 24.`},
  {y:'in',q:`Simplifie cette fraction au maximum.`,v:()=>y2n2_big('12 + 18','20 + 30'),a:['3/5'],h:`Écris par exemple 2/7`,x:`On calcule d'abord : 30/50, puis on simplifie par 10 : 3/5.`},
  {y:'in',q:`Simplifie cette fraction au maximum, sans effectuer les produits.`,v:()=>y2n2_big('6 × 25','10 × 9'),a:['5/3'],h:`Écris par exemple 2/7`,x:`(2 × 3 × 5 × 5)/(2 × 5 × 3 × 3) : on barre 2 × 3 × 5, il reste 5/3.`},
  {y:'tf',q:`On peut barrer les deux 8 : cette fraction est égale à 7/12.`,v:()=>y2n2_big('7 + 8','12 + 8'),a:false,x:`On ne barre jamais dans une somme. La fraction vaut 15/20 = 3/4.`},
  {y:'sort',q:`Classe chaque fraction : est-elle irréductible ou simplifiable ?`,cats:['Irréductible','Simplifiable'],items:[['8/15',0],['21/35',1],['9/20',0],['33/44',1],['13/39',1],['25/36',0]],why:["8 et 15 n'ont aucun diviseur commun autre que 1.","21/35 = 3/5 en divisant par 7.","9 et 20 n'ont aucun diviseur commun autre que 1.","33/44 = 3/4 en divisant par 11.","13/39 = 1/3 en divisant par 13.","25 et 36 n'ont aucun diviseur commun autre que 1."],x:`21/35 = 3/5, 33/44 = 3/4, 13/39 = 1/3. Les autres n'ont aucun facteur commun.`},
  {y:'pairs',q:`Associe chaque fraction à sa forme irréductible.`,p:[['18/27','2/3'],['35/50','7/10'],['40/64','5/8'],['22/55','2/5']],x:`On divise par 9, par 5, par 8 et par 11.`}
  ],
  pp:{d:['« Décompose d\'abord, puis barre ce qui est commun en haut et en bas. »','« Peux-tu encore diviser les deux nombres par 2, par 3 ou par 5 ? »'],p:['Barrer des nombres dans une somme : 7 + 8 sur 12 + 8 ne vaut pas 7/12.','S\'arrêter trop tôt : 12/18 = 6/9 n\'est pas encore irréductible.']}},

 /* ---------------- 3 ---------------- */
 {id:'y2n2-3',t:'Comparer des fractions',s:'Comparer, réduire, ranger',c:'#2bb673',d:'#1f9a5e',
  lesson:[
  {h:`Introduction : comparer des fractions`,b:`<p>Pour comparer deux fractions, on cherche laquelle est la plus grande, la plus petite, ou si elles sont égales.</p><p><b>Nous étudierons quatre cas :</b></p><ol><li>Fractions de même dénominateur.</li><li>Fractions de même numérateur.</li><li>Comparaison par rapport à 1.</li><li>Fractions de dénominateurs différents.</li></ol>`},
  {h:`Fractions de même dénominateur`,b:`<div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p><b>Comparons les fractions ${fx('[4/11]')} et ${fx('[7/11]')}.</b></p><p>Les dénominateurs sont identiques : on compare directement les numérateurs.</p><p>4 est inférieur à 7.</p><p><b>Donc ${fx('[4/11]')} &lt; ${fx('[7/11]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 9/13 et 6/13.`,c:["9/13 > 6/13","9/13 < 6/13","9/13 = 6/13","On ne peut pas les comparer"],x:`Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
9 > 6, donc 9/13 > 6/13.`}},
  {h:`Fractions de même numérateur`,b:`<p><b>Comparons les fractions ${fx('[3/8]')} et ${fx('[3/4]')}.</b></p><div class="key">Si deux fractions positives ont le même numérateur, la plus grande est celle qui a le plus petit dénominateur.</div><p>Des huitièmes sont plus petits que des quarts. On prend trois parts dans les deux cas.</p><p><b>Donc ${fx('[3/8]')} &lt; ${fx('[3/4]')}.</b></p><div class="warn">L'enfant pense souvent que ${fx('[3/8]')} &gt; ${fx('[3/4]')} « parce que 8 &gt; 4 ». Faites-lui dessiner les deux parts.</div>`,
   k:{y:'mcq',q:`Compare les fractions 3/10 et 3/7. Quelle affirmation est juste ?`,c:["3/10 < 3/7","3/10 > 3/7","3/10 = 3/7","On ne peut pas les comparer"],x:`Même numérateur : le plus petit dénominateur correspond aux plus grandes parts. 7 < 10.
Donc 3/10 < 3/7.`}},
  {h:`Comparer par rapport à 1`,b:`<p><b>Comparons les fractions ${fx('[54/49]')} et ${fx('[49/54]')}.</b></p><div class="key">Une fraction est supérieure à 1 si son numérateur est supérieur à son dénominateur. Elle est inférieure à 1 si son numérateur est inférieur à son dénominateur. Elle est égale à 1 si le numérateur et le dénominateur sont égaux.</div><p>54 &gt; 49, donc ${fx('[54/49]')} &gt; 1.</p><p>49 &lt; 54, donc ${fx('[49/54]')} &lt; 1.</p><p><b>Donc ${fx('[54/49]')} &gt; ${fx('[49/54]')}.</b></p><div class="tip">${mascot()}<div>Faites écrire les deux comparaisons à 1, puis la conclusion.</div></div>`,
   k:{y:'mcq',q:`Compare les fractions 5/8 et 7/6.`,c:["5/8 < 7/6","5/8 > 7/6","5/8 = 7/6","On ne peut pas les comparer"],x:`5 < 8, donc 5/8 < 1.
7 > 6, donc 7/6 > 1.
Donc 5/8 < 7/6.`}},
  {h:`Réduire au même dénominateur`,b:`<p><b>Comparons les fractions ${fx('[3/4]')} et ${fx('[5/6]')}.</b></p><p>Lorsque les dénominateurs sont différents et que les comparaisons directes ne suffisent pas, on réécrit les fractions avec un même dénominateur, le plus petit possible.</p><div class="key">Réduire au même dénominateur, c'est trouver un multiple commun des dénominateurs, puis multiplier le numérateur et le dénominateur de chaque fraction par un même nombre. La valeur de chaque fraction ne change pas.</div><p>12 est un multiple de 4 et de 6.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[3/4]')} = ${y2n2_fr('3 × 3','4 × 3')} = ${fx('[9/12]')}</div><div style="width:100%;text-align:center">${fx('[5/6]')} = ${y2n2_fr('5 × 2','6 × 2')} = ${fx('[10/12]')}</div></div><p>Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</p><p>${fx('[9/12]')} &lt; ${fx('[10/12]')}</p><p><b>Donc ${fx('[3/4]')} &lt; ${fx('[5/6]')}.</b></p><p>Nous allons étudier trois cas selon les dénominateurs.</p>`,
   k:{y:'mcq',q:`Compare les fractions 7/9 et 5/6. Quelle affirmation est juste ?`,c:['7/9 < 5/6','7/9 > 5/6','7/9 = 5/6','On ne peut pas les comparer'],x:`18 est un multiple commun de 9 et de 6.
On réduit au même dénominateur : 7/9 = 14/18 et 5/6 = 15/18.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
14/18 < 15/18.
Donc 7/9 < 5/6.`}},
  {h:`Cas 1 : un dénominateur est multiple de l'autre`,b:`<p><b>Comparons les fractions ${fx('[2/4]')} et ${fx('[3/8]')}.</b></p><p>Comme 8 est un multiple de 4 (8 = 4 × 2), on écrit ${fx('[2/4]')} avec le dénominateur 8 :</p><div class="vis" style="font-size:24px;font-weight:800">${fx('[2/4]')} = ${y2n2_fr('2 × 2','4 × 2')} = ${fx('[4/8]')}</div><p>${fx('[4/8]')} et ${fx('[3/8]')} ont maintenant le même dénominateur.</p><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[4/8]')} &gt; ${fx('[3/8]')}</p><p><b>Donc ${fx('[2/4]')} &gt; ${fx('[3/8]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 5/6 et 7/24.`,c:['5/6 > 7/24','5/6 < 7/24','5/6 = 7/24','On ne peut pas les comparer'],x:`24 est un multiple de 6 (24 = 6 × 4). On multiplie le numérateur et le dénominateur de 5/6 par 4 : 5/6 = 20/24.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
20/24 > 7/24.
Donc 5/6 > 7/24.`}},
  {h:`Cas 2 : dénominateurs sans facteur commun autre que 1`,b:`<p><b>Comparons les fractions ${fx('[2/3]')} et ${fx('[3/5]')}.</b></p><p>On liste les multiples des dénominateurs :</p><div class="key">Multiples de 3 : 3, 6, 9, 12, <b>15</b>, 18…<br>Multiples de 5 : 5, 10, <b>15</b>, 20…</div><p>3 et 5 sont premiers entre eux : leur plus petit multiple commun est leur produit, 15. On multiplie le numérateur et le dénominateur de chaque fraction par le dénominateur de l'autre.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[2/3]')} = ${y2n2_fr('2 × 5','3 × 5')} = ${fx('[10/15]')}</div><div style="width:100%;text-align:center">${fx('[3/5]')} = ${y2n2_fr('3 × 3','5 × 3')} = ${fx('[9/15]')}</div></div><p>${fx('[10/15]')} et ${fx('[9/15]')} ont maintenant le même dénominateur.</p><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[10/15]')} &gt; ${fx('[9/15]')}</p><p><b>Donc ${fx('[2/3]')} &gt; ${fx('[3/5]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 3/4 et 2/7.`,c:["3/4 > 2/7","3/4 < 2/7","3/4 = 2/7","On ne peut pas les comparer"],x:`4 et 7 sont premiers entre eux : 4 × 7 = 28.
On réduit au dénominateur 28 : 3/4 = 21/28 et 2/7 = 8/28.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
21/28 > 8/28.
Donc 3/4 > 2/7.`}},
  {h:`Cas 3 : dénominateurs avec un facteur commun différent de 1`,b:`<p><b>Comparons les fractions ${fx('[2/9]')} et ${fx('[5/12]')}.</b></p><p>9 et 12 ont 3 comme facteur commun. Aucun des deux n'est multiple de l'autre. On cherche le plus petit multiple commun.</p><div class="key">Multiples de 9 : 9, 18, 27, <b>36</b>, 45…<br>Multiples de 12 : 12, 24, <b>36</b>, 48…</div><p>36 est le plus petit dénominateur commun.</p><p>36 = 9 × 4 et 36 = 12 × 3.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[2/9]')} = ${y2n2_fr('2 × 4','9 × 4')} = ${fx('[8/36]')}</div><div style="width:100%;text-align:center">${fx('[5/12]')} = ${y2n2_fr('5 × 3','12 × 3')} = ${fx('[15/36]')}</div></div><p>${fx('[8/36]')} et ${fx('[15/36]')} ont maintenant le même dénominateur.</p><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[8/36]')} &lt; ${fx('[15/36]')}</p><p><b>Donc ${fx('[2/9]')} &lt; ${fx('[5/12]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 7/10 et 11/15.`,c:["7/10 < 11/15","7/10 > 11/15","7/10 = 11/15","On ne peut pas les comparer"],x:`Multiples de 10 : 10, 20, 30… ; multiples de 15 : 15, 30… Le plus petit multiple commun est 30.
On réduit au dénominateur 30 : 7/10 = 21/30 et 11/15 = 22/30.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
21/30 < 22/30.
Donc 7/10 < 11/15.`}},
  {h:`Utiliser le PPCM pour comparer`,b:`<p><b>Comparons les fractions ${fx('[5/8]')} et ${fx('[7/12]')}.</b></p><p>Le <b>PPCM</b> (plus petit commun multiple) de deux nombres est le plus petit nombre non nul qui est à la fois multiple de l'un et de l'autre.</p><p>On peut l'obtenir sans lister les multiples, en décomposant les dénominateurs en facteurs premiers : 8 = 2³ et 12 = 2² × 3.</p><div class="key">Pour calculer le PPCM, on prend tous les facteurs premiers présents dans l'une ou l'autre décomposition, chacun avec son plus grand exposant.<br>PPCM (8 ; 12) = 2³ × 3 = 24.</div><p>24 est le plus petit dénominateur commun. On utilise 24 plutôt que le produit 8 × 12 = 96.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[5/8]')} = ${y2n2_fr('5 × 3','8 × 3')} = ${fx('[15/24]')}</div><div style="width:100%;text-align:center">${fx('[7/12]')} = ${y2n2_fr('7 × 2','12 × 2')} = ${fx('[14/24]')}</div></div><p>${fx('[15/24]')} et ${fx('[14/24]')} ont maintenant le même dénominateur.</p><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[15/24]')} &gt; ${fx('[14/24]')}</p><p><b>Donc ${fx('[5/8]')} &gt; ${fx('[7/12]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 7/6 et 9/8.`,c:["7/6 > 9/8","7/6 < 9/8","7/6 = 9/8","On ne peut pas les comparer"],x:`PPCM (6 ; 8) = 24.
On réduit au dénominateur 24 : 7/6 = 28/24 et 9/8 = 27/24.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
28/24 > 27/24.
Donc 7/6 > 9/8.`}},
  {h:`Méthode pour comparer : 3 étapes`,b:`<p><b>Comparons les fractions ${fx('[3/5]')} et ${fx('[2/7]')}.</b></p><p><b>1. Réduction au même dénominateur.</b> 5 et 7 sont premiers entre eux : leur PPCM est 35.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[3/5]')} = ${y2n2_fr('3 × 7','5 × 7')} = ${fx('[21/35]')}</div><div style="width:100%;text-align:center">${fx('[2/7]')} = ${y2n2_fr('2 × 5','7 × 5')} = ${fx('[10/35]')}</div></div><p><b>2. Comparaison.</b> Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</p><p>${fx('[21/35]')} &gt; ${fx('[10/35]')}</p><p><b>3. Conclusion.</b> Donc ${fx('[3/5]')} &gt; ${fx('[2/7]')}.</p>`,
   k:{y:'mcq',q:`Compare les fractions 5/13 et 4/25.`,c:["5/13 > 4/25","5/13 < 4/25","5/13 = 4/25","On ne peut pas les comparer"],x:`13 et 25 sont premiers entre eux, donc leur PPCM est 325.
On réduit au dénominateur 325 : 5/13 = 125/325 et 4/25 = 52/325.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
125/325 > 52/325.
Donc 5/13 > 4/25.`}},
  {h:`Simplifier pour comparer`,b:`<p><b>Comparons les fractions ${fx('[63/84]')} et ${fx('[100/140]')}.</b></p><p>Les nombres sont grands : on simplifie d'abord les deux fractions.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[63/84]')} = ${y2n2_fr('63 : 21','84 : 21')} = ${fx('[3/4]')}</div><div style="width:100%;text-align:center">${fx('[100/140]')} = ${y2n2_fr('100 : 20','140 : 20')} = ${fx('[5/7]')}</div></div><p>4 et 7 sont premiers entre eux. Le dénominateur commun est 28.</p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[3/4]')} = ${y2n2_fr('3 × 7','4 × 7')} = ${fx('[21/28]')}</div><div style="width:100%;text-align:center">${fx('[5/7]')} = ${y2n2_fr('5 × 4','7 × 4')} = ${fx('[20/28]')}</div></div><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[21/28]')} &gt; ${fx('[20/28]')}</p><p><b>Donc ${fx('[63/84]')} &gt; ${fx('[100/140]')}.</b></p>`,
   k:{y:'mcq',q:`Compare les fractions 36/60 et 42/70.`,c:["36/60 = 42/70","36/60 > 42/70","36/60 < 42/70","On ne peut pas les comparer"],x:`On simplifie : 36/60 = 3/5 (division par 12) et 42/70 = 3/5 (division par 14).
Les deux fractions ont la même valeur.
Donc 36/60 = 42/70.`}},
  {h:`Ranger une liste de fractions`,b:`<p><b>Rangeons les fractions ${fx('[4/6]')} ; ${fx('[1/3]')} ; ${fx('[25/15]')} ; ${fx('[28/21]')} ; ${fx('[11/9]')} dans l'ordre croissant.</b></p><p><b>1. On simplifie les fractions quand c'est possible.</b></p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[4/6]')} = ${fx('[2/3]')}</div><div style="width:100%;text-align:center">${fx('[25/15]')} = ${fx('[5/3]')}</div><div style="width:100%;text-align:center">${fx('[28/21]')} = ${fx('[4/3]')}</div></div><p><b>2. On réduit au dénominateur commun 9.</b></p><div class="vis" style="font-size:22px;font-weight:800"><div style="width:100%;text-align:center">${fx('[2/3]')} = ${fx('[6/9]')}</div><div style="width:100%;text-align:center">${fx('[1/3]')} = ${fx('[3/9]')}</div><div style="width:100%;text-align:center">${fx('[5/3]')} = ${fx('[15/9]')}</div><div style="width:100%;text-align:center">${fx('[4/3]')} = ${fx('[12/9]')}</div><div style="width:100%;text-align:center">${fx('[11/9]')} (inchangée)</div></div><p><b>3. On compare les numérateurs.</b></p><div class="key">Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.</div><p>${fx('[3/9]')} &lt; ${fx('[6/9]')} &lt; ${fx('[11/9]')} &lt; ${fx('[12/9]')} &lt; ${fx('[15/9]')}</p><p><b>4. On conclut avec les fractions de départ.</b></p><div class="key">${fx('[1/3]')} &lt; ${fx('[4/6]')} &lt; ${fx('[11/9]')} &lt; ${fx('[28/21]')} &lt; ${fx('[25/15]')}</div>`,
   k:{y:'order',q:`Range ces fractions du plus petit au plus grand.`,items:['1/4','1/3','5/12','1/2'],sep:'<',x:`On réduit au dénominateur commun 12 : 1/4 = 3/12 ; 1/3 = 4/12 ; 5/12 reste inchangée ; 1/2 = 6/12.
On compare les numérateurs : 3/12 < 4/12 < 5/12 < 6/12.
Donc 1/4 < 1/3 < 5/12 < 1/2.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Coupez deux bandes de papier identiques, l'une en 4, l'autre en 8 : comparez 3/4 et 3/8 en les superposant.</li><li>Récitez ensemble les multiples de deux nombres pour trouver le premier commun (6 et 8 : 24).</li><li>Avant tout calcul, posez la question : « Est-ce que l'une est plus grande que 1 ? »</li><li>Faites écrire les trois étapes : analyse, comparaison, conclusion.</li></ul>`}
  ],
  quiz:[
  {y:'mcq',q:`Compare les fractions 4/3 et 23/18.`,c:["4/3 > 23/18","4/3 < 23/18","4/3 = 23/18","On ne peut pas les comparer"],x:`18 = 3 × 6.
On réduit au dénominateur 18 : 4/3 = 24/18 ; 23/18 reste inchangée.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
24/18 > 23/18.
Donc 4/3 > 23/18.`},
  {y:'mcq',q:`Compare les fractions 5/63 et 1/9.`,c:["5/63 < 1/9","5/63 > 1/9","5/63 = 1/9","On ne peut pas les comparer"],x:`63 = 9 × 7.
On réduit au dénominateur 63 : 5/63 reste inchangée ; 1/9 = 7/63.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
5/63 < 7/63.
Donc 5/63 < 1/9.`},
  {y:'mcq',q:`Compare la fraction 21/4 et le nombre 5.`,c:["21/4 > 5","21/4 < 5","21/4 = 5","On ne peut pas les comparer"],x:`On écrit l'entier 5 sous forme de fraction : 5 = 20/4.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
21/4 > 20/4.
Donc 21/4 > 5.`},
  {y:'mcq',q:`Compare la fraction 39/20 et le nombre 2.`,c:["39/20 < 2","39/20 > 2","39/20 = 2","On ne peut pas les comparer"],x:`2 = 40/20.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
39/20 < 40/20.
Donc 39/20 < 2.`},
  {y:'mcq',q:`Compare les fractions 7/8 et 11/12.`,c:["7/8 < 11/12","7/8 > 11/12","7/8 = 11/12","On ne peut pas les comparer"],x:`8 = 2³ et 12 = 2² × 3, donc PPCM (8 ; 12) = 24.
On réduit au dénominateur 24 : 7/8 = 21/24 et 11/12 = 22/24.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
21/24 < 22/24.
Donc 7/8 < 11/12.`},
  {y:'mcq',q:`Compare les fractions 6/13 et 12/25.`,c:["6/13 < 12/25","6/13 > 12/25","6/13 = 12/25","On ne peut pas les comparer"],x:`13 et 25 sont premiers entre eux, donc PPCM (13 ; 25) = 325.
On réduit au dénominateur 325 : 6/13 = 150/325 et 12/25 = 156/325.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
150/325 < 156/325.
Donc 6/13 < 12/25.`},
  {y:'mcq',q:`Compare les fractions 5/8 et 11/6.`,c:["5/8 < 11/6","5/8 > 11/6","5/8 = 11/6","On ne peut pas les comparer"],x:`5 < 8, donc 5/8 < 1.
11 > 6, donc 11/6 > 1.
Donc 5/8 < 11/6.`},
  {y:'mcq',q:`Compare les fractions 5/6 et 4/9.`,c:["5/6 > 4/9","5/6 < 4/9","5/6 = 4/9","On ne peut pas les comparer"],x:`6 = 2 × 3 et 9 = 3², donc PPCM (6 ; 9) = 18.
On réduit au dénominateur 18 : 5/6 = 15/18 et 4/9 = 8/18.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
15/18 > 8/18.
Donc 5/6 > 4/9.`},
  {y:'sort',q:`Classe chaque comparaison : est-elle vraie ou fausse ?`,cats:['Vraie','Fausse'],items:[["8/13 > 15/26",0],["2/7 > 4/5",1],["9/10 > 9/11",0],["7/12 > 11/12",1],["13/12 < 12/13",1]],why:["8/13 = 16/26 et 16/26 > 15/26.","2/7 = 10/35 et 4/5 = 28/35, donc 2/7 < 4/5.","Même numérateur : les dixièmes sont plus grands que les onzièmes, donc 9/10 > 9/11.","Même dénominateur : 7 < 11, donc 7/12 < 11/12.","13/12 > 1 et 12/13 < 1, donc 13/12 > 12/13."],x:`8/13 = 16/26 et 16/26 > 15/26 : vrai.
2/7 = 10/35 et 4/5 = 28/35, donc 2/7 < 4/5 : faux.
Même numérateur : 9/10 > 9/11, car les dixièmes sont plus grands que les onzièmes : vrai.
Même dénominateur : 7/12 < 11/12 : faux.
13/12 > 1 et 12/13 < 1, donc 13/12 > 12/13 : faux.`},
  {y:'tf',q:`Si deux fractions positives ont le même numérateur, la plus grande est celle qui a le plus grand dénominateur.`,a:false,x:`C'est l'inverse : plus le dénominateur est grand, plus les parts sont petites.`},
  {y:'tf',q:`Les fractions 8/12 et 10/15 sont égales.`,a:true,x:`On simplifie 8/12 par 4 et 10/15 par 5 : les deux se simplifient en 2/3. Donc 8/12 = 10/15.`},
  {y:'order',q:`Range ces fractions du plus petit au plus grand.`,items:['5/12','1/2','7/12','2/3','3/4'],sep:'<',x:`Au dénominateur 12 : 5/12 < 6/12 < 7/12 < 8/12 < 9/12.
Donc 5/12 < 1/2 < 7/12 < 2/3 < 3/4.`},
  {y:'order',q:`Range ces fractions du plus petit au plus grand.`,items:['2/9','1/3','5/12','4/9'],sep:'<',x:`Au dénominateur 36 : 8/36 < 12/36 < 15/36 < 16/36.
Donc 2/9 < 1/3 < 5/12 < 4/9.`},
  {y:'mcq',q:`Quelle est la plus grande de ces fractions ?`,c:['3/4','7/10','2/3','5/8'],x:`Au dénominateur 120 : 3/4 = 90/120 ; 7/10 = 84/120 ; 2/3 = 80/120 ; 5/8 = 75/120.
Le numérateur le plus grand est 90. Donc 3/4 est la plus grande fraction.`}
  ],
  pp:{d:['« Cherche le plus petit nombre qui est à la fois dans les deux tables. »','« Compare d\'abord à 1 : souvent, c\'est déjà gagné. »'],p:['Croire que 3/8 > 3/4 parce que 8 > 4.','Multiplier seulement le dénominateur sans multiplier aussi le numérateur.']}},

 /* ---------------- 4 ---------------- */
 {id:'y2n2-4',t:'Additionner et soustraire',s:'Même dénominateur, puis dénominateurs différents',c:'#ff5fa2',d:'#d9407f',
  lesson:[
  {h:`Additionner avec le même dénominateur`,b:`<p>Trois septièmes plus deux septièmes, cela fait cinq septièmes : on compte des parts de même taille.</p><div class="vis"><div class="cap">${y2n2_grid(7,1,c=>c<3?1:c<5?2:0,{cw:36,ch:50,al:'Bande en 7 parts : 3 jaunes et 2 bleues'})}<b>3/7 + 2/7 = 5/7</b></div></div><div class="key">On <b>garde</b> le dénominateur commun et on <b>additionne</b> les numérateurs.</div><div class="warn">On n'additionne pas les dénominateurs : 3/7 + 2/7 ne fait pas 5/14.</div>`,
   k:{y:'in',q:`Calcule 4/9 + 3/9.`,a:['7/9'],h:`Écris par exemple 2/7`,x:`On garde 9 et on additionne : 4 + 3 = 7.`}},
  {h:`Soustraire avec le même dénominateur`,b:`<p>Même règle pour la soustraction : on garde le dénominateur et on <b>soustrait</b> les numérateurs.</p><div class="vis" style="font-size:24px;font-weight:800">${fx('[7/8]')} − ${fx('[3/8]')} = ${y2n2_fr('7 − 3','8')} = ${fx('[4/8]')} = ${fx('[1/2]')}</div><p>Dernière étape : on <b>simplifie</b> si c'est possible. Ici 4/8 = 1/2.</p>`,
   k:{y:'in',q:`Calcule 11/12 − 5/12 et simplifie le résultat.`,a:['1/2'],h:`Écris par exemple 2/7`,x:`(11 − 5)/12 = 6/12 = 1/2.`}},
  {h:`Bien présenter le calcul`,b:`<p>On écrit d'abord l'opération des numérateurs <b>sur un seul trait de fraction</b>, puis on calcule :</p><div class="vis" style="font-size:24px;font-weight:800">${fx('[5/6]')} + ${fx('[4/6]')} = ${y2n2_fr('5 + 4','6')} = ${fx('[9/6]')} = ${fx('[3/2]')}</div><div class="key">Cette étape est obligatoire : elle montre qu'on a gardé le dénominateur et elle évite les erreurs.</div><p>Une présentation propre, ligne par ligne, aide l'enfant à se relire.</p>`,
   k:{y:'tf',q:`Pour calculer 5/6 + 4/6, on écrit d'abord 5 + 4 au-dessus d'un seul trait de fraction, avec 6 en dessous.`,a:true,x:`On met tout sur le même trait de fraction avant de calculer : 9/6 = 3/2.`}},
  {h:`Avec un nombre entier`,b:`<p>Un nombre entier s'écrit comme une fraction avec le dénominateur voulu :</p><div class="key">2 + 3/5 = 10/5 + 3/5 = 13/5&nbsp;;<br>1 − 3/8 = 8/8 − 3/8 = 5/8</div><p>On transforme d'abord l'entier : 2 = 10/5 car 2 × 5 = 10, et 1 = 8/8. « Le tout », c'est toujours 1.</p>`,
   k:{y:'in',q:`Calcule 1 − 2/7.`,a:['5/7'],h:`Écris par exemple 2/7`,x:`1 = 7/7, donc 7/7 − 2/7 = 5/7.`}},
  {h:`Dénominateurs différents : on redécoupe`,b:`<p>Comment ajouter un tiers et un quart ? Les parts n'ont pas la même taille. On redécoupe l'unité en <b>douzièmes</b> (PPCM de 3 et 4) :</p><div class="vis"><div class="cap">${y2n2_grid(3,1,c=>c<1?1:0,{cw:88,ch:36,al:'Un tiers'})}<b>1/3 = 4/12</b></div><div class="cap">${y2n2_grid(4,1,c=>c<1?2:0,{cw:66,ch:36,al:'Un quart'})}<b>1/4 = 3/12</b></div><div class="cap">${y2n2_grid(12,1,c=>c<4?1:c<7?2:0,{cw:22,ch:36,al:'7 douzièmes'})}<b>1/3 + 1/4 = 7/12</b></div></div>`,
   k:{y:'mcq',q:`Combien vaut 1/2 + 1/3 ?`,c:['5/6','2/5','2/6','1/5'],x:`1/2 = 3/6 et 1/3 = 2/6 : 3/6 + 2/6 = 5/6.`}},
  {h:`La règle complète`,b:`<ol><li>On <b>réduit</b> au même dénominateur (le PPCM).</li><li>On additionne ou on soustrait les <b>numérateurs</b>.</li><li>On <b>simplifie</b> le résultat si possible.</li></ol><div class="vis" style="font-size:22px;font-weight:800">${fx('[5/6]')} − ${fx('[1/4]')} = ${fx('[10/12]')} − ${fx('[3/12]')} = ${y2n2_fr('10 − 3','12')} = ${fx('[7/12]')}</div><p>Ici, 7/12 est déjà irréductible.</p>`,
   k:{y:'in',q:`Calcule 3/4 − 1/6.`,a:['7/12'],h:`Écris par exemple 2/7`,x:`PPCM (4 ; 6) = 12 : 9/12 − 2/12 = 7/12.`}},
  {h:`Penser à simplifier`,b:`<p>Le résultat n'est pas toujours irréductible :</p><div class="key">1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2</div><p>Un bon réflexe : simplifier aussi les fractions <b>avant</b> de réduire au même dénominateur, quand c'est possible. Par exemple, dans 4/6 + 1/9, on remplace d'abord 4/6 par 2/3 : 6/9 + 1/9 = 7/9.</p>`,
   k:{y:'in',q:`Calcule 3/10 + 1/5 et donne le résultat simplifié.`,a:['1/2'],h:`Écris par exemple 2/7`,x:`1/5 = 2/10 : 3/10 + 2/10 = 5/10 = 1/2.`}},
  {h:`Problème : le temps de Pierre`,b:`<p>Pierre passe un tiers de son temps à travailler, un quart à dormir et un sixième à manger. Combien de temps lui reste-t-il pour ses loisirs ?</p><ol><li>Part occupée : 1/3 + 1/4 + 1/6 = 4/12 + 3/12 + 2/12 = 9/12. (12 est le PPCM de 3, 4 et 6.)</li><li>Part restante : le tout vaut 1 = 12/12, donc 12/12 − 9/12 = 3/12 = 1/4.</li></ol><p>Il lui reste 1/4 de son temps, soit 6 h par jour (24 : 4 = 6).</p>`,
   k:{y:'mcq',q:`Combien d'heures représente le quart d'une journée de 24 h ?`,c:['6 h','8 h','4 h','12 h'],x:`24 : 4 = 6.`}},
  {h:`Le tout vaut 1`,b:`<p>Dans un problème de partage, « le reste » se calcule toujours en <b>retirant de 1</b> la somme des parts.</p><p>Un jardin est occupé pour 1/4 par des légumes et pour 2/5 par des fleurs. Le reste est en pelouse.</p><ol><li>Parts occupées : 1/4 + 2/5 = 5/20 + 8/20 = 13/20.</li><li>Pelouse : 20/20 − 13/20 = 7/20.</li></ol><div class="tip">${mascot()}<div>Faites séparer la réponse en deux étapes et deux phrases : on voit tout de suite où est l'erreur.</div></div>`,
   k:{y:'in',q:`Dans une classe, la moitié des élèves vient à pied et le tiers en bus. Les autres viennent à vélo. Quelle fraction des élèves vient à vélo ?`,a:['1/6'],h:`Écris par exemple 2/7`,x:`1/2 + 1/3 = 3/6 + 2/6 = 5/6, puis 6/6 − 5/6 = 1/6.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Avec une pizza ou une tablette, ajoutez un tiers et un quart : l'enfant comprend qu'il faut des parts de même taille.</li><li>Faites dire à voix haute : « je garde le dénominateur, j'additionne les numérateurs ».</li><li>Inventez des problèmes de budget ou d'emploi du temps où « le tout vaut 1 ».</li><li>Exigez la ligne « même trait de fraction » : elle prend dix secondes et évite bien des erreurs.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Calcule 2/11 + 7/11.`,a:['9/11'],h:`Écris par exemple 2/7`,x:`On garde 11 : 2 + 7 = 9.`},
  {y:'in',q:`Calcule 13/15 − 4/15 et simplifie le résultat.`,a:['3/5'],h:`Écris par exemple 2/7`,x:`9/15 = 3/5 (÷ 3).`},
  {y:'in',q:`Calcule 3 + 1/4.`,a:['13/4'],h:`Écris par exemple 2/7`,x:`3 = 12/4, donc 12/4 + 1/4 = 13/4.`},
  {y:'in',q:`Calcule 2 − 5/6.`,a:['7/6'],h:`Écris par exemple 2/7`,x:`2 = 12/6, donc 12/6 − 5/6 = 7/6.`},
  {y:'in',q:`Calcule 1/5 + 3/10.`,a:['5/10','1/2'],h:`Écris par exemple 2/7`,x:`1/5 = 2/10 : 2/10 + 3/10 = 5/10 = 1/2.`},
  {y:'in',q:`Calcule 5/6 − 2/9.`,a:['11/18'],h:`Écris par exemple 2/7`,x:`PPCM (6 ; 9) = 18 : 15/18 − 4/18 = 11/18.`},
  {y:'in',q:`Calcule 2/3 + 3/5.`,a:['19/15'],h:`Écris par exemple 2/7`,x:`PPCM = 15 : 10/15 + 9/15 = 19/15.`},
  {y:'in',q:`Calcule 1/2 + 1/4 + 1/8.`,a:['7/8'],h:`Écris par exemple 2/7`,x:`Au dénominateur 8 : 4/8 + 2/8 + 1/8 = 7/8.`},
  {y:'mcq',q:`Léa écrit 2/5 + 1/3 = 3/8. Quelle est son erreur ?`,c:['Elle a additionné les dénominateurs','Elle a oublié de simplifier','Elle a multiplié les numérateurs','Elle n\'a fait aucune erreur'],x:`Il faut réduire au dénominateur 15 : 6/15 + 5/15 = 11/15.`},
  {y:'tf',q:`3/4 − 1/4 = 2/4 = 1/2.`,a:true,x:`On garde 4 et on soustrait : 2/4, que l'on simplifie en 1/2.`},
  {y:'tf',q:`1/3 + 1/3 = 2/6.`,a:false,x:`On garde le dénominateur : 1/3 + 1/3 = 2/3.`},
  {y:'mcq',q:`On remplit un réservoir au tiers le matin, puis on ajoute 2/5 du réservoir l'après-midi. Quelle fraction du réservoir est remplie ?`,c:['11/15','3/8','2/15','3/15'],x:`1/3 + 2/5 = 5/15 + 6/15 = 11/15.`},
  {y:'in',q:`Une famille consacre 1/4 de son budget au logement, 1/6 à la nourriture et 1/12 aux transports. Quelle fraction du budget reste-t-il ?`,a:['1/2','6/12'],h:`Écris par exemple 2/7`,x:`3/12 + 2/12 + 1/12 = 6/12, puis 12/12 − 6/12 = 6/12 = 1/2.`},
  {y:'pairs',q:`Associe chaque calcul à son résultat.`,p:[['1/2 + 1/6','2/3'],['3/4 − 1/2','1/4'],['1/3 + 1/4','7/12'],['5/6 − 1/3','1/2']],x:`3/6 + 1/6 = 4/6 = 2/3 ; 3/4 − 2/4 = 1/4 ; 4/12 + 3/12 = 7/12 ; 5/6 − 2/6 = 3/6 = 1/2.`}
  ],
  pp:{d:['« Les parts ont-elles la même taille ? Sinon, on redécoupe d\'abord. »','« Le dénominateur, c\'est le nom des parts : il ne s\'additionne pas. »'],p:['Additionner les dénominateurs : 1/3 + 1/3 écrit 2/6 au lieu de 2/3.','Oublier de transformer 1 en 8/8 avant de soustraire 3/8.']}},

 /* ---------------- 5 ---------------- */
 {id:'y2n2-5',t:'Multiplier des fractions',s:'Fraction d\'une fraction, fraction d\'un nombre',c:'#16b8c4',d:'#0f96a0',
  lesson:[
  {h:`Une fraction d'une fraction`,b:`<p>Que vaut <b>la moitié d'un quart</b> ? On colorie 1/4 du rectangle en jaune, puis on coupe ce quart en 2 et on en prend une part, en bleu.</p><div class="vis">${y2n2_grid(4,2,(c,r)=>c===0?(r===0?2:1):0,{cw:60,ch:50,al:'Un quart en jaune, sa moitié en bleu'})}</div><p>En découpant tout le rectangle de la même façon, on obtient 8 cases : la partie bleue vaut 1/8 de la figure.</p><div class="key">1/2 de 1/4 = 1/8</div>`,
   k:{y:'mcq',q:`Que vaut la moitié de 1/3 ?`,c:['1/6','1/2','2/3','1/5'],x:`On coupe chaque tiers en 2 : on obtient des sixièmes. La moitié d'un tiers vaut 1/6.`}},
  {h:`Voir 4/5 de 2/3`,b:`<p>On colorie 2/3 du rectangle (en jaune). On découpe cette partie en 5 et on en prend 4 (en bleu).</p><div class="vis">${y2n2_grid(3,5,(c,r)=>c<2?(r<4?2:1):0,{cw:80,ch:30,al:'Deux tiers en jaune, quatre cinquièmes de cette partie en bleu'})}</div><p>Le rectangle compte 15 petites cases égales, dont 8 bleues :</p><div class="key">4/5 de 2/3 = 8/15. Le mot « de » se traduit par une <b>multiplication</b> : 4/5 × 2/3 = 8/15.</div>`,
   k:{y:'mcq',q:`À quoi correspond la partie colorée en bleu ?`,v:()=>y2n2_grid(2,4,(c,r)=>c===0?(r<3?2:1):0,{cw:80,ch:36,al:'Rectangle partagé en huit cases égales : trois bleues et une jaune à gauche, quatre blanches à droite'}),c:['3/4 de 1/2','1/4 de 1/2','2/3 de 1/2','3/4 de 1/3'],x:`La partie jaune et bleue représente 1/2 du rectangle. Elle est divisée en quatre parts égales, dont trois sont bleues. La partie bleue correspond donc à 3/4 de 1/2, soit 3/8 du rectangle.`}},
  {h:`La règle`,b:`<div class="key">Pour multiplier deux fractions, on multiplie les <b>numérateurs entre eux</b> et les <b>dénominateurs entre eux</b>.</div><div class="vis" style="font-size:24px;font-weight:800">${fx('[4/5]')} × ${fx('[2/3]')} = ${y2n2_fr('4 × 2','5 × 3')} = ${fx('[8/15]')}</div><p>Contrairement à l'addition, il n'est <b>pas</b> nécessaire de réduire au même dénominateur.</p><p>De même, 1/2 × 1/4 = (1 × 1)/(2 × 4) = 1/8, comme sur le dessin précédent.</p>`,
   k:{y:'in',q:`Calcule 2/7 × 3/5.`,a:['6/35'],h:`Écris par exemple 2/7`,x:`2 × 3 = 6 et 7 × 5 = 35.`}},
  {h:`Bien présenter le calcul`,b:`<ol><li>On écrit tout <b>sous le même trait de fraction</b>, sans effectuer les produits.</li><li>Si possible, on <b>simplifie avant de calculer</b>, en décomposant.</li><li>On donne le résultat sous forme de fraction <b>irréductible</b>.</li></ol><div class="vis" style="font-size:22px;font-weight:800">${fx('[3/4]')} × ${fx('[2/9]')} = ${y2n2_fr('3 × 2','4 × 9')} = ${y2n2_fr('<s>3</s> × <s>2</s>','2 × <s>2</s> × 3 × <s>3</s>')} = ${fx('[1/6]')}</div>`,
   k:{y:'tf',q:`Le résultat d'un produit de fractions doit être donné sous forme irréductible.`,a:true,x:`C'est la règle de présentation : on simplifie au maximum.`}},
  {h:`Simplifier avant de calculer`,b:`<p>Avec de grands nombres, on décompose chaque facteur et on barre les facteurs communs avant de multiplier :</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[15/14]')} × ${fx('[21/10]')} = ${y2n2_fr('3 × <s>5</s> × 3 × <s>7</s>','2 × <s>7</s> × 2 × <s>5</s>')} = ${fx('[9/4]')}</div><p>Sans cette astuce, il faudrait calculer 315/140, puis chercher à simplifier par 35.</p>`,
   k:{y:'in',q:`Calcule 6/35 × 14/9 et donne le résultat simplifié.`,a:['4/15'],h:`Écris par exemple 2/7`,x:`(2 × 3 × 2 × 7)/(5 × 7 × 3 × 3) : on barre 3 et 7, il reste 4/15.`}},
  {h:`L'ordre ne compte pas`,b:`<p>La multiplication est <b>commutative</b> : 1/2 de 3/4 est égal à 3/4 de 1/2.</p><div class="vis"><div class="cap">${y2n2_grid(4,2,(c,r)=>c<3?(r===0?2:1):0,{cw:44,ch:40,al:'La moitié de trois quarts'})}<b>1/2 de 3/4</b></div><div class="cap">${y2n2_grid(4,2,(c,r)=>r===0?(c<3?2:1):0,{cw:44,ch:40,al:'Les trois quarts d\'une moitié'})}<b>3/4 de 1/2</b></div></div><p>Dans les deux cas, on obtient 3 cases bleues sur 8 : 3/8.</p>`,
   k:{y:'tf',q:`Les 2/3 de 3/5 sont égaux aux 3/5 de 2/3.`,a:true,x:`La multiplication est commutative : les deux valent 6/15 = 2/5.`}},
  {h:`Multiplier un nombre par une fraction`,b:`<p>On transforme le nombre en fraction de <b>dénominateur 1</b>, puis on applique la règle :</p><div class="vis" style="font-size:24px;font-weight:800">3 × ${fx('[2/7]')} = ${fx('[3/1]')} × ${fx('[2/7]')} = ${y2n2_fr('3 × 2','1 × 7')} = ${fx('[6/7]')}</div><p>Cela revient à multiplier seulement le numérateur. 3 fois 2/7, ce sont 6 septièmes. On simplifie si besoin : 4 × 3/8 = 12/8 = 3/2.</p>`,
   k:{y:'in',q:`Calcule 4 × 2/9.`,a:['8/9'],h:`Écris par exemple 2/7`,x:`4/1 × 2/9 = 8/9.`}},
  {h:`Prendre une fraction d'un nombre`,b:`<p>Calculer les 2/3 de 180, c'est prendre 2 fois le tiers de 180.</p><div class="key">180 : 3 = 60&nbsp;;<br>60 × 2 = 120. Ici, on <b>divise avant de multiplier</b> : les nombres restent petits.</div><p>Un avion de 625 places est occupé aux 4/5. Nombre de passagers : 625 : 5 = 125, puis 125 × 4 = 500. Il y a 500 passagers.</p>`,
   k:{y:'in',q:`Combien valent les 2/5 de 45 ?`,a:['18'],n:18,x:`45 : 5 = 9, puis 9 × 2 = 18.`}},
  {h:`Un résultat décimal`,b:`<p>Si le résultat est un nombre décimal, on peut aussi l'écrire sous forme décimale. Calculons les 3/5 de 27/2 :</p><div class="vis" style="font-size:22px;font-weight:800">${fx('[3/5]')} × ${fx('[27/2]')} = ${y2n2_fr('3 × 27','5 × 2')} = ${fx('[81/10]')} = 8,1</div><p>Ici, le dénominateur 10 donne directement l'écriture décimale. On garde la fraction irréductible quand la division ne tombe pas juste (1/3 par exemple).</p>`,
   k:{y:'in',q:`Calcule 1/4 × 18/5 et donne le résultat sous forme décimale.`,a:['0,9'],n:0.9,x:`18/20 = 9/10 = 0,9.`}},
  {h:`Calculer astucieusement`,b:`<p>Avant de calculer, on <b>observe</b> l'expression.</p><ul><li>S'il y a un facteur <b>0</b>, tout le produit vaut 0 : (3/4) × (5/7) × 0 × (8/9) = 0.</li><li>Si des facteurs valent <b>1</b>, ils ne changent rien : (2 − 1) × (2 − 1) × (2 − 1) = 1 × 1 × 1 = 1.</li></ul><div class="tip">${mascot()}<div>Apprenez à l'enfant à regarder une expression entière avant de se lancer : c'est un gain de temps et de calme.</div></div>`,
   k:{y:'mcq',q:`Que vaut 3/4 × 7/9 × 0 × 11/13 ?`,c:['0','1','231/468','21/36'],x:`Un des facteurs est 0, donc le produit vaut 0.`}},
  {h:`Des fractions en cascade`,b:`<p>Marcelle se coupe un tiers de tarte, change d'avis et n'en garde que la moitié, puis seulement les trois cinquièmes de ce morceau. Quelle fraction de la tarte mange-t-elle ?</p><div class="vis" style="font-size:22px;font-weight:800">${fx('[3/5]')} × ${fx('[1/2]')} × ${fx('[1/3]')} = ${fx('[3/30]')} = ${fx('[1/10]')}</div><p>Elle mange 1/10 de la tarte. Chaque « de » devient un « × ».</p>`,
   k:{y:'in',q:`Un jardinier cueille les 3/5 de ses salades, puis la moitié de ce qui reste. Quelle fraction de toute sa récolte cueille-t-il la seconde fois ?`,a:['1/5','2/10'],h:`Écris par exemple 2/7`,x:`Il reste 1 − 3/5 = 2/5. La moitié de 2/5 : 1/2 × 2/5 = 2/10 = 1/5.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Pliez une feuille en 3 dans un sens, puis en 5 dans l'autre : l'enfant voit apparaître les quinzièmes.</li><li>En cuisine : « la moitié des 3/4 de la plaquette de beurre », combien cela fait-il ?</li><li>Faites traduire « de » par « × » dans chaque problème.</li><li>Calculez des fractions de nombres en courses : les 3/4 de 20 €, le tiers de 48 minutes…</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Calcule 3/4 × 5/7.`,a:['15/28'],h:`Écris par exemple 2/7`,x:`3 × 5 = 15 et 4 × 7 = 28.`},
  {y:'in',q:`Calcule 2/9 × 3/4 et donne le résultat simplifié.`,a:['1/6'],h:`Écris par exemple 2/7`,x:`(2 × 3)/(3 × 3 × 2 × 2) : on barre 2 et 3, il reste 1/6.`},
  {y:'in',q:`Calcule 10/21 × 14/15 et donne le résultat simplifié.`,a:['4/9'],h:`Écris par exemple 2/7`,x:`(2 × 5 × 2 × 7)/(3 × 7 × 3 × 5) : on barre 5 et 7, il reste 4/9.`},
  {y:'in',q:`Combien vaut le quart de 28 ?`,a:['7'],n:7,x:`1/4 × 28 = 28 : 4 = 7.`},
  {y:'in',q:`Combien valent les trois quarts de 36 ?`,a:['27'],n:27,x:`36 : 4 = 9, puis 9 × 3 = 27.`},
  {y:'in',q:`Combien valent les cinq quarts de 24 ?`,a:['30'],n:30,x:`24 : 4 = 6, puis 6 × 5 = 30.`},
  {y:'in',q:`Combien vaut le tiers de 48 ?`,a:['16'],n:16,x:`48 : 3 = 16.`},
  {y:'in',q:`Calcule 5 × 3/8.`,a:['15/8'],h:`Écris par exemple 2/7`,x:`5/1 × 3/8 = 15/8.`},
  {y:'mcq',q:`Un avion a 360 places et les 5/6 des sièges sont occupés. Combien y a-t-il de passagers ?`,c:['300','60','432','306'],x:`360 : 6 = 60, puis 60 × 5 = 300.`},
  {y:'in',q:`La partie jaune et bleue représente 3/4 du rectangle. Quelle fraction du rectangle représente la partie bleue ?`,v:()=>y2n2_grid(4,3,(c,r)=>c<3?(r<2?2:1):0,{cw:60,ch:40,al:'Trois quarts en couleur, deux tiers de cette partie en bleu'}),a:['6/12','1/2'],h:`Écris par exemple 2/7`,x:`On prend 2/3 de 3/4 : 6 cases sur 12, soit 6/12 = 1/2.`},
  {y:'tf',q:`2/3 × 4/5 = 6/8.`,a:false,x:`On multiplie : 2 × 4 = 8 et 3 × 5 = 15, donc 8/15.`},
  {y:'mcq',q:`Que vaut (3 − 2) × (3 − 2) × (3 − 2) × 5/8 ?`,c:['5/8','0','15/8','1'],x:`Chaque parenthèse vaut 1 : 1 × 1 × 1 × 5/8 = 5/8.`},
  {y:'mcq',q:`Un papa prend le quart d'un gâteau. Le grand frère prend le tiers de ce qui reste, la maman la moitié de ce qui reste ensuite, et le petit frère autant que le papa. Que reste-t-il pour Charlotte ?`,c:['Rien','1/4 du gâteau','1/8 du gâteau','1/12 du gâteau'],x:`Le grand frère prend 1/3 × 3/4 = 1/4, il reste 1/2. La maman prend 1/2 × 1/2 = 1/4, il reste 1/4. Le petit frère prend 1/4 : il ne reste rien.`},
  {y:'pairs',q:`Associe chaque produit à son résultat irréductible.`,p:[['1/2 × 2/3','1/3'],['3/4 × 2/9','1/6'],['5/6 × 3/10','1/4'],['4/7 × 7/8','1/2']],x:`2/6 = 1/3 ; 6/36 = 1/6 ; 15/60 = 1/4 ; 28/56 = 1/2.`}
  ],
  pp:{d:['« Pour prendre les 2/3 d\'un nombre, divise d\'abord par 3, puis multiplie par 2. »','« Avant de multiplier, cherche ce que tu peux barrer en haut et en bas. »'],p:['Réduire au même dénominateur avant de multiplier : c\'est inutile.','Multiplier de grands nombres, puis peiner à simplifier, au lieu de décomposer d\'abord.']}},

 /* ---------------- 6 ---------------- */
 {id:'y2n2-6',t:'Diviser des fractions',s:'Inverse, division, priorités',c:'#8b5cf6',d:'#6d3fd6',
  lesson:[
  {h:`Diviser une fraction par un entier`,b:`<p>Commençons par le cas le plus simple : partager 1/4 en 3. On colorie 1/4 du rectangle (en jaune), puis on le coupe en 3 : chaque morceau (en bleu) vaut 1/12 de la figure.</p><div class="vis">${y2n2_grid(4,3,(c,r)=>c===0?(r===0?2:1):0,{cw:60,ch:40,al:'Un quart en jaune, un tiers de ce quart en bleu'})}</div><div class="key">1/4 ÷ 3 = 1/12 : diviser par 3, c'est prendre le tiers, donc multiplier par 1/3.</div><p>De même : 3/4 ÷ 5 = 3/4 × 1/5 = 3/20.</p>`,
   k:{y:'mcq',q:`Combien vaut 1/5 ÷ 2 ?`,c:['1/10','2/5','1/7','5/2'],x:`Prendre la moitié d'un cinquième : 1/5 × 1/2 = 1/10.`}},
  {h:`Rappel : le sens de la division`,b:`<p>On a un sac de 18 bonbons et on fait des paquets de 3. Combien de paquets ?</p><div class="key">18 ÷ 3 = 6, car 6 × 3 = 18. Le quotient dit <b>combien de fois</b> le diviseur est contenu dans le dividende.</div><p>Retenez cette phrase : la division est l'opération inverse de la multiplication. Elle va nous servir à comprendre ce que veut dire « diviser par une fraction ».</p>`,
   k:{y:'mcq',q:`Combien de paquets de 4 bonbons peut-on faire avec 24 bonbons ?`,c:['6','20','28','96'],x:`24 ÷ 4 = 6, car 6 × 4 = 24.`}},
  {h:`L'inverse d'un nombre`,b:`<p>Deux nombres sont <b>inverses</b> lorsque leur produit est égal à 1.</p><div class="key">2/3 × 3/2 = 6/6 = 1&nbsp;;<br>7 × 1/7 = 7/7 = 1</div><p>Pour trouver l'inverse d'une fraction, on <b>échange</b> le numérateur et le dénominateur : l'inverse de 2/3 est 3/2, l'inverse de 7 (c'est-à-dire 7/1) est 1/7.</p><div class="warn">0 n'a pas d'inverse : aucun nombre multiplié par 0 ne donne 1.</div>`,
   k:{y:'in',q:`Quel est l'inverse de 5/8 ?`,a:['8/5'],h:`Écris par exemple 2/7`,x:`On échange numérateur et dénominateur : 5/8 × 8/5 = 1.`}},
  {h:`Diviser, c'est multiplier par l'inverse`,b:`<div class="key">Diviser un nombre par une fraction revient à le <b>multiplier par l'inverse</b> de cette fraction.</div><div class="vis" style="font-size:22px;font-weight:800">${fx('[7/5]')} ÷ ${fx('[4/3]')} = ${fx('[7/5]')} × ${fx('[3/4]')} = ${fx('[21/20]')}</div><div class="vis" style="font-size:22px;font-weight:800">5 ÷ ${fx('[4/3]')} = 5 × ${fx('[3/4]')} = ${fx('[15/4]')}</div><p>On ne retourne <b>que</b> la fraction par laquelle on divise, c'est-à-dire la seconde.</p>`,
   k:{y:'in',q:`Calcule 2/3 ÷ 5/7.`,a:['14/15'],h:`Écris par exemple 2/7`,x:`2/3 × 7/5 = 14/15.`}},
  {h:`Combien de fois 1/2 dans 6 ?`,b:`<p>Diviser 6 par 1/2, c'est chercher combien de demis il y a dans 6 unités. On partage chacune des 6 unités en 2 :</p><div class="vis">${y2n2_units(6,2,1)}</div><p>On compte 12 demis. Et avec la règle : 6 ÷ 1/2 = 6 × 2/1 = 12.</p><div class="warn">Diviser par 1/2 donne un résultat <b>plus grand</b> : c'est normal, une demi-part rentre deux fois dans chaque unité.</div>`,
   k:{y:'in',q:`Combien de fois 1/4 est-il contenu dans 3 ?`,a:['12'],n:12,x:`3 : 1/4 = 3 × 4/1 = 12 : il y a 12 quarts dans 3 unités.`}},
  {h:`4 divisé par 2/3`,b:`<p>Combien de fois peut-on mettre 2/3 dans 4 unités ? On partage chaque unité en 3, puis on regroupe les tiers <b>deux par deux</b> :</p><div class="vis">${y2n2_units(4,3,2)}</div><p>On obtient 6 paquets de 2/3. Avec la règle :</p><div class="vis" style="font-size:22px;font-weight:800">4 ÷ ${fx('[2/3]')} = 4 × ${fx('[3/2]')} = ${fx('[12/2]')} = 6</div>`,
   k:{y:'mcq',q:`Combien vaut 2 ÷ 2/5 ?`,c:['5','4/5','2/5','10'],x:`2 × 5/2 = 10/2 = 5 : il y a 5 fois 2/5 dans 2.`}},
  {h:`Diviser par 1/10, 1/100, 1/1 000`,b:`<p>L'inverse de 1/10 est 10. Donc :</p><div class="key">Diviser par 1/10, 1/100, ${fx('[1/1 000]')}… revient à <b>multiplier</b> par 10, 100, 1 000…</div><p>Exemples : 8 ÷ 1/10 = 80&nbsp;;<br>3,5 ÷ 1/100 = 350&nbsp;;<br>0,27 ÷ ${fx('[1/1 000]')} = 270.</p><p>C'est un bon exercice de calcul mental, à faire à l'oral.</p>`,
   k:{y:'in',q:`Calcule 4,7 ÷ 1/10.`,a:['47'],n:47,x:`Diviser par 1/10, c'est multiplier par 10 : 47.`}},
  {h:`Bien écrire : grand trait et petits traits`,b:`<p>Une division de deux fractions peut s'écrire avec un <b>grand trait</b> de fraction, plus long que les deux <b>petits traits</b> :</p><div class="vis" style="font-size:24px;font-weight:800"><span class="fr"><b style="padding:0 10px">${fx('[3/4]')}</b><b>${fx('[5/8]')}</b></span> = ${fx('[3/4]')} ÷ ${fx('[5/8]')}</div><div class="warn">Si tous les traits ont la même longueur, on ne sait plus quel est le numérateur et quel est le dénominateur.</div><p>Le trait de fraction se place à la hauteur du signe =.</p>`,
   k:{y:'tf',q:`Si tous les traits de fraction ont la même longueur, on ne peut plus reconnaître le numérateur et le dénominateur.`,a:true,x:`C'est pourquoi le trait principal doit être nettement plus long.`}},
  {h:`Écriture en ligne et parenthèses`,b:`<p>Un quotient s'écrit <b>en ligne</b> ou <b>en fraction</b>. Dans une fraction, on calcule le numérateur et le dénominateur séparément, sans parenthèses. En ligne, il faut des parenthèses :</p><div class="vis" style="font-size:22px;font-weight:800">${y2n2_fr('27 − 6','3 + 25')} = (27 − 6) ÷ (3 + 25) = ${fx('[21/28]')} = ${fx('[3/4]')}</div><div class="key">72 ÷ (18 ÷ 2) = 72 ÷ 9 = 8&nbsp;;<br>(72 ÷ 18) ÷ 2 = 4 ÷ 2 = 2</div><p>La place des parenthèses change complètement le résultat.</p>`,
   k:{y:'mcq',q:`Que vaut 60 ÷ (12 ÷ 2) ?`,c:['10','2,5','5','24'],x:`On calcule d'abord la parenthèse : 12 ÷ 2 = 6, puis 60 ÷ 6 = 10.`}},
  {h:`Les priorités opératoires`,b:`<p>Avec les fractions, les priorités restent les mêmes : d'abord les parenthèses, puis les multiplications et divisions, enfin les additions et soustractions.</p><div class="vis" style="font-size:20px;font-weight:800">${fx('[7/3]')} + ${fx('[3/2]')} × ${fx('[10/21]')} = ${fx('[7/3]')} + ${fx('[5/7]')} = ${fx('[49/21]')} + ${fx('[15/21]')} = ${fx('[64/21]')}</div><p>On a d'abord calculé 3/2 × 10/21 = 30/42 = 5/7, puis on a réduit au dénominateur 21 pour additionner.</p>`,
   k:{y:'in',q:`Calcule 1/2 + 1/2 × 1/3.`,a:['2/3','4/6'],h:`Écris par exemple 2/7`,x:`D'abord 1/2 × 1/3 = 1/6. Puis 1/2 + 1/6 = 3/6 + 1/6 = 4/6 = 2/3.`}},
  {h:`Problème : le champ partagé`,b:`<p>Les deux tiers d'un champ rectangulaire sont partagés en 6 lots de même aire. Quelle fraction du champ représente chaque lot ?</p><div class="vis">${y2n2_grid(3,3,(c,r)=>c<2?(c===0&&r===0?2:1):0,{cw:70,ch:50,al:'Deux tiers du champ en 6 lots, un lot en bleu'})}</div><div class="key">2/3 ÷ 6 = 2/3 × 1/6 = 2/18 = 1/9</div><p>Chaque lot représente un neuvième du champ.</p><p><b>Autre défi :</b> diviser le double de 3/4 par 2/3 donne 3/2 × 3/2 = 9/4.</p>`,
   k:{y:'in',q:`Les 3/4 d'un terrain sont partagés en 3 lots de même aire. Quelle fraction du terrain représente chaque lot ?`,a:['1/4','3/12'],h:`Écris par exemple 2/7`,x:`3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Avec des verres doseurs : combien de quarts de litre faut-il pour remplir 3 litres ? (12)</li><li>Faites dire : « diviser par une fraction, c'est multiplier par son inverse ; je retourne la seconde ».</li><li>Jouez à « trouve l'inverse » à l'oral : 3/5 ? 8 ? 1/9 ?</li><li>Vérifiez les priorités sur chaque calcul : entourez d'abord la multiplication ou la division.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Calcule 3/5 ÷ 2/7.`,a:['21/10'],h:`Écris par exemple 2/7`,x:`3/5 × 7/2 = 21/10.`},
  {y:'in',q:`Calcule 4/9 ÷ 2/3 et donne le résultat simplifié.`,a:['2/3'],h:`Écris par exemple 2/7`,x:`4/9 × 3/2 = 12/18 = 2/3.`},
  {y:'in',q:`Calcule 6 ÷ 3/4.`,a:['8','24/3'],n:8,x:`6 × 4/3 = 24/3 = 8.`},
  {y:'in',q:`Calcule 5/6 ÷ 5.`,a:['1/6','5/30'],h:`Écris par exemple 2/7`,x:`5/6 × 1/5 = 5/30 = 1/6.`},
  {y:'in',q:`Quel est l'inverse de 9 ?`,a:['1/9'],h:`Écris par exemple 2/7`,x:`9 × 1/9 = 1.`},
  {y:'pairs',q:`Associe chaque nombre à son inverse.`,p:[['3/7','7/3'],['5','1/5'],['1/8','8'],['2/9','9/2']],x:`On échange numérateur et dénominateur ; un entier n a pour inverse 1/n.`},
  {y:'in',q:`Calcule 2,5 ÷ 1/100.`,a:['250'],n:250,x:`Diviser par 1/100, c'est multiplier par 100 : 250.`},
  {y:'mcq',q:`La partie jaune et bleue représente 1/3 de la figure. On la partage en 2. Quelle fraction de la figure représente la partie bleue ?`,v:()=>y2n2_grid(3,2,(c,r)=>c===0?(r===0?2:1):0,{cw:70,ch:50,al:'Un tiers en couleur, sa moitié en bleu'}),c:['1/6','2/3','1/5','3/2'],x:`1/3 ÷ 2 = 1/3 × 1/2 = 1/6.`},
  {y:'tf',q:`Diviser par 1/10 revient à multiplier par 10.`,a:true,x:`L'inverse de 1/10 est 10.`},
  {y:'tf',q:`Diviser par 2/3, c'est multiplier par 2/3.`,a:false,x:`C'est multiplier par l'inverse, 3/2.`},
  {y:'mcq',q:`Que vaut (48 ÷ 8) ÷ 2 ?`,c:['3','12','4','24'],x:`48 ÷ 8 = 6, puis 6 ÷ 2 = 3. Attention : 48 ÷ (8 ÷ 2) vaudrait 12.`},
  {y:'in',q:`Calcule 2/3 × 3/4 − 1/4.`,a:['1/4','3/12'],h:`Écris par exemple 2/7`,x:`D'abord 2/3 × 3/4 = 6/12 = 1/2. Puis 1/2 − 1/4 = 2/4 − 1/4 = 1/4.`},
  {y:'in',q:`Calcule 5/4 ÷ 1/2 − 1.`,a:['3/2','6/4'],h:`Écris par exemple 2/7`,x:`D'abord 5/4 × 2 = 10/4 = 5/2. Puis 5/2 − 2/2 = 3/2.`},
  {y:'mcq',q:`Quel calcul ne donne pas le même résultat que les autres ?`,c:['4/3 × 2','2/3 × 1/4','1/4 × 2/3','2/3 ÷ 4'],x:`2/3 × 1/4, 1/4 × 2/3 et 2/3 ÷ 4 valent 2/12 = 1/6. Mais 4/3 × 2 = 8/3.`}
  ],
  pp:{d:['« Diviser par une fraction, c\'est multiplier par son inverse : on retourne la seconde. »','« Combien de fois cette fraction rentre-t-elle dans le nombre ? »'],p:['Retourner la première fraction au lieu de la seconde.','Oublier les priorités : faire l\'addition avant la multiplication ou la division.']}}
 ],
 skills:[
  ['Fractions égales et simplification',[['Trouver une fraction égale à une fraction donnée','y2n2-1'],['Écrire une fraction sous forme de fraction décimale','y2n2-1'],['Diviser par un nombre décimal','y2n2-1'],['Simplifier une fraction jusqu\'à la forme irréductible','y2n2-2'],['Décomposer en facteurs premiers et utiliser le PGCD','y2n2-2']]],
  ['Comparer des fractions',[['Trouver le PPCM et réduire au même dénominateur',['y2n2-3','y2n2-4']],['Comparer et ranger des fractions','y2n2-3']]],
  ['Calculer avec les fractions',[['Additionner et soustraire des fractions','y2n2-4'],['Multiplier des fractions et prendre une fraction d\'un nombre','y2n2-5'],['Diviser par une fraction grâce à l\'inverse','y2n2-6'],['Respecter les priorités opératoires','y2n2-6'],['Résoudre un problème avec des fractions',['y2n2-4','y2n2-5','y2n2-6']]]]
 ],
 bilan:[
  {l:'y2n2-1',y:'in',q:`Complète : 7/12 = ?/60.`,a:['35'],n:35,x:`60 = 12 × 5, donc 7 × 5 = 35.`},
  {l:'y2n2-1',y:'in',q:`Complète : 27/36 = 3/?.`,a:['4'],n:4,x:`27 : 9 = 3, donc 36 : 9 = 4.`},
  {l:'y2n2-1',y:'mcq',q:`Quelle fraction décimale est égale à 9/25 ?`,c:['36/100','9/100','90/25','25/9'],x:`25 × 4 = 100, donc 9 × 4 = 36.`},
  {l:'y2n2-1',y:'in',q:`Calcule 840 ÷ 2,4.`,a:['350'],n:350,x:`On multiplie par 10 : 8 400 ÷ 24 = 350.`},
  {l:'y2n2-1',y:'in',q:`Calcule 9,36 ÷ 0,3.`,a:['31,2'],n:31.2,x:`On multiplie par 10 : 93,6 ÷ 3 = 31,2.`},
  {l:'y2n2-2',y:'in',q:`Simplifie 180/252 au maximum.`,a:['5/7'],h:`Écris par exemple 2/7`,x:`180 = 2² × 3² × 5 et 252 = 2² × 3² × 7 : on divise par le PGCD 36, il reste 5/7.`},
  {l:'y2n2-2',y:'mcq',q:`Quel est le PGCD de 180 et 252 ?`,c:['36','1 260','72','5'],x:`Facteurs communs : 2² × 3² = 36.`},
  {l:'y2n2-3',y:'mcq',q:`Compare les fractions 11/180 et 15/252.`,c:["11/180 > 15/252","11/180 < 15/252","11/180 = 15/252","On ne peut pas les comparer"],x:`180 = 2² × 3² × 5 et 252 = 2² × 3² × 7, donc PPCM (180 ; 252) = 1 260.
On réduit au dénominateur 1260 : 11/180 = 77/1260 et 15/252 = 75/1260.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
77/1260 > 75/1260.
Donc 11/180 > 15/252.`},
  {l:'y2n2-2',y:'sort',q:`Trie ces fractions : lesquelles sont déjà irréductibles, lesquelles peut-on simplifier ?`,cats:['Irréductible','Simplifiable'],items:[['27/64',0],['39/52',1],['17/30',0],['35/49',1]],why:["27 et 64 n'ont aucun diviseur commun autre que 1.","39/52 = 3/4 en divisant par 13.","17 et 30 n'ont aucun diviseur commun autre que 1.","35/49 = 5/7 en divisant par 7."],x:`39/52 = 3/4 (÷ 13) et 35/49 = 5/7 (÷ 7). 27/64 et 17/30 n'ont aucun facteur commun.`},
  {l:'y2n2-3',y:'mcq',q:`Compare 7/8 et 5/6 : quelle affirmation est vraie ?`,c:['7/8 > 5/6','7/8 < 5/6','7/8 = 5/6','On ne peut pas comparer'],x:`PPCM (8 ; 6) = 24.
7/8 = 21/24 et 5/6 = 20/24.
21/24 > 20/24.
Donc 7/8 > 5/6.`},
  {l:'y2n2-3',y:'order',q:`Range ces quatre fractions dans l'ordre croissant.`,items:['3/10','2/5','9/20','1/2'],sep:'<',x:`Au dénominateur 20 : 3/10 = 6/20 ; 2/5 = 8/20 ; 9/20 reste inchangée ; 1/2 = 10/20.
6/20 < 8/20 < 9/20 < 10/20.
Donc 3/10 < 2/5 < 9/20 < 1/2.`},
  {l:'y2n2-3',y:'tf',q:`15/14 est plus petite que 14/15.`,a:false,x:`15/14 > 1 et 14/15 < 1, donc 15/14 > 14/15.`},
  {l:'y2n2-4',y:'in',q:`Calcule 5/12 + 1/8.`,a:['13/24'],h:`Écris par exemple 2/7`,x:`PPCM (12 ; 8) = 24 : 10/24 + 3/24 = 13/24.`},
  {l:'y2n2-4',y:'in',q:`Calcule 7/9 − 1/6.`,a:['11/18'],h:`Écris par exemple 2/7`,x:`PPCM (9 ; 6) = 18 : 14/18 − 3/18 = 11/18.`},
  {l:'y2n2-4',y:'in',q:`Calcule 4 − 7/3.`,a:['5/3'],h:`Écris par exemple 2/7`,x:`4 = 12/3, donc 12/3 − 7/3 = 5/3.`},
  {l:'y2n2-4',y:'in',q:`Une parcelle est occupée pour 1/2 par des champs, pour 1/8 par le potager et pour 1/4 par le verger. La maison occupe le reste. Quelle fraction de la parcelle occupe la maison ?`,a:['1/8'],h:`Écris par exemple 2/7`,x:`4/8 + 1/8 + 2/8 = 7/8, puis 8/8 − 7/8 = 1/8.`},
  {l:'y2n2-5',y:'in',q:`Luc gagne 2 400 € par mois. Il paie le tiers pour son loyer, un vingtième pour les transports et un douzième pour l'électricité. Combien d'euros lui reste-t-il ?`,a:['1 280'],n:1280,x:`800 + 120 + 200 = 1 120 €, puis 2 400 − 1 120 = 1 280 €.`},
  {l:'y2n2-5',y:'in',q:`Calcule 9/14 × 7/12 et donne le résultat simplifié.`,a:['3/8'],h:`Écris par exemple 2/7`,x:`(3 × 3 × 7)/(2 × 7 × 2 × 2 × 3) : on barre 3 et 7, il reste 3/8.`},
  {l:'y2n2-5',y:'in',q:`Combien valent les 3/8 de 64 ?`,a:['24'],n:24,x:`64 : 8 = 8, puis 8 × 3 = 24.`},
  {l:'y2n2-5',y:'mcq',q:`Une salle de 450 places est remplie aux 7/9. Combien y a-t-il de spectateurs ?`,c:['350','63','400','3 150'],x:`450 : 9 = 50, puis 50 × 7 = 350.`},
  {l:'y2n2-5',y:'mcq',q:`Tom mange le quart d'une pizza, puis la moitié de ce qui reste. Quelle fraction de la pizza a-t-il mangée en tout ?`,c:['5/8','3/4','3/8','1/8'],x:`Il reste 3/4 ; la moitié vaut 3/8. En tout : 2/8 + 3/8 = 5/8.`},
  {l:'y2n2-6',y:'in',q:`Calcule 3/8 ÷ 9/4 et donne le résultat simplifié.`,a:['1/6'],h:`Écris par exemple 2/7`,x:`3/8 × 4/9 = 12/72 = 1/6.`},
  {l:'y2n2-6',y:'in',q:`Calcule 3 ÷ 3/5.`,a:['5','15/3'],n:5,x:`3 × 5/3 = 15/3 = 5.`},
  {l:'y2n2-6',y:'in',q:`Calcule 0,8 ÷ 1/1 000.`,a:['800'],n:800,x:`Diviser par 1/1 000, c'est multiplier par 1 000.`},
  {l:'y2n2-6',y:'tf',q:`L'inverse de 4/11 est 11/4.`,a:true,x:`4/11 × 11/4 = 44/44 = 1.`},
  {l:'y2n2-6',y:'in',q:`Calcule 1/3 + 2/3 × 3/4 et donne le résultat simplifié.`,a:['5/6'],h:`Écris par exemple 2/7`,x:`D'abord 2/3 × 3/4 = 6/12 = 1/2. Puis 1/3 + 1/2 = 2/6 + 3/6 = 5/6.`},
  {l:'y2n2-1',y:'mcq',q:`Laquelle de ces écritures n'est pas une fraction ?`,c:['7,5/3','15/4','8/2','3/100'],x:`Dans 7,5/3, le numérateur 7,5 n'est pas entier. Les trois autres ont deux termes entiers.`},
  {l:'y2n2-2',y:'in',q:`Simplifie 48/72 au maximum.`,a:['2/3'],h:`Écris par exemple 2/7`,x:`Le PGCD de 48 et 72 est 24 : 48 : 24 = 2 et 72 : 24 = 3, donc 2/3.`},
  {l:'y2n2-2',y:'mcq',q:`Quelle est la décomposition de 84 en facteurs premiers ?`,c:['2 × 2 × 3 × 7','2 × 3 × 7','2 × 2 × 21','4 × 3 × 7'],x:`84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7. Dans 2 × 2 × 21 et 4 × 3 × 7, 21 et 4 ne sont pas premiers ; 2 × 3 × 7 vaut 42.`},
  {l:'y2n2-2',y:'in',q:`Calcule puis simplifie cette fraction : quelle est sa forme irréductible ?`,v:()=>y2n2_big('14 + 21','30 + 19'),a:['5/7'],h:`Écris par exemple 2/7`,x:`On calcule d'abord : 35/49, puis on simplifie par 7 : 5/7.`},
  {l:'y2n2-3',y:'mcq',q:`Compare les fractions 7/12 et 11/18.`,c:["7/12 < 11/18","7/12 > 11/18","7/12 = 11/18","On ne peut pas les comparer"],x:`12 = 2² × 3 et 18 = 2 × 3², donc PPCM (12 ; 18) = 36.
On réduit au dénominateur 36 : 7/12 = 21/36 et 11/18 = 22/36.
Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.
21/36 < 22/36.
Donc 7/12 < 11/18.`},
  {l:'y2n2-3',y:'mcq',q:`Compare 5/9 et 5/7 : quelle affirmation est vraie ?`,c:['5/9 < 5/7','5/9 > 5/7','5/9 = 5/7','On ne peut pas comparer'],x:`Même numérateur : des neuvièmes sont plus petits que des septièmes, donc 5/9 < 5/7.`},
  {l:'y2n2-4',y:'in',q:`Calcule 5/13 + 6/13.`,a:['11/13'],h:`Écris par exemple 2/7`,x:`On garde 13 et on additionne les numérateurs : 5 + 6 = 11.`},
  {l:'y2n2-4',y:'in',q:`Calcule 5/8 + 1/6.`,a:['19/24'],h:`Écris par exemple 2/7`,x:`PPCM (8 ; 6) = 24 : 15/24 + 4/24 = 19/24.`},
  {l:'y2n2-5',y:'in',q:`Calcule 6 × 5/9 et donne le résultat simplifié.`,a:['10/3'],h:`Écris par exemple 2/7`,x:`6 × 5/9 = 30/9 = 10/3 (÷ 3).`},
  {l:'y2n2-6',y:'tf',q:`Diviser un nombre par 1/2 revient à le diviser par 2.`,a:false,x:`Diviser par 1/2, c'est multiplier par 2 : 5 ÷ 1/2 = 10.`}
 ]
});
// mise en forme automatique des fractions simples dans les fiches
PERIODS.find(p=>p.key==='y2n2').levels.forEach(l=>l.lesson.forEach(c=>{c.b=y2n2_x(c.b)}));
