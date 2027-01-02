// y2n4 : Grandeurs, échelles et puissances
const y2n4_T=(x,y,t,o)=>'<text x="'+x+'" y="'+y+'" font-family="Lexend,sans-serif" font-size="'+((o&&o.s)||15)+'" font-weight="700" fill="'+((o&&o.c)||'#22284a')+'" text-anchor="'+((o&&o.a)||'middle')+'">'+t+'</text>';
// rectangle à l'échelle (a × b), cotes la et lb, texte au centre
const y2n4_rect=(a,b,la,lb,inside)=>{const k=Math.min(200/a,120/b),w=a*k,h=b*k;
 return '<svg viewBox="0 0 '+(w+110)+' '+(h+60)+'" width="100%" style="max-width:320px" role="img" aria-label="Rectangle de '+la+' sur '+lb+'">'+
 '<rect x="30" y="12" width="'+w+'" height="'+h+'" fill="#e6e9fb" stroke="#22284a" stroke-width="2.5"/>'+
 y2n4_T(30+w/2,h+38,la)+y2n4_T(w+38,17+h/2,lb,{a:'start'})+(inside?y2n4_T(30+w/2,18+h/2,inside,{c:'#3846b0',s:17}):'')+'</svg>'};
// pavé droit en perspective cavalière : w (longueur), h (hauteur), d (profondeur) en px ; f = part remplie d'eau (0 à 1)
const y2n4_pave=(w,h,d,la,lb,lc,f)=>{const ox=d*0.7,oy=d*0.5,x0=64,y0=16+oy;
 const A=[x0,y0+h],B=[x0+w,y0+h],C=[x0+w,y0],D=[x0,y0],Bp=[B[0]+ox,B[1]-oy],Cp=[C[0]+ox,C[1]-oy],Dp=[D[0]+ox,D[1]-oy],Ap=[A[0]+ox,A[1]-oy];
 const P=p=>p[0].toFixed(1)+','+p[1].toFixed(1),poly=(pts,fill)=>'<polygon points="'+pts.map(P).join(' ')+'" fill="'+fill+'" stroke="none"/>';
 let s='<svg viewBox="0 0 '+(x0+w+ox+80)+' '+(y0+h+40)+'" width="100%" style="max-width:320px" role="img" aria-label="Pavé droit">';
 s+=poly([D,C,Cp,Dp],'#eef0fb')+poly([C,B,Bp,Cp],'#dfe3f7')+poly([D,C,B,A],'#f6f7fd');
 if(f){const wy=y0+h-f*h,W=[x0,wy],X=[x0+w,wy],Wp=[W[0]+ox,wy-oy],Xp=[X[0]+ox,wy-oy];
  s+=poly([W,X,B,A],'#9fd3f5')+poly([X,Xp,Bp,B],'#7cc0ee')+poly([W,X,Xp,Wp],'#c6e6fb');
  s+='<path d="M'+P(W)+'L'+P(X)+'L'+P(Xp)+'" stroke="#4a5bd4" stroke-width="1.6" fill="none"/>'}
 s+='<path d="M'+P(A)+'L'+P(Ap)+'L'+P(Bp)+'M'+P(Ap)+'L'+P(Dp)+'" stroke="#22284a" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>';
 s+='<path d="M'+P(A)+'L'+P(B)+'L'+P(C)+'L'+P(D)+'Z M'+P(D)+'L'+P(Dp)+'L'+P(Cp)+'L'+P(C)+' M'+P(Cp)+'L'+P(Bp)+'L'+P(B)+'" stroke="#22284a" stroke-width="2.5" fill="none" stroke-linejoin="round"/>';
 s+=y2n4_T(x0+w/2,A[1]+24,la)+y2n4_T(B[0]+ox/2+8,B[1]-oy/2+16,lb,{a:'start'})+(f?y2n4_T(x0-8,y0+h-f*h/2+5,lc,{a:'end',c:'#3846b0'})+'<path d="M'+(x0-4)+' '+(y0+h-f*h)+'v'+(f*h)+'" stroke="#3846b0" stroke-width="2"/>':y2n4_T(x0-8,y0+h/2+5,lc,{a:'end'}));
 return s+'</svg>'};
// division cellulaire : 1, 2, 4, 8 cellules
const y2n4_cells=()=>{const H=200,top=10,xs=[30,115,200,285];let s='<svg viewBox="0 0 320 250" width="100%" style="max-width:320px" role="img" aria-label="Une cellule se divise en 2, puis 4, puis 8">',c='';
 const y=(i,j)=>top+(j+0.5)*H/Math.pow(2,i);
 for(let i=0;i<4;i++){const n=Math.pow(2,i);for(let j=0;j<n;j++){if(i)s+='<path d="M'+xs[i-1]+' '+y(i-1,j>>1).toFixed(1)+'L'+xs[i]+' '+y(i,j).toFixed(1)+'" stroke="#9aa1c0" stroke-width="2"/>';
  c+='<circle cx="'+xs[i]+'" cy="'+y(i,j).toFixed(1)+'" r="'+(i<3?11:9)+'" fill="#2bb673" stroke="#1f9a5e" stroke-width="2"/>'}
  }
 s+=c;['1','2','4','8'].forEach((t,i)=>{s+=y2n4_T(xs[i],232,t,{s:17})});
 return s+y2n4_T(160,248,'cellules',{s:13,c:'#667'})+'</svg>'};
// carré de côté a : aire a²
const y2n4_sq=(side,area)=>'<svg viewBox="0 0 200 170" width="100%" style="max-width:200px" role="img" aria-label="Carré de côté '+side+'"><rect x="40" y="10" width="120" height="120" fill="#ffe0ee" stroke="#22284a" stroke-width="2.5"/>'+y2n4_T(100,155,side)+y2n4_T(32,75,side,{a:'end'})+y2n4_T(100,77,area,{c:'#d9407f',s:18})+'</svg>';
// carte : deux villes à 5 cm, barre d'échelle 1 cm ↔ 2 km (1 cm = 40 px)
const y2n4_map=()=>'<svg viewBox="0 0 320 150" width="100%" style="max-width:320px" role="img" aria-label="Carte : 5 cm entre A et B, 1 cm pour 2 km">'+
 '<rect x="2" y="2" width="316" height="146" rx="12" fill="#eaf7ef" stroke="#9aa1c0" stroke-width="1.5"/>'+
 '<path d="M60 55L260 55" stroke="#22284a" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="60" cy="55" r="7" fill="#ef4f4f"/><circle cx="260" cy="55" r="7" fill="#ef4f4f"/>'+
 y2n4_T(60,38,'A')+y2n4_T(260,38,'B')+y2n4_T(160,80,'5 cm sur la carte',{c:'#1f9a5e'})+
 '<path d="M30 118h40M30 112v12M70 112v12" stroke="#22284a" stroke-width="2.5"/>'+y2n4_T(80,123,'1 cm ↔ 2 km',{a:'start',s:14})+'</svg>';
// barre d'échelle : n cm (1 cm = 40 px) pour une longueur réelle
const y2n4_bar=(n,real)=>{const L=n*60;let s='<svg viewBox="0 0 '+(L+60)+' 70" width="100%" style="max-width:'+Math.round((L+60)*1.3)+'px" role="img" aria-label="Barre d\'échelle : '+n+' cm pour '+real+'">';
 for(let i=0;i<n;i++)s+='<rect x="'+(30+i*60)+'" y="20" width="60" height="12" fill="'+(i%2?'#fff':'#22284a')+'" stroke="#22284a" stroke-width="2"/>';
 return s+y2n4_T(30,56,'0',{s:14})+y2n4_T(30+L,56,real,{s:14})+'</svg>'};
// les familles de nombres
const y2n4_sets=()=>{const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="'+c+'" stroke="#22284a" stroke-width="2.5"/>';
 return '<svg viewBox="0 0 400 232" width="100%" style="max-width:420px" role="img" aria-label="Ensembles N, Z, D, Q, irrationnels et R">'+
 box(2,2,396,228,'#f3f0fe')+box(10,28,308,194,'#e6e9fb')+box(326,28,66,194,'#fff3e6')+box(18,54,240,160,'#e3f6ec')+box(26,80,154,126,'#fff8e1')+box(34,106,78,92,'#ffe0ee')+
 y2n4_T(14,21,'R (réels)',{a:'start'})+y2n4_T(20,47,'Q',{a:'start'})+y2n4_T(359,52,"Q'",{})+y2n4_T(28,73,'D',{a:'start'})+y2n4_T(36,99,'Z',{a:'start'})+y2n4_T(44,125,'N',{a:'start'})+
 y2n4_T(58,152,'0')+y2n4_T(90,152,'5')+y2n4_T(73,184,'12')+y2n4_T(146,140,'−5')+y2n4_T(146,180,'−12')+
 y2n4_T(219,130,'8,125')+y2n4_T(219,170,'−0,4')+y2n4_T(288,120,'1/3',{})+y2n4_T(288,165,'2/7')+y2n4_T(359,115,'π')+y2n4_T(359,160,'√2')+'</svg>'};

PERIODS.push({key:'y2n4',y:1,tr:'n',n:4,t:'Grandeurs, échelles et puissances',
 tip:'Avant chaque calcul, écrivez l\'unité attendue : elle dit s\'il faut multiplier ou diviser.',
 levels:[
 /* ---------------- 1. Grandeurs produits ---------------- */
 {id:'y2n4-1',t:'Grandeurs produits',s:'Aire, volume, énergie électrique',c:'#4a5bd4',d:'#3846b0',
  lesson:[
  {h:`Grandeurs simples, grandeurs composées`,b:`<p>Une <b>grandeur simple</b> se mesure directement avec un instrument : une longueur (règle), une masse (balance), une durée (chronomètre).</p><p>Une <b>grandeur composée</b> est définie à l'aide de plusieurs grandeurs simples. Il en existe deux sortes :</p><div class="trio"><div><small>Grandeur simple</small><b>longueur, masse, durée</b></div><div><small>Grandeur produit</small><b>on multiplie : aire, volume, énergie</b></div><div><small>Grandeur quotient</small><b>on divise : vitesse, débit</b></div></div><div class="tip">${mascot()}<div>Avant de calculer, refaites avec votre enfant un petit rappel des unités de longueur et des conversions : on en aura besoin tout le temps.</div></div>`,
   k:{y:'mcq',q:`Laquelle de ces grandeurs est une grandeur simple ?`,c:['Une masse','Une aire','Une vitesse','Un débit'],x:`Une masse se mesure directement avec une balance. L'aire est une grandeur produit, la vitesse et le débit sont des grandeurs quotients.`}},
  {h:`L'aire : des mètres fois des mètres`,b:`<p>Pour l'aire d'un rectangle, on multiplie deux longueurs : A = L × l. On multiplie des mètres par des mètres : l'unité est le <b>mètre carré</b>.</p><div class="vis">${y2n4_rect(8,5,'8 m','5 m','40 m²')}</div><div class="key">m × m = m²&nbsp;;<br>8 m × 5 m = 40 m²</div><p>Les deux longueurs doivent être dans la <b>même unité</b> : 3 m × 50 cm se calcule 300 cm × 50 cm = 15 000 cm², ou 3 m × 0,5 m = 1,5 m².</p>`,
   k:{y:'in',q:`Un rectangle mesure 12 m de long et 7 m de large. Quelle est son aire en m² ?`,a:['84'],n:84,x:`12 × 7 = 84, donc 84 m².`}},
  {h:`Le volume : trois longueurs`,b:`<p>Pour le volume d'un pavé droit, on multiplie trois longueurs : V = L × l × h. L'unité est le <b>mètre cube</b> (m³) ou le centimètre cube (cm³).</p><div class="vis">${y2n4_pave(150,80,70,'5 cm','3 cm','4 cm')}</div><div class="key">m × m × m = m³&nbsp;;<br>5 cm × 3 cm × 4 cm = 60 cm³</div><p>Ces formules sont détaillées en géométrie ; ici, on retient surtout la logique de l'unité.</p>`,
   k:{y:'in',q:`Un pavé droit mesure 5 cm de long, 4 cm de large et 3 cm de haut. Quel est son volume en cm³ ?`,a:['60'],n:60,x:`5 × 4 × 3 = 60, donc 60 cm³.`}},
  {h:`L'énergie électrique`,b:`<p>Un appareil a une <b>puissance</b> P, en watts (W). Multipliée par la <b>durée</b> t d'utilisation, elle donne l'<b>énergie</b> consommée E.</p><div class="key">E = P × t&nbsp;;<br>W × h = Wh (watt-heure)&nbsp;;<br>1 kWh = 1 000 Wh</div><p>Un lave-vaisselle de 1 500 W fonctionne 1,5 h :</p><p>E = 1 500 W × 1,5 h = 2 250 Wh = <b>2,25 kWh</b>.</p><div class="warn">On dit « kilowattheure », pas « kilowatt par heure » : ici on <b>multiplie</b>.</div>`,
   k:{y:'in',q:`Un radiateur de 1 000 W fonctionne pendant 3 h. Combien de kWh consomme-t-il ?`,a:['3'],n:3,x:`1 000 W × 3 h = 3 000 Wh = 3 kWh.`}},
  {h:`Du watt-heure au joule`,b:`<p>Si la durée est en <b>secondes</b>, l'énergie s'exprime en <b>joules</b> (J) : 1 J = 1 W × 1 s.</p><p>Comme 1 h = 3 600 s :</p><div class="key">1 Wh = 3 600 J</div><p>Le lave-vaisselle consomme 2,25 kWh = 2 250 Wh, soit 2 250 × 3 600 = <b>8 100 000 J</b>.</p>`,
   k:{y:'mcq',q:`Combien de joules y a-t-il dans 1 Wh ?`,c:['3 600 J','60 J','1 000 J','100 J'],x:`1 Wh = 1 W × 3 600 s = 3 600 J.`}},
  {h:`Bien écrire les unités`,b:`<ul><li>Le symbole s'écrit <b>sans tiret</b> : kWh, Wh. Le mot prend un tiret ou s'écrit attaché : watt-heure, kilowattheure.</li><li>Les <b>symboles ne prennent jamais de s</b> : 10 kWh. Les mots, oui : 10 kilowattheures.</li><li>Attention aux majuscules : k minuscule pour kilo, W majuscule pour watt.</li></ul><div class="warn">Pour une grandeur produit, il n'y a jamais de « par » : on dit mètre carré, kilowattheure.</div>`,
   k:{y:'tf',q:`On écrit « 10 kWhs » quand il y a plusieurs kilowattheures.`,a:false,x:`Les symboles sont invariables : 10 kWh.`}},
  {h:`Grandeur produit et proportionnalité`,b:`<p>Si la puissance est fixe, l'énergie est <b>proportionnelle</b> au temps : on multiplie toujours par P.</p><div class="scroll"><table class="voc"><tr><th>Temps (h)</th><td>1</td><td>2</td><td>3</td></tr><tr><th>Énergie (Wh)</th><td>1 500</td><td>3 000</td><td>4 500</td></tr></table></div><p>Le coefficient de proportionnalité est P = 1 500 W.</p><div class="key">Une grandeur produit est proportionnelle à l'une de ses grandeurs si <b>les autres restent fixes</b>. L'aire d'un rectangle de longueur fixe 10 m est proportionnelle à sa largeur : A = 10 × l.</div>`,
   k:{y:'tf',q:`Pour un rectangle dont la longueur reste fixe, l'aire est proportionnelle à la largeur.`,a:true,x:`A = L × l avec L fixe : on multiplie toujours la largeur par le même nombre L.`}},
  {h:`Quand ce n'est pas proportionnel`,b:`<p><b>Le volume d'un cube</b> selon son arête : V = c × c × c.</p><div class="scroll"><table class="voc"><tr><th>Arête (cm)</th><td>3</td><td>4</td><td>5</td></tr><tr><th>Volume (cm³)</th><td>27</td><td>64</td><td>125</td></tr></table></div><p>On passe de la 1re ligne à la 2e en multipliant par 9, puis 16, puis 25 : <b>pas le même nombre</b>, donc pas de proportionnalité.</p><p><b>Les températures</b> : °F = °C × 1,8 + 32. 0 °C donne 32 °F et 10 °C donne 50 °F. On ajoute 32 : ce n'est pas proportionnel.</p><p>En revanche, convertir des euros en dollars à un taux fixe <b>est</b> proportionnel.</p>`,
   k:{y:'sort',q:`Classe chaque situation : est-elle proportionnelle ou non ?`,cats:['Proportionnelle','Non proportionnelle'],items:[['L\'énergie d\'une lampe de 10 W selon la durée',0],['Le volume d\'un cube selon son arête',1],['Le prix payé selon le nombre de baguettes à 1,10 €',0],['La température en °F selon la température en °C',1]],x:`Proportionnel quand on multiplie toujours par le même nombre : 10 W, 1,10 €. Pour le cube on multiplie par c × c, qui change ; pour les °F on ajoute 32.`}},
  {h:`Trouver une valeur manquante`,b:`<p>Un champ rectangulaire a une aire de 324 m² et une longueur de 36 m. Sa largeur ? On <b>divise</b> : l = A : L = 324 : 36 = <b>9 m</b>. Les unités le confirment : m² : m = m.</p><p>Un cube de 6 cm d'arête est rempli d'eau : V = 6 × 6 × 6 = 216 cm³. On verse cette eau dans un pavé de 9 cm sur 3 cm. Hauteur de l'eau : 216 : (9 × 3) = 216 : 27 = <b>8 cm</b>.</p><div class="vis">${y2n4_pave(150,90,60,'9 cm','3 cm','?',0.6)}</div>`,
   k:{y:'in',q:`Un rectangle a une aire de 96 m² et une longueur de 12 m. Quelle est sa largeur en m ?`,a:['8'],n:8,x:`96 : 12 = 8, donc 8 m.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Lisez ensemble l'étiquette d'un appareil (bouilloire, four) : sa <b>puissance</b> en W. Calculez l'énergie d'une utilisation.</li><li>Regardez une facture d'électricité : elle compte en <b>kWh</b>.</li><li>Mesurez une pièce et calculez son aire, puis le nombre de carreaux pour la couvrir.</li><li>Faites toujours dire l'unité : « des mètres fois des mètres, ça fait des mètres carrés ».</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Un four de 2 000 W fonctionne 1 h 30 par jour. Combien de Wh consomme-t-il par jour ?`,a:['3 000','3000'],n:3000,x:`1 h 30 = 1,5 h. 2 000 × 1,5 = 3 000 Wh.`},
  {y:'in',q:`Ce même four fonctionne 1 h 30 par jour pendant 20 jours. Combien de kWh consomme-t-il en tout ?`,a:['60'],n:60,x:`3 000 Wh × 20 = 60 000 Wh = 60 kWh.`},
  {y:'in',q:`Un champ de 120 m sur 45 m voit sa longueur doublée et sa largeur triplée. Quelle est sa nouvelle aire en m² ?`,a:['32 400','32400'],n:32400,x:`240 m × 135 m = 32 400 m².`},
  {y:'in',q:`Une caisse contient 8 couches de 15 boîtes, chaque boîte ayant un volume de 24 cm³. Quel est le volume total des boîtes en cm³ ?`,a:['2 880','2880'],n:2880,x:`15 × 8 = 120 boîtes ; 120 × 24 = 2 880 cm³.`},
  {y:'in',q:`Un maraîcher plante 25 rangées de 48 plants, et chaque plant donne 6 légumes. Combien de légumes récolte-t-il ?`,a:['7 200','7200'],n:7200,x:`25 × 48 = 1 200 plants ; 1 200 × 6 = 7 200 légumes.`},
  {y:'in',q:`7 machines produisent chacune 18 rouleaux de 45 m de tissu par jour, pendant 6 jours. Quelle longueur de tissu est produite en m ?`,a:['34 020','34020'],n:34020,x:`18 × 7 × 6 = 756 rouleaux ; 756 × 45 = 34 020 m.`},
  {y:'in',q:`Une salle de 9 m sur 7 m est couverte de carreaux carrés de 30 cm de côté. Combien faut-il de carreaux ?`,a:['700'],n:700,x:`900 × 700 = 630 000 cm² ; un carreau : 30 × 30 = 900 cm² ; 630 000 : 900 = 700.`},
  {y:'in',q:`Un téléviseur de 190 W fonctionne 2 h 30. Combien de kWh consomme-t-il ?`,a:['0,475'],n:0.475,x:`190 × 2,5 = 475 Wh = 0,475 kWh.`},
  {y:'mcq',q:`Ce téléviseur a consommé 475 Wh. Combien cela fait-il de joules ?`,c:['1 710 000 J','475 J','28 500 J','4 750 000 J'],x:`475 × 3 600 = 1 710 000 J.`},
  {y:'tf',q:`L'aire d'un carré est proportionnelle à la longueur de son côté.`,a:false,x:`Côté 1 : aire 1 ; côté 2 : aire 4. On ne multiplie pas par le même nombre.`},
  {y:'mcq',q:`Quelle unité convient pour mesurer un volume ?`,c:['m³','m²','km/h','kWh'],x:`Un volume est le produit de trois longueurs : m × m × m = m³.`},
  {y:'in',q:`L'eau d'un cube de 4 cm d'arête est versée dans un pavé de 8 cm sur 2 cm. À quelle hauteur monte l'eau en cm ?`,a:['4'],n:4,x:`Volume : 4 × 4 × 4 = 64 cm³. Base du pavé : 8 × 2 = 16 cm². 64 : 16 = 4 cm.`},
  {y:'pairs',q:`Associe chaque unité à la grandeur qu'elle mesure.`,p:[['m²','une aire'],['m³','un volume'],['kWh','une énergie'],['W','une puissance']],x:`Le watt mesure la puissance ; multipliée par une durée, elle donne une énergie en Wh ou kWh.`},
  {y:'mcq',q:`Un rectangle a une aire de 54 m² et une largeur de 6 m. Quelle est sa longueur ?`,c:['9 m','48 m','324 m','60 m'],x:`54 : 6 = 9, donc 9 m.`}
  ],
  pp:{d:['« Quelles grandeurs multiplie-t-on ici ? Alors, quelle unité va-t-on obtenir ? »','« Écris l\'unité à chaque ligne de ton calcul. »'],p:['Écrire 1 h 30 = 1,3 h au lieu de 1,5 h.','Confondre kW (puissance) et kWh (énergie).']}},

 /* ---------------- 2. Grandeurs quotients ---------------- */
 {id:'y2n4-2',t:'Grandeurs quotients',s:'Vitesse, débit, densité',c:'#ff8a3d',d:'#e0661c',
  lesson:[
  {h:`On divise : le signe « par »`,b:`<p>Une <b>grandeur quotient</b> s'obtient en <b>divisant</b> deux grandeurs. Le trait / se lit « <b>par</b> ».</p><div class="scroll"><table class="voc"><tr><th>Grandeur</th><th>Unité</th><th>Se lit</th></tr><tr><td>Vitesse</td><td>km/h, m/s</td><td>kilomètre par heure</td></tr><tr><td>Débit</td><td>L/min</td><td>litre par minute</td></tr><tr><td>Masse volumique</td><td>kg/m³, g/cm³</td><td>kilogramme par mètre cube</td></tr><tr><td>Densité de population</td><td>hab/km²</td><td>habitant par kilomètre carré</td></tr></table></div><div class="warn">Il vaut mieux dire « kilomètre <b>par</b> heure » que « kilomètre-heure » : ici, on divise.</div>`,
   k:{y:'mcq',q:`Comment se lit l'unité de vitesse km/h ?`,c:['kilomètre par heure','kilomètre fois heure','heure par kilomètre','kilomètre moins heure'],x:`Le trait / signifie une division : des kilomètres divisés par des heures.`}},
  {h:`La vitesse moyenne`,b:`<p>La <b>vitesse moyenne</b> sur un trajet est le quotient de la distance parcourue par la durée :</p><div class="key">v = d : t&nbsp;;<br>240 km en 3 h → 240 : 3 = 80 km/h</div><p>Si la vitesse reste la même pendant tout le trajet, le mouvement est <b>uniforme</b> : on parle de vitesse constante.</p>`,
   k:{y:'in',q:`Une voiture parcourt 150 km en 2 h. Quelle est sa vitesse moyenne en km/h ?`,a:['75'],n:75,x:`150 : 2 = 75 km/h.`}},
  {h:`Trois formules en une`,b:`<p>De v = d : t on tire deux autres formules :</p><div class="trio"><div><small>Vitesse</small><b>v = d : t</b></div><div><small>Distance</small><b>d = v × t</b></div><div><small>Durée</small><b>t = d : v</b></div></div><p>À 90 km/h pendant 2,5 h : d = 90 × 2,5 = <b>225 km</b>.</p><p>180 km à 90 km/h : t = 180 : 90 = <b>2 h</b>.</p>`,
   k:{y:'in',q:`Un cycliste roule à 20 km/h pendant 3 h. Quelle distance parcourt-il en km ?`,a:['60'],n:60,x:`d = v × t = 20 × 3 = 60 km.`}},
  {h:`Les durées en heures`,b:`<p>Avant de calculer, on écrit la durée en <b>heures décimales</b> ou en fraction d'heure :</p><div class="scroll"><table class="voc"><tr><th>Minutes</th><td>15 min</td><td>20 min</td><td>30 min</td><td>40 min</td><td>45 min</td></tr><tr><th>Heure</th><td>0,25 h</td><td>${fx('[1/3]')} h</td><td>0,5 h</td><td>${fx('[2/3]')} h</td><td>0,75 h</td></tr></table></div><div class="warn">1 h 30 = 1,5 h, et non 1,30 h ! 2 h 40 min = 2 h + ${fx('[2/3]')} h = ${fx('[8/3]')} h.</div>`,
   k:{y:'mcq',q:`Comment s'écrit la durée 2 h 15 min en heures décimales ?`,c:['2,25 h','2,15 h','2,5 h','2,75 h'],x:`15 min = un quart d'heure = 0,25 h.`}},
  {h:`Vitesse et proportionnalité`,b:`<p>À vitesse constante, la distance est <b>proportionnelle</b> à la durée. La vitesse est le coefficient de proportionnalité.</p><div class="scroll"><table class="voc"><tr><th>Temps (h)</th><td>1</td><td>2</td><td>2,5</td></tr><tr><th>Distance (km)</th><td>100</td><td>200</td><td>250</td></tr></table></div><div class="key">250 : 2,5 = 200 : 2 = 100 : 1 = <b>100 km/h</b></div>`,
   k:{y:'in',q:`Un car roule à 60 km/h pendant 3,5 h. Quelle distance parcourt-il en km ?`,a:['210'],n:210,x:`60 × 3,5 = 210 km.`}},
  {h:`Des km/h aux m/s`,b:`<p>1 km = 1 000 m et 1 h = 3 600 s. Ainsi 72 km/h = 72 000 m en 3 600 s, soit 72 000 : 3 600 = <b>20 m/s</b>.</p><div class="key">km/h → m/s : on divise par 3,6&nbsp;;<br>m/s → km/h : on multiplie par 3,6</div><p>Un TGV parcourt 1 650 km en 5 h 30 : v = 1 650 : 5,5 = <b>300 km/h</b>, soit 300 : 3,6 ≈ 83,3 m/s.</p>`,
   k:{y:'in',q:`Combien font 54 km/h en m/s ?`,a:['15'],n:15,x:`54 : 3,6 = 15 m/s (54 000 m en 3 600 s).`}},
  {h:`Vitesse moyenne ≠ moyenne des vitesses`,b:`<p>Un aller de 80 km à 120 km/h, un retour de 80 km à 80 km/h.</p><p>La moyenne des vitesses serait (120 + 80) : 2 = 100 km/h. <b>Mais ce n'est pas la vitesse moyenne !</b></p><ul><li>Distance totale : 160 km.</li><li>Durées : 80 : 120 = ${fx('[2/3]')} h (40 min) et 80 : 80 = 1 h. Total : 1 h 40 = ${fx('[5/3]')} h.</li><li>Vitesse moyenne : 160 : ${fx('[5/3]')} = 160 × 3 : 5 = <b>96 km/h</b>.</li></ul><div class="key">Vitesse moyenne = distance <b>totale</b> : durée <b>totale</b>.</div>`,
   k:{y:'tf',q:`Pour un aller à 120 km/h et un retour à 80 km/h sur la même distance, la vitesse moyenne est 100 km/h.`,a:false,x:`On roule plus longtemps à 80 km/h. Distance totale : durée totale donne 96 km/h.`}},
  {h:`Inversement proportionnel`,b:`<p>Pour une <b>distance fixe</b> de 100 km, la vitesse et la durée sont <b>inversement proportionnelles</b> : si l'une double, l'autre est divisée par 2.</p><div class="scroll"><table class="voc"><tr><th>Vitesse (km/h)</th><td>50</td><td>100</td><td>150</td></tr><tr><th>Durée (h)</th><td>2</td><td>1</td><td>${fx('[2/3]')}</td></tr></table></div><p>Le <b>produit</b> vitesse × durée reste constant : c'est la distance (100 km). À 150 km/h : t = 100 : 150 = ${fx('[2/3]')} h = 40 min.</p><div class="warn">Ce n'est pas un tableau de proportionnalité : pas de règle de trois ici ! On utilise t = d : v.</div>`,
   k:{y:'mcq',q:`Pour faire 120 km, il faut 3 h à 40 km/h. Combien de temps faut-il à 80 km/h ?`,c:['1 h 30 min','6 h','3 h','2 h 30 min'],x:`La vitesse double, donc la durée est divisée par 2 : 120 : 80 = 1,5 h.`}},
  {h:`Le débit`,b:`<p>Le <b>débit</b> d'un liquide est le volume écoulé divisé par la durée : <b>D = V : t</b>.</p><p>Un robinet laisse couler 3 m³ en 2 h : D = 3 : 2 = 1,5 m³/h.</p><p>En L/min : 1,5 m³ = 1 500 L et 1 h = 60 min, donc 1 500 : 60 = <b>25 L/min</b>.</p><p>Comme pour la vitesse, on calcule souvent un <b>débit moyen</b> : celui d'une rivière ou d'une cascade n'est pas toujours constant.</p>`,
   k:{y:'in',q:`Un robinet remplit une bassine de 60 L en 5 min. Quel est son débit en L/min ?`,a:['12'],n:12,x:`60 : 5 = 12 L/min.`}},
  {h:`Densité de population et masse volumique`,b:`<p><b>Densité de population</b> = nombre d'habitants : superficie. Une ville de 120 000 habitants sur 40 km² : 120 000 : 40 = <b>3 000 hab/km²</b>.</p><p><b>Masse volumique</b> = masse : volume. L'eau : 1 kg par litre, soit 1 000 kg/m³ ou 1 g/cm³.</p><div class="tip">${mascot()}<div>Dans chaque cas, l'unité dit tout : hab/km², c'est un nombre d'habitants divisé par des km².</div></div>`,
   k:{y:'in',q:`Une commune de 12 000 habitants s'étend sur 30 km². Quelle est sa densité en hab/km² ?`,a:['400'],n:400,x:`12 000 : 30 = 400 hab/km².`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>En voiture, lisez la distance et la durée sur le GPS : calculez ensemble la vitesse moyenne.</li><li>Chronométrez le remplissage d'une bouteille de 1,5 L au robinet : quel est le débit ?</li><li>Entraînez la conversion des minutes en heures : 20 min, 45 min, 1 h 30.</li><li>Faites lire l'unité à voix haute : « kilomètres <b>par</b> heure », donc on divise.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Une automobiliste roule à 105 km/h de moyenne pendant 2 h 40 min. Quelle distance parcourt-elle en km ?`,a:['280'],n:280,x:`2 h 40 = 8/3 h. 105 × 8 : 3 = 280 km.`},
  {y:'mcq',q:`À 105 km/h, combien de temps faut-il pour parcourir 140 km ?`,c:['1 h 20 min','1 h 33 min','1 h 40 min','1 h 05 min'],x:`t = 140 : 105 = 4/3 h = 1 h + 1/3 h = 1 h 20 min.`},
  {y:'in',q:`Un bus parcourt 200 km en 2 h 30. Quelle est sa vitesse moyenne en km/h ?`,a:['80'],n:80,x:`2 h 30 = 2,5 h ; 200 : 2,5 = 80 km/h.`},
  {y:'in',q:`Combien font 90 km/h en m/s ?`,a:['25'],n:25,x:`90 : 3,6 = 25 m/s.`},
  {y:'in',q:`Un coureur court à 5 m/s. Combien cela fait-il en km/h ?`,a:['18'],n:18,x:`5 × 3,6 = 18 km/h.`},
  {y:'tf',q:`Pour une même distance, si la vitesse double, la durée du trajet double aussi.`,a:false,x:`Vitesse et durée sont inversement proportionnelles : la durée est divisée par 2.`},
  {y:'mcq',q:`Il faut 2 h pour faire 60 km à 30 km/h. Combien de temps faut-il à 90 km/h ?`,c:['40 min','6 h','1 h','20 min'],x:`t = 60 : 90 = 2/3 h = 40 min.`},
  {y:'in',q:`Une pompe déverse 4 500 L en 1 h 30. Quel est son débit en L/min ?`,a:['50'],n:50,x:`1 h 30 = 90 min ; 4 500 : 90 = 50 L/min.`},
  {y:'in',q:`Une piscine de 54 m³ est remplie avec un débit de 30 L/min. Combien d'heures faut-il ?`,a:['30'],n:30,x:`54 m³ = 54 000 L ; 54 000 : 30 = 1 800 min ; 1 800 : 60 = 30 h.`},
  {y:'in',q:`Une île de 1 500 km² compte 345 000 habitants. Quelle est sa densité en hab/km² ?`,a:['230'],n:230,x:`345 000 : 1 500 = 230 hab/km².`},
  {y:'pairs',q:`Associe chaque grandeur à son unité.`,p:[['Vitesse','km/h'],['Débit','L/min'],['Densité de population','hab/km²'],['Masse volumique','kg/m³']],x:`Chaque unité est un quotient : on divise la première grandeur par la seconde.`},
  {y:'mcq',q:`Lucas fait 60 km à 60 km/h, puis revient par la même route à 30 km/h. Quelle est sa vitesse moyenne sur l'aller-retour ?`,c:['40 km/h','45 km/h','50 km/h','90 km/h'],x:`Durées : 1 h et 2 h. Distance totale 120 km en 3 h : 120 : 3 = 40 km/h.`},
  {y:'in',q:`Une poutre de bois de 2 m³ pèse 1 400 kg. Quelle est la masse volumique de ce bois en kg/m³ ?`,a:['700'],n:700,x:`1 400 : 2 = 700 kg/m³.`},
  {y:'sort',q:`Classe chaque situation : proportionnelle ou inversement proportionnelle ?`,cats:['Proportionnelle','Inversement proportionnelle'],items:[['Distance et durée à vitesse constante',0],['Vitesse et durée pour une distance fixe',1],['Volume et durée à débit constant',0],['Débit et durée pour remplir une même cuve',1]],x:`Proportionnel : le quotient est constant. Inversement proportionnel : le produit est constant (distance fixe, volume de cuve fixe).`}
  ],
  pp:{d:['« Que divise-t-on par quoi ? L\'unité te le dit : km/h, ce sont des km divisés par des heures. »','« Convertis d\'abord les minutes en heures. »'],p:['Écrire 1 h 20 = 1,2 h au lieu de 4/3 h.','Faire la moyenne des vitesses au lieu de diviser la distance totale par la durée totale.']}},

 /* ---------------- 3. Échelles ---------------- */
 {id:'y2n4-3',t:'Échelles',s:'Agrandissement et réduction',c:'#2bb673',d:'#1f9a5e',
  lesson:[
  {h:`Pourquoi une échelle ?`,b:`<p>Comment voir une ville entière d'un seul regard ? On la dessine <b>en plus petit</b> : c'est une réduction. Comment observer une cellule invisible à l'œil nu ? On la dessine <b>en plus grand</b> : c'est un agrandissement.</p><div class="key">Sur un plan, une carte ou un dessin à l'échelle, les longueurs sont <b>proportionnelles</b> aux longueurs réelles.</div><p>On garde les « mêmes proportions » : la forme ne change pas.</p>`,
   k:{y:'tf',q:`Sur un plan à l'échelle, les longueurs du plan sont proportionnelles aux longueurs réelles.`,a:true,x:`C'est la définition : on multiplie toutes les longueurs par le même nombre.`}},
  {h:`Rappel : les unités de longueur`,b:`<div class="scroll"><table class="voc"><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td></td></tr></table></div><p>1 km = 1 000 m = <b>100 000 cm</b>. Avec les échelles, on convertit sans cesse des cm en km : ce tableau est indispensable.</p><div class="tip">${mascot()}<div>Astuce : 1 km = 100 000 cm, c'est « 1 suivi de 5 zéros ». Pour passer des cm aux km, on enlève 5 zéros.</div></div>`,
   k:{y:'in',q:`Combien de centimètres y a-t-il dans 1 km ?`,a:['100 000','100000'],n:100000,x:`1 km = 1 000 m et 1 m = 100 cm : 1 000 × 100 = 100 000 cm.`}},
  {h:`Une réduction : la carte`,b:`<p>Une échelle de ${fx('[1/100 000]')} signifie : <b>1 cm sur la carte</b> représente <b>100 000 cm en réalité</b>, soit 1 000 m ou 1 km.</p><div class="vis">${y2n4_map()}</div><p>Sur cette carte, 1 cm représente 2 km : la distance à vol d'oiseau entre A et B est 5 × 2 = <b>10 km</b>.</p><p>À ${fx('[1/25 000]')}, 1 cm représente 25 000 cm = 250 m. À ${fx('[1/250 000]')}, 1 cm représente 2,5 km.</p>`,
   k:{y:'mcq',q:`Sur une carte à 1/25 000, que représente 1 cm ?`,c:['250 m','25 m','2,5 km','25 km'],x:`1 cm représente 25 000 cm, soit 250 m.`}},
  {h:`Le tableau de proportionnalité`,b:`<p>On écrit les deux lignes <b>dans la même unité</b> (souvent le cm).</p><div class="scroll"><table class="voc"><tr><th>Réel (cm)</th><td>100 000</td><td>300 000</td><td>1 900 000</td></tr><tr><th>Carte (cm)</th><td>1</td><td>3</td><td>19</td></tr></table></div><p>Pour passer du réel à la carte, on divise par 100 000 : l'échelle est ${fx('[1/100 000]')}. 19 cm sur la carte représentent 1 900 000 cm = 19 km.</p>`,
   k:{y:'in',q:`Sur une carte à 1/50 000, deux villages sont à 4 cm l'un de l'autre. Quelle est la distance réelle en km ?`,a:['2'],n:2,x:`4 × 50 000 = 200 000 cm = 2 km.`}},
  {h:`Définition de l'échelle`,b:`<div class="key">Échelle = longueur sur le plan : longueur réelle, <b>dans la même unité</b>.</div><p>C'est le nombre par lequel on multiplie les longueurs réelles pour obtenir celles du plan.</p><p>3 cm représentent 600 m = 60 000 cm : échelle = ${fx('[3/60 000]')} = ${fx('[1/20 000]')}.</p><ul><li>Échelle <b>&lt; 1</b> : réduction. On l'écrit avec un <b>numérateur égal à 1</b>.</li><li>Échelle <b>&gt; 1</b> : agrandissement.</li></ul>`,
   k:{y:'in',q:`Sur un plan, 2 cm représentent 500 m. L'échelle s'écrit 1/n. Quelle est la valeur de n ?`,a:['25 000','25000'],n:25000,x:`500 m = 50 000 cm. 2/50 000 = 1/25 000.`}},
  {h:`Utiliser une échelle de réduction`,b:`<div class="trio"><div><small>Réel → plan</small><b>on divise par le dénominateur</b></div><div><small>Plan → réel</small><b>on multiplie par le dénominateur</b></div><div><small>Toujours</small><b>la même unité</b></div></div><p>Deux villes à 6 km, carte à ${fx('[1/200 000]')} : 6 km = 600 000 cm ; 600 000 : 200 000 = <b>3 cm</b>.</p><p>12 cm sur cette carte : 12 × 200 000 = 2 400 000 cm = <b>24 km</b>.</p>`,
   k:{y:'in',q:`Sur une carte à 1/200 000, 9 cm séparent deux villes. Quelle est la distance réelle en km ?`,a:['18'],n:18,x:`9 × 200 000 = 1 800 000 cm = 18 km.`}},
  {h:`Un agrandissement`,b:`<p>Sur un schéma de sciences, une échelle de <b>20</b> signifie qu'on multiplie la longueur réelle par 20 : un objet de 1 cm est dessiné par un trait de 20 cm.</p><div class="trio"><div><small>Réel → dessin</small><b>on multiplie par l'échelle</b></div><div><small>Dessin → réel</small><b>on divise par l'échelle</b></div><div><small>Échelle</small><b>plus grande que 1</b></div></div><p>Au microscope, un globule blanc mesure 4,7 cm sur la photo, grossie 2 200 fois : taille réelle 4,7 : 2 200 ≈ <b>0,002 1 cm</b>.</p>`,
   k:{y:'in',q:`Une fourmi de 6 mm est dessinée à l'échelle 5. Quelle est sa longueur sur le dessin en mm ?`,a:['30'],n:30,x:`Agrandissement : on multiplie. 6 × 5 = 30 mm.`}},
  {h:`La barre d'échelle`,b:`<p>L'échelle est parfois donnée par une <b>barre</b> dessinée sur le plan.</p><div class="vis"><div class="cap">${y2n4_bar(2,'500 m')}<b>2 cm sur le plan représentent 500 m</b></div></div><p>On mesure 7 cm entre deux points. 2 cm ↔ 500 m, donc 1 cm ↔ 250 m, et 7 cm ↔ 7 × 250 = <b>1 750 m</b>.</p><p>On peut aussi en tirer l'échelle : 500 m = 50 000 cm ; ${fx('[2/50 000]')} = ${fx('[1/25 000]')}.</p>`,
   k:{y:'in',q:`Une barre d'échelle indique que 3 cm représentent 1 km. Quelle distance réelle représentent 12 cm, en km ?`,a:['4'],n:4,x:`12 cm = 4 fois 3 cm, donc 4 × 1 km = 4 km.`}},
  {h:`Comparer des échelles`,b:`<p>Pour comparer, on écrit chaque échelle avec un <b>numérateur égal à 1</b>.</p><div class="key">Plus le dénominateur est <b>petit</b>, plus on voit de <b>détails</b>. À ${fx('[1/25 000]')} on voit les rues d'un village ; à ${fx('[1/250 000]')}, toute une région.</div><p>Carte 1 : 5 cm pour 150 km, donc 1 cm pour 30 km = 3 000 000 cm : ${fx('[1/3 000 000]')}.</p><p>Carte 2 : 3 cm pour 30 km, donc 1 cm pour 10 km : ${fx('[1/1 000 000]')}.</p><p>${fx('[1/3 000 000]')} &lt; ${fx('[1/1 000 000]')} : la carte 2 a la plus grande échelle et montre le plus de détails.</p>`,
   k:{y:'mcq',q:`Quelle échelle permet de voir le plus de détails ?`,c:['1/10 000','1/50 000','1/100 000','1/1 000 000'],x:`Plus le dénominateur est petit, plus l'échelle est grande et plus on voit de détails.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Sortez une carte routière ou une carte de randonnée : mesurez à la règle la distance entre deux villes et calculez-la avec l'échelle.</li><li>Dessinez ensemble le plan de sa chambre à l'échelle ${fx('[1/50]')} : 1 cm pour 50 cm.</li><li>Comparez une carte de France et le plan de votre ville : laquelle montre le plus de détails ?</li><li>Rappelez toujours : <b>même unité</b> avant de calculer.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Sur une carte à 1/400 000, deux villes sont à 3 cm. Quelle est la distance réelle en km ?`,a:['12'],n:12,x:`3 × 400 000 = 1 200 000 cm = 12 km.`},
  {y:'in',q:`Sur la même carte à 1/400 000, on mesure 15 cm. Quelle distance réelle cela représente-t-il en km ?`,a:['60'],n:60,x:`15 × 400 000 = 6 000 000 cm = 60 km.`},
  {y:'in',q:`Deux villes sont à 48 km. Quelle est leur distance sur une carte à 1/400 000, en cm ?`,a:['12'],n:12,x:`48 km = 4 800 000 cm ; 4 800 000 : 400 000 = 12 cm.`},
  {y:'in',q:`Un poisson de 8 cm est dessiné à l'échelle 3,5. Quelle est sa longueur sur le dessin en cm ?`,a:['28'],n:28,x:`8 × 3,5 = 28 cm.`},
  {y:'in',q:`Un autre poisson mesure 17,5 cm sur ce dessin à l'échelle 3,5. Quelle est sa taille réelle en cm ?`,a:['5'],n:5,x:`17,5 : 3,5 = 5 cm.`},
  {y:'in',q:`Sur un plan, 2 cm représentent 300 m. L'échelle s'écrit 1/n. Quelle est la valeur de n ?`,a:['15 000','15000'],n:15000,x:`300 m = 30 000 cm ; 2/30 000 = 1/15 000.`},
  {y:'in',q:`Sur ce plan à 1/15 000, on mesure 6,5 cm. Quelle est la distance réelle en m ?`,a:['975'],n:975,x:`6,5 × 15 000 = 97 500 cm = 975 m.`},
  {y:'in',q:`Un rond-point de 75 m de diamètre est dessiné sur ce plan à 1/15 000. Quel est son diamètre sur le plan en cm ?`,a:['0,5'],n:0.5,x:`75 m = 7 500 cm ; 7 500 : 15 000 = 0,5 cm.`},
  {y:'in',q:`Sur une carte, 1 500 m sont représentés par 3 cm. L'échelle s'écrit 1/n. Quelle est la valeur de n ?`,a:['50 000','50000'],n:50000,x:`1 500 m = 150 000 cm ; 3/150 000 = 1/50 000.`},
  {y:'mcq',q:`Sur une carte à 1/250 000, que représente 1 cm ?`,c:['2,5 km','250 m','25 km','250 km'],x:`250 000 cm = 2 500 m = 2,5 km.`},
  {y:'tf',q:`Une échelle de 50 indique une réduction.`,a:false,x:`50 > 1 : c'est un agrandissement, on multiplie les longueurs réelles par 50.`},
  {y:'sort',q:`Classe chaque échelle : réduction ou agrandissement ?`,cats:['Réduction','Agrandissement'],items:[['1/500',0],['1/25 000',0],['10',1],['2 200',1],['3,5',1]],x:`Plus petite que 1 : réduction. Plus grande que 1 : agrandissement.`},
  {y:'order',q:`Range ces échelles de la plus petite à la plus grande.`,items:['1/1 000 000','1/250 000','1/25 000','1/1 000'],sep:'<',x:`Avec le même numérateur 1, la fraction est d'autant plus grande que le dénominateur est petit.`},
  {y:'mcq',q:`Une cellule mesure 6,6 cm sur une photo grossie 2 200 fois. Quelle est sa taille réelle ?`,c:['0,003 cm','14 520 cm','0,03 cm','0,3 cm'],x:`Agrandissement : on divise par l'échelle. 6,6 : 2 200 = 0,003 cm.`}
  ],
  pp:{d:['« Mets les deux longueurs dans la même unité avant de calculer. »','« Le dessin est-il plus petit ou plus grand que la réalité ? Alors divise-t-on ou multiplie-t-on ? »'],p:['Oublier de convertir les km en cm avant de diviser.','Croire que 1/1 000 000 est une grande échelle parce que le nombre est grand.']}},

 /* ---------------- 4. Puissance d'un nombre ---------------- */
 {id:'y2n4-4',t:'Puissance d\'un nombre',s:'Carrés, cubes et règles de calcul',c:'#ff5fa2',d:'#d9407f',
  lesson:[
  {h:`Des cellules qui se divisent`,b:`<p>Une cellule se divise en 2. Chacune se divise à son tour en 2, et ainsi de suite.</p><div class="vis">${y2n4_cells()}</div><p>Après 3 divisions : 2 × 2 × 2 = 2<sup>3</sup> = <b>8 cellules</b>. Après 7 divisions : 2 × 2 × 2 × 2 × 2 × 2 × 2 = 2<sup>7</sup> = <b>128 cellules</b>.</p><p>2<sup>3</sup> se lit « 2 puissance 3 ». Le petit 3 est l'<b>exposant</b>.</p>`,
   k:{y:'in',q:`Combien y a-t-il de cellules après 5 divisions ?`,a:['32'],n:32,x:`2 × 2 × 2 × 2 × 2 = 32.`}},
  {h:`Définition`,b:`<div class="key">a<sup>n</sup> = a × a × … × a : le produit de <b>n facteurs</b> tous égaux à a.</div><p>n est l'<b>exposant</b>. a<sup>n</sup> se lit « a exposant n », « a puissance n » ou « a à la puissance n ».</p><p>6<sup>3</sup> = 6 × 6 × 6 = 216&nbsp;;<br>(${fx('[2/3]')})<sup>2</sup> = ${fx('[2/3]')} × ${fx('[2/3]')} = ${fx('[4/9]')}</p><p>Dans ce cours, on travaille avec des nombres positifs et des exposants positifs.</p>`,
   k:{y:'in',q:`Combien vaut 3 puissance 4 ?`,a:['81'],n:81,x:`3 × 3 × 3 × 3 = 9 × 9 = 81.`}},
  {h:`Le piège n° 1`,b:`<div class="warn"><b>Ne pas confondre</b> a<sup>n</sup> = a × a × … × a (multiplications répétées) et a × n = a + a + … + a (additions répétées).</div><div class="trio"><div><small>Puissance</small><b>7<sup>4</sup> = 7 × 7 × 7 × 7 = 2 401</b></div><div><small>Produit</small><b>7 × 4 = 7 + 7 + 7 + 7 = 28</b></div><div><small>Différence</small><b>2 401 ≠ 28</b></div></div><p>Faites toujours écrire le produit en entier au début : c'est le meilleur antidote.</p>`,
   k:{y:'mcq',q:`Combien vaut 5³ ?`,c:['125','15','8','53'],x:`5³ = 5 × 5 × 5 = 125, et non 5 × 3 = 15.`}},
  {h:`Les puissances de 2 et de 3`,b:`<div class="scroll"><table class="voc"><tr><th>n</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>2<sup>n</sup></th><td>1</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1 024</td></tr><tr><th>3<sup>n</sup></th><td>1</td><td>3</td><td>9</td><td>27</td><td>81</td><td>243</td><td>729</td><td>2 187</td><td></td><td></td><td></td></tr></table></div><p>La légende de l'échiquier : un grain de riz sur la 1re case, 2 sur la 2e, 4 sur la 3e… La 64e case seule demande 2<sup>63</sup> grains. Au total, il faudrait 2<sup>64</sup> − 1, soit plus de <b>18 milliards de milliards</b> de grains !</p>`,
   k:{y:'in',q:`Combien vaut 2 puissance 10 ?`,a:['1 024','1024'],n:1024,x:`2 puissance 9 = 512, et 512 × 2 = 1 024.`}},
  {h:`Le carré d'un nombre`,b:`<p>Un nombre à la puissance 2 est appelé son <b>carré</b>. Pourquoi ? Si a est le côté d'un carré, a × a est son aire.</p><div class="vis">${y2n4_sq('a','a²')}</div><div class="scroll"><table class="voc"><tr><th>a</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr><tr><th>a<sup>2</sup></th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr></table></div>`,
   k:{y:'in',q:`Combien vaut 12² ?`,a:['144'],n:144,x:`12 × 12 = 144.`}},
  {h:`Le cube d'un nombre`,b:`<p>Un nombre à la puissance 3 est appelé son <b>cube</b> : si a est l'arête d'un cube, a × a × a est son volume.</p><div class="vis">${y2n4_pave(100,100,70,'a','a','a')}</div><div class="scroll"><table class="voc"><tr><th>a</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>a<sup>3</sup></th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1 000</td></tr></table></div>`,
   k:{y:'in',q:`Quel est le volume en cm³ d'un cube de 4 cm d'arête ?`,a:['64'],n:64,x:`4³ = 4 × 4 × 4 = 64 cm³.`}},
  {h:`Quatre propriétés`,b:`<div class="scroll"><table class="voc"><tr><th>Règle</th><th>Exemples</th></tr><tr><td>a<sup>1</sup> = a</td><td>5<sup>1</sup> = 5&nbsp;;<br>0<sup>1</sup> = 0</td></tr><tr><td>a<sup>0</sup> = 1 (a ≠ 0)</td><td>3<sup>0</sup> = 1&nbsp;;<br>7<sup>0</sup> = 1</td></tr><tr><td>0<sup>n</sup> = 0 (n ≠ 0)</td><td>0<sup>3</sup> = 0&nbsp;;<br>0<sup>7</sup> = 0</td></tr><tr><td>1<sup>n</sup> = 1</td><td>1<sup>3</sup> = 1&nbsp;;<br>1<sup>11</sup> = 1</td></tr></table></div><p>Pourquoi a<sup>0</sup> = 1 ? 4<sup>3</sup> = 64, 4<sup>2</sup> = 64 : 4 = 16, 4<sup>1</sup> = 16 : 4 = 4, et 4<sup>0</sup> = 4 : 4 = <b>1</b>.</p><div class="warn">0<sup>0</sup> n'a pas de sens ici : on ne peut pas diviser par zéro.</div>`,
   k:{y:'mcq',q:`Combien vaut 7 puissance 0 ?`,c:['1','0','7','70'],x:`Tout nombre non nul à la puissance 0 vaut 1.`}},
  {h:`Les priorités de calcul`,b:`<div class="key">1. Parenthèses&nbsp;;<br>2. <b>Exposants</b>&nbsp;;<br>3. Multiplications et divisions (de gauche à droite)&nbsp;;<br>4. Additions et soustractions</div><p>4 + 5 × 3<sup>3</sup> = 4 + 5 × 27 = 4 + 135 = <b>139</b> : la puissance passe avant la multiplication.</p><div class="trio"><div><small>Sans parenthèses</small><b>1 + 5<sup>3</sup> = 1 + 125 = 126</b></div><div><small>Avec parenthèses</small><b>(1 + 5)<sup>3</sup> = 6<sup>3</sup> = 216</b></div><div><small>Produit</small><b>2 × 5<sup>4</sup> = 2 × 625 = 1 250</b></div></div>`,
   k:{y:'in',q:`Calcule 2 + 3 × 2³.`,a:['26'],n:26,x:`2³ = 8 ; 3 × 8 = 24 ; 2 + 24 = 26.`}},
  {h:`Produit de deux puissances`,b:`<p>Une ville a 4 quartiers de 4 immeubles de 4 étages, avec 4 appartements par étage : 4<sup>4</sup> = 256 appartements. Chaque appartement a 4 chambres, avec une commode de 4 tiroirs contenant 4 paires de chaussettes : 4<sup>3</sup> = 64 paires.</p><p>Paires dans la ville : 4<sup>4</sup> × 4<sup>3</sup> = 4<sup>7</sup> = 16 384. Soit 32 768 chaussettes !</p><div class="key">a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>&nbsp;;<br>3<sup>2</sup> × 3<sup>3</sup> = (3 × 3) × (3 × 3 × 3) = 3<sup>5</sup></div>`,
   k:{y:'in',q:`5 puissance 4 × 5³ = 5 puissance n. Quelle est la valeur de n ?`,a:['7'],n:7,x:`On additionne les exposants : 4 + 3 = 7.`}},
  {h:`Puissance d'une puissance, d'un produit`,b:`<div class="key">(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>&nbsp;;<br>(3<sup>3</sup>)<sup>2</sup> = 3<sup>3</sup> × 3<sup>3</sup> = 3<sup>6</sup></div><div class="key">(a × b)<sup>m</sup> = a<sup>m</sup> × b<sup>m</sup>&nbsp;;<br>(7 × 4)<sup>5</sup> = 7<sup>5</sup> × 4<sup>5</sup></div><div class="warn">5 × a<sup>2</sup> = 5 × a × a, mais (5 × a)<sup>2</sup> = 5 × a × 5 × a = 25 × a<sup>2</sup>.</div>`,
   k:{y:'in',q:`(3²) puissance 4 = 3 puissance n. Quelle est la valeur de n ?`,a:['8'],n:8,x:`On multiplie les exposants : 2 × 4 = 8.`}},
  {h:`Quotients et puissances`,b:`<div class="key">a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup> (si m &gt; n)&nbsp;;<br>2<sup>5</sup> : 2<sup>2</sup> = 2<sup>3</sup> = 8</div><p>En effet, (2 × 2 × 2 × 2 × 2) : (2 × 2) : deux facteurs 2 se simplifient.</p><div class="key">(<span class="fr"><b>a</b><b>b</b></span>)<sup>n</sup> = a<sup>n</sup> : b<sup>n</sup>&nbsp;;<br>(${fx('[2/3]')})<sup>3</sup> = ${fx('[8/27]')}</div><p>On donne le résultat sous forme d'un entier ou d'une fraction irréductible.</p>`,
   k:{y:'in',q:`Calcule (2/5)² sous forme de fraction.`,a:['4/25'],h:`Écris par exemple 2/7`,x:`2² = 4 et 5² = 25 : 4/25.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Récitez ensemble les carrés jusqu'à 12<sup>2</sup> et les cubes jusqu'à 5<sup>3</sup>, comme une table.</li><li>Racontez la légende de l'échiquier et faites doubler les grains case après case.</li><li>Pour chaque puissance, faites d'abord écrire le produit en entier : 2<sup>4</sup> = 2 × 2 × 2 × 2.</li><li>Jouez aux chaussettes : inventez une ville de 3 rues de 3 immeubles…</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`512 = 2 puissance n. Quelle est la valeur de n ?`,a:['9'],n:9,x:`2, 4, 8, 16, 32, 64, 128, 256, 512 : c'est 2 puissance 9.`},
  {y:'in',q:`2 187 = 3 puissance n. Quelle est la valeur de n ?`,a:['7'],n:7,x:`3, 9, 27, 81, 243, 729, 2 187 : c'est 3 puissance 7.`},
  {y:'in',q:`1 = 3 puissance n. Quelle est la valeur de n ?`,a:['0'],n:0,x:`Tout nombre non nul à la puissance 0 vaut 1.`},
  {y:'in',q:`6 puissance 5 × 6³ = 6 puissance n. Quelle est la valeur de n ?`,a:['8'],n:8,x:`5 + 3 = 8.`},
  {y:'in',q:`7 puissance 5 × 7 puissance n = 7 puissance 15. Quelle est la valeur de n ?`,a:['10'],n:10,x:`5 + n = 15, donc n = 10.`},
  {y:'in',q:`3 puissance 5 × 3² × 3 puissance 6 = 3 puissance n. Quelle est la valeur de n ?`,a:['13'],n:13,x:`5 + 2 + 6 = 13.`},
  {y:'in',q:`Calcule (2 × 5) puissance 4.`,a:['10 000','10000'],n:10000,x:`2 × 5 = 10, et 10^4 = 10 000.`},
  {y:'in',q:`Calcule 2 × 5 puissance 4.`,a:['1 250','1250'],n:1250,x:`La puissance d'abord : 5^4 = 625, puis 2 × 625 = 1 250.`},
  {y:'in',q:`Calcule 18 × 18 × 18 × 18 × 0 × 18 × 18 × 18.`,a:['0'],n:0,x:`Un produit qui contient le facteur 0 vaut 0.`},
  {y:'mcq',q:`Comment écrire 4 × 4 × 4 × 4 × 4 avec une puissance ?`,c:['4 puissance 5','4 × 5','5 puissance 4','4 + 5'],x:`5 facteurs égaux à 4 : 4 puissance 5.`},
  {y:'tf',q:`2³ = 6.`,a:false,x:`2³ = 2 × 2 × 2 = 8. Le calcul 2 × 3 = 6 est le piège classique.`},
  {y:'pairs',q:`Associe chaque puissance à sa valeur.`,p:[['2³','8'],['3²','9'],['5²','25'],['3³','27'],['10³','1 000']],x:`On écrit le produit : 3³ = 3 × 3 × 3 = 27.`},
  {y:'sort',q:`Classe chaque puissance : vaut-elle 1 ou 0 ?`,cats:['Vaut 1','Vaut 0'],items:[['1 puissance 25',0],['9 puissance 0',0],['0 puissance 6',1],['0³',1]],x:`1 à n'importe quelle puissance vaut 1 ; un nombre non nul puissance 0 vaut 1 ; 0 puissance n (n ≠ 0) vaut 0.`},
  {y:'in',q:`Un village a 3 rues de 3 maisons ; chaque maison a 3 chambres de 3 lits. Combien de lits y a-t-il ?`,a:['81'],n:81,x:`3 × 3 × 3 × 3 = 3^4 = 81.`}
  ],
  pp:{d:['« Combien de fois répète-t-on le nombre ? C\'est l\'exposant. »','« Écris d\'abord le produit en entier, puis calcule. »'],p:['Calculer 5³ comme 5 × 3 = 15.','Calculer 2 × 5 puissance 4 comme (2 × 5) puissance 4, en oubliant la priorité de la puissance.']}},

 /* ---------------- 5. Puissances de 10 ---------------- */
 {id:'y2n4-5',t:'Puissances de 10',s:'Grands nombres, écriture scientifique',c:'#16b8c4',d:'#0f96a0',
  lesson:[
  {h:`Dix multiplié par lui-même`,b:`<p>100 = 10 × 10 : le 10 est répété 2 fois, on écrit 10<sup>2</sup> (et non 2 × 10). 1 000 = 10 × 10 × 10 = 10<sup>3</sup>.</p><div class="key">10<sup>n</sup> est le produit de n facteurs égaux à 10. L'exposant donne le <b>nombre de zéros</b> après le 1 : 10<sup>6</sup> = 1 000 000.</div><p>À retenir : 10<sup>0</sup> = 1 et 10<sup>1</sup> = 10. 10<sup>2</sup> se lit « 10 au carré », 10<sup>3</sup> « 10 au cube ».</p>`,
   k:{y:'in',q:`1 000 000 = 10 puissance n. Quelle est la valeur de n ?`,a:['6'],n:6,x:`1 suivi de 6 zéros : 10 puissance 6.`}},
  {h:`Les règles de calcul`,b:`<div class="key">10<sup>m</sup> × 10<sup>n</sup> = 10<sup>m+n</sup>&nbsp;;<br>10<sup>2</sup> × 10<sup>3</sup> = 10<sup>5</sup></div><div class="key">(10<sup>m</sup>)<sup>n</sup> = 10<sup>m×n</sup>&nbsp;;<br>(10<sup>3</sup>)<sup>2</sup> = 10<sup>3</sup> × 10<sup>3</sup> = 10<sup>6</sup></div><p>Ce sont les mêmes règles que pour toutes les puissances. Avec 10, on peut les vérifier en comptant les zéros : 100 × 1 000 = 100 000.</p>`,
   k:{y:'in',q:`10 puissance 6 × 10 puissance 4 = 10 puissance n. Quelle est la valeur de n ?`,a:['10'],n:10,x:`6 + 4 = 10.`}},
  {h:`Écriture décimale`,b:`<p>L'écriture décimale est l'écriture « normale » d'un nombre, avec ou sans virgule.</p><div class="key">Multiplier par 10<sup>n</sup>, c'est décaler la virgule de <b>n rangs vers la droite</b>, en complétant par des zéros.</div><p>1,35 × 10<sup>5</sup> : 1,35000 → <b>135 000</b>.</p><p>0,32 × 10<sup>3</sup> : 0,320 → <b>320</b>.</p>`,
   k:{y:'in',q:`Quelle est l'écriture décimale de 2,7 × 10 puissance 4 ?`,a:['27 000','27000'],n:27000,x:`On décale la virgule de 4 rangs vers la droite : 27 000.`}},
  {h:`Petits calculs`,b:`<p>A = 4 × 10<sup>3</sup> + 2 × 10<sup>2</sup> = 4 000 + 200 = <b>4 200</b> : avec une addition, on transforme chaque terme.</p><p>B = 4 × 10<sup>3</sup> × 2 × 10<sup>2</sup> = (4 × 2) × (10<sup>3</sup> × 10<sup>2</sup>) = 8 × 10<sup>5</sup> = <b>800 000</b> : avec seulement des multiplications, on regroupe les nombres d'un côté et les puissances de l'autre.</p><p>6,5 × 10<sup>3</sup> × 3 × 10<sup>2</sup> = 19,5 × 10<sup>5</sup> = 1 950 000.</p>`,
   k:{y:'in',q:`Calcule 3 × 10³ + 5 × 10².`,a:['3 500','3500'],n:3500,x:`3 000 + 500 = 3 500.`}},
  {h:`Décomposer avec les puissances de 10`,b:`<p>562 456 = 5 × 10<sup>5</sup> + 6 × 10<sup>4</sup> + 2 × 10<sup>3</sup> + 4 × 10<sup>2</sup> + 5 × 10 + 6.</p><div class="warn">Le nombre a 6 chiffres, mais le premier vaut 5 × 10<sup>5</sup> : 5 est le chiffre des centaines de mille.</div><p>Attention aux zéros, on ne les écrit pas :</p><p>800 054 = 8 × 10<sup>5</sup> + 5 × 10 + 4</p><p>964 000 = 9 × 10<sup>5</sup> + 6 × 10<sup>4</sup> + 4 × 10<sup>3</sup></p>`,
   k:{y:'mcq',q:`Quelle est la décomposition de 703 020 ?`,c:['7 × 10 puissance 5 + 3 × 10³ + 2 × 10','7 × 10 puissance 6 + 3 × 10 puissance 4 + 2 × 10²','7 × 10 puissance 5 + 3 × 10 puissance 4 + 2 × 10','7 + 3 + 2'],x:`7 centaines de mille, 3 unités de mille, 2 dizaines : 7 × 10^5 + 3 × 10³ + 2 × 10.`}},
  {h:`Kilo, méga, giga, téra`,b:`<div class="scroll"><table class="voc"><tr><th>Préfixe</th><th>Puissance</th><th>Nom</th></tr><tr><td>kilo (k)</td><td>10<sup>3</sup></td><td>mille</td></tr><tr><td>méga (M)</td><td>10<sup>6</sup></td><td>million</td></tr><tr><td>giga (G)</td><td>10<sup>9</sup></td><td>milliard</td></tr><tr><td>téra (T)</td><td>10<sup>12</sup></td><td>mille milliards</td></tr></table></div><p>1 kilogramme = 10<sup>3</sup> grammes. 1 gigaoctet = 10<sup>9</sup> octets = 1 000 000 000 octets.</p>`,
   k:{y:'mcq',q:`Combien d'octets y a-t-il dans 1 mégaoctet ?`,c:['1 000 000','1 000','1 000 000 000','100'],x:`Méga = 10 puissance 6 = un million.`}},
  {h:`Les très grands nombres`,b:`<p>En France (échelle « longue ») : 10<sup>6</sup> million, 10<sup>9</sup> milliard, 10<sup>12</sup> billion, 10<sup>15</sup> billiard, 10<sup>18</sup> trillion.</p><div class="warn">En anglais (échelle « courte »), « billion » veut dire 10<sup>9</sup>, notre milliard ! Attention aux articles traduits.</div><p>Le <b>gogol</b> vaut 10<sup>100</sup> : un 1 suivi de 100 zéros.</p><p>« Mille milliards de mille sabords » : 10<sup>3</sup> × 10<sup>9</sup> × 10<sup>3</sup> = <b>10<sup>15</sup></b>.</p>`,
   k:{y:'in',q:`Mille milliards = 10 puissance n. Quelle est la valeur de n ?`,a:['12'],n:12,x:`1 000 × 1 000 000 000 = 10³ × 10^9 = 10^12.`}},
  {h:`L'écriture scientifique`,b:`<div class="key">Écriture scientifique : a × 10<sup>n</sup>, où a a <b>un seul chiffre non nul avant la virgule</b> (1 ≤ a &lt; 10).</div><p>La lumière parcourt environ 3 × 10<sup>8</sup> m/s : c'est une écriture scientifique.</p><div class="scroll"><table class="voc"><tr><th>Nombre</th><th>Scientifique ?</th></tr><tr><td>3,45 × 10<sup>4</sup></td><td>oui</td></tr><tr><td>7,028 × 10<sup>5</sup></td><td>oui</td></tr><tr><td>11,3 × 10<sup>6</sup></td><td>non : deux chiffres avant la virgule</td></tr><tr><td>0,42 × 10<sup>6</sup></td><td>non : le chiffre avant la virgule est 0</td></tr></table></div>`,
   k:{y:'tf',q:`L'écriture 11,3 × 10 puissance 6 est une écriture scientifique.`,a:false,x:`Il y a deux chiffres avant la virgule. L'écriture scientifique est 1,13 × 10^7.`}},
  {h:`Passer à l'écriture scientifique`,b:`<p>On place la virgule après le premier chiffre non nul, et on compte de combien de rangs on l'a déplacée : c'est l'exposant.</p><div class="key">235,6487 = 2,356487 × 10<sup>2</sup> : virgule décalée de 2 rangs vers la gauche, nombre 100 fois plus petit, donc on multiplie par 10<sup>2</sup> = 100.</div><p>2 145,68 = 2,14568 × 10<sup>3</sup>&nbsp;;<br>475,2 = 4,752 × 10<sup>2</sup>&nbsp;;<br>3 400 000 000 = 3,4 × 10<sup>9</sup></p>`,
   k:{y:'in',q:`4 752 = 4,752 × 10 puissance n. Quelle est la valeur de n ?`,a:['3'],n:3,x:`La virgule recule de 3 rangs : 4 752 = 4,752 × 1 000.`}},
  {h:`Quand il y a déjà une puissance`,b:`<p>On procède en <b>2 temps</b>. Exemple : 645,3 × 10<sup>15</sup>.</p><ol><li>On transforme la partie décimale sans toucher à la puissance : 645,3 = 6,453 × 10<sup>2</sup>.</li><li>On regroupe les puissances : 6,453 × 10<sup>2</sup> × 10<sup>15</sup> = 6,453 × 10<sup>17</sup>.</li></ol><p>De même : 457,89 × 10<sup>6</sup> = 4,5789 × 10<sup>2</sup> × 10<sup>6</sup> = <b>4,5789 × 10<sup>8</sup></b>.</p>`,
   k:{y:'in',q:`38,2 × 10 puissance 5 = 3,82 × 10 puissance n. Quelle est la valeur de n ?`,a:['6'],n:6,x:`38,2 = 3,82 × 10, puis 10 × 10^5 = 10^6.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Cherchez des grands nombres dans l'actualité ou les sciences (distance Terre-Soleil, population mondiale) et écrivez-les avec une puissance de 10.</li><li>Regardez la capacité d'une clé USB ou d'un téléphone : que veulent dire Mo, Go, To ?</li><li>Faites « déplacer la virgule » avec le doigt sur un nombre écrit en grand.</li><li>Rappelez : un seul chiffre avant la virgule, et ce n'est jamais 0.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`10 000 = 10 puissance n. Quelle est la valeur de n ?`,a:['4'],n:4,x:`4 zéros après le 1.`},
  {y:'in',q:`1 000 000 000 = 10 puissance n. Quelle est la valeur de n ?`,a:['9'],n:9,x:`9 zéros : un milliard = 10^9.`},
  {y:'in',q:`(10³)² = 10 puissance n. Quelle est la valeur de n ?`,a:['6'],n:6,x:`3 × 2 = 6.`},
  {y:'in',q:`Quelle est l'écriture décimale de 6,5 × 10³ × 3 × 10² ?`,a:['1 950 000','1950000'],n:1950000,x:`6,5 × 3 = 19,5 et 10³ × 10² = 10^5 : 19,5 × 100 000 = 1 950 000.`},
  {y:'in',q:`Calcule 2 × 10² + 0,1 × 10³ + 4 × 10 puissance 5.`,a:['400 300','400300'],n:400300,x:`200 + 100 + 400 000 = 400 300.`},
  {y:'in',q:`Quelle est l'écriture décimale de 0,45 × 10 puissance 4 ?`,a:['4 500','4500'],n:4500,x:`On décale la virgule de 4 rangs vers la droite : 4 500.`},
  {y:'in',q:`52 000 000 = 5,2 × 10 puissance n. Quelle est la valeur de n ?`,a:['7'],n:7,x:`De 52 000 000 à 5,2, la virgule recule de 7 rangs.`},
  {y:'in',q:`37 584,37 = 3,758437 × 10 puissance n. Quelle est la valeur de n ?`,a:['4'],n:4,x:`La virgule recule de 4 rangs.`},
  {y:'in',q:`568 907 = 5,68907 × 10 puissance n. Quelle est la valeur de n ?`,a:['5'],n:5,x:`La virgule recule de 5 rangs.`},
  {y:'sort',q:`Classe chaque nombre : est-il écrit en écriture scientifique ou non ?`,cats:['Oui','Non'],items:[['3,45 × 10 puissance 4',0],['7,028 × 10 puissance 5',0],['8,28 × 10',0],['0,42 × 10 puissance 6',1],['25 × 10³',1]],x:`Il faut un seul chiffre avant la virgule, différent de 0.`},
  {y:'mcq',q:`Quelle est la décomposition de 964 000 ?`,c:['9 × 10 puissance 5 + 6 × 10 puissance 4 + 4 × 10³','9 × 10 puissance 6 + 6 × 10 puissance 5 + 4 × 10 puissance 4','9 × 10³ + 6 × 10² + 4 × 10','9 × 10 puissance 5 + 6 × 10 puissance 4 + 4'],x:`9 centaines de mille, 6 dizaines de mille, 4 unités de mille.`},
  {y:'pairs',q:`Associe chaque préfixe à sa puissance de 10.`,p:[['kilo','10³'],['méga','10 puissance 6'],['giga','10 puissance 9'],['téra','10 puissance 12']],x:`Chaque préfixe multiplie par 1 000 de plus que le précédent.`},
  {y:'tf',q:`10 puissance 0 = 0.`,a:false,x:`10 puissance 0 = 1, comme tout nombre non nul à la puissance 0.`},
  {y:'mcq',q:`Quelle est l'écriture scientifique de 645,3 × 10 puissance 15 ?`,c:['6,453 × 10 puissance 17','6,453 × 10 puissance 15','64,53 × 10 puissance 16','6,453 × 10 puissance 13'],x:`645,3 = 6,453 × 10², puis 10² × 10^15 = 10^17.`}
  ],
  pp:{d:['« Compte les rangs dont tu déplaces la virgule : c\'est l\'exposant. »','« Avant la virgule, un seul chiffre, et jamais 0. »'],p:['Écrire 10³ = 30 en confondant avec 10 × 3.','Prendre 0,42 × 10 puissance 6 ou 25 × 10³ pour des écritures scientifiques.']}},

 /* ---------------- 6. Racines carrées ---------------- */
 {id:'y2n4-6',t:'Racines carrées',s:'Le chemin inverse du carré',c:'#8b5cf6',d:'#6d3fd6',
  lesson:[
  {h:`Découvrir la racine carrée`,b:`<p>Un carré a une aire de 36 cm². Quelle est la longueur de son côté ? On cherche le nombre qui, multiplié par lui-même, donne 36 : c'est 6.</p><div class="vis">${y2n4_sq('?','36 cm²')}</div><div class="key">√36 = 6 car 6 × 6 = 36. Le signe √ s'appelle le <b>radical</b>.</div><p>La racine carrée est le <b>chemin inverse du carré</b> : elle « annule » le carré. √64 = 8 et √81 = 9.</p>`,
   k:{y:'in',q:`Combien vaut √81 ?`,a:['9'],n:9,x:`9 × 9 = 81.`}},
  {h:`Les carrés parfaits`,b:`<p>Un <b>carré parfait</b> est le carré d'un entier : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144…</p><div class="key">Le chiffre des unités d'un carré parfait ne peut être que <b>0, 1, 4, 5, 6 ou 9</b>.</div><p>Un nombre qui finit par 2, 3, 7 ou 8 n'est donc jamais un carré parfait : 2 548 n'en est pas un.</p>`,
   k:{y:'tf',q:`Le nombre 2 548 peut être un carré parfait.`,a:false,x:`Il se termine par 8 : un carré parfait ne finit jamais par 2, 3, 7 ou 8.`}},
  {h:`Les écarts entre carrés`,b:`<div class="scroll"><table class="voc"><tr><th>Carrés</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td></tr><tr><th>Écart</th><td></td><td>3</td><td>5</td><td>7</td><td>9</td><td>11</td><td>13</td></tr></table></div><p>L'écart entre deux carrés parfaits qui se suivent est un <b>nombre impair</b>, et cet écart augmente de 2 à chaque fois.</p><p>Pratique pour retrouver un carré oublié : après 144 vient 144 + 25 = 169 = 13<sup>2</sup>.</p>`,
   k:{y:'in',q:`Quel est le carré parfait qui suit 121 ?`,a:['144'],n:144,x:`121 = 11², le suivant est 12² = 144 (écart 23).`}},
  {h:`Racines de nombres décimaux`,b:`<p>On peut chercher la racine carrée d'un décimal. √6,76 = 2,6, car 2,6 × 2,6 = 6,76.</p><p>√0,25 = 0,5 car 0,5 × 0,5 = 0,25. √1,44 = 1,2.</p><div class="tip">${mascot()}<div>Sur la calculatrice, la touche √ est souvent une 2e fonction de la touche x². Faites toujours vérifier en remettant le résultat au carré.</div></div>`,
   k:{y:'in',q:`Combien vaut √0,49 ?`,a:['0,7'],n:0.7,x:`0,7 × 0,7 = 0,49.`}},
  {h:`Valeurs approchées`,b:`<p>Beaucoup de racines carrées n'ont pas de valeur décimale exacte. On en donne une <b>valeur approchée</b>, souvent au centième, avec le signe ≈.</p><div class="key">√2 ≈ 1,41&nbsp;;<br>√10 ≈ 3,16</div><p>Pour <b>encadrer</b> √10 sans calculatrice : 9 &lt; 10 &lt; 16, donc √9 &lt; √10 &lt; √16, soit <b>3 &lt; √10 &lt; 4</b>.</p>`,
   k:{y:'mcq',q:`Entre quels entiers se trouve √30 ?`,c:['5 et 6','4 et 5','6 et 7','15 et 16'],x:`25 < 30 < 36, donc 5 < √30 < 6.`}},
  {h:`Et les nombres négatifs ?`,b:`<p>Cherchons un nombre dont le carré vaut −5.</p><ul><li>Un nombre positif a un carré positif.</li><li>Un nombre négatif aussi : (−3) × (−3) = 9.</li></ul><div class="key">Un carré n'est jamais négatif : la racine carrée d'un nombre négatif <b>n'existe pas</b>.</div>`,
   k:{y:'tf',q:`La racine carrée de −9 est égale à −3.`,a:false,x:`(−3) × (−3) = 9, pas −9. √(−9) n'existe pas.`}},
  {h:`Racine d'un produit`,b:`<div class="key">√(a × b) = √a × √b</div><p>√(9 × 36) = √9 × √36 = 3 × 6 = <b>18</b>.</p><p>Cette propriété aide à calculer de tête : √400 = √(4 × 100) = 2 × 10 = 20.</p>`,
   k:{y:'in',q:`Combien vaut √(16 × 25) ?`,a:['20'],n:20,x:`√16 × √25 = 4 × 5 = 20.`}},
  {h:`Attention à l'addition`,b:`<div class="warn">Pas de propriété de ce genre pour l'addition ni pour la soustraction !</div><div class="trio"><div><small>Juste</small><b>√(9 + 16) = √25 = 5</b></div><div><small>Faux</small><b>√9 + √16 = 3 + 4 = 7</b></div><div><small>Conclusion</small><b>5 ≠ 7</b></div></div><p>On calcule d'abord ce qu'il y a sous le radical, puis on prend la racine.</p>`,
   k:{y:'mcq',q:`Combien vaut √(36 + 64) ?`,c:['10','14','100','48'],x:`36 + 64 = 100, et √100 = 10. Ce n'est pas 6 + 8 = 14.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Jouez au « nombre mystère » : « je pense à un nombre, multiplié par lui-même il donne 49 ».</li><li>Dessinez des carrés sur du papier quadrillé : 4, 9, 16 carreaux. Combien de carreaux de côté ?</li><li>Faites vérifier chaque racine en remettant au carré.</li><li>Encadrez des racines sans calculatrice : √50 est entre 7 et 8.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Combien vaut √64 ?`,a:['8'],n:8,x:`8 × 8 = 64.`},
  {y:'in',q:`Combien vaut √144 ?`,a:['12'],n:12,x:`12 × 12 = 144.`},
  {y:'in',q:`Combien vaut √1,21 ?`,a:['1,1'],n:1.1,x:`1,1 × 1,1 = 1,21.`},
  {y:'in',q:`Combien vaut √(4 × 81) ?`,a:['18'],n:18,x:`√4 × √81 = 2 × 9 = 18.`},
  {y:'in',q:`Combien vaut √(9 + 40) ?`,a:['7'],n:7,x:`9 + 40 = 49, et √49 = 7.`},
  {y:'tf',q:`√9 + √16 = √25.`,a:false,x:`√9 + √16 = 3 + 4 = 7, alors que √25 = 5.`},
  {y:'mcq',q:`Entre quels entiers se trouve √50 ?`,c:['7 et 8','6 et 7','8 et 9','25 et 26'],x:`49 < 50 < 64, donc 7 < √50 < 8.`},
  {y:'sort',q:`Classe chaque nombre : est-il un carré parfait ou non ?`,cats:['Carré parfait','Pas un carré parfait'],items:[['49',0],['100',0],['169',0],['50',1],['72',1],['200',1]],x:`49 = 7², 100 = 10², 169 = 13². 50, 72 et 200 ne sont le carré d'aucun entier.`},
  {y:'mcq',q:`Quelle est la valeur approchée au centième de √2 ?`,c:['1,41','1,73','1,21','2,82'],x:`1,41 × 1,41 = 1,988 1, très proche de 2.`},
  {y:'tf',q:`La racine carrée de −16 est −4.`,a:false,x:`(−4) × (−4) = 16. Un carré n'est jamais négatif : √(−16) n'existe pas.`},
  {y:'order',q:`Range ces nombres du plus petit au plus grand.`,items:['√10','3,5','√16','√20'],sep:'<',x:`√10 ≈ 3,16 ; √16 = 4 ; √20 ≈ 4,47.`},
  {y:'in',q:`Un carré a une aire de 49 cm². Quelle est la longueur de son côté en cm ?`,a:['7'],n:7,x:`√49 = 7 cm.`},
  {y:'pairs',q:`Associe chaque racine carrée à sa valeur.`,p:[['√25','5'],['√0,09','0,3'],['√400','20'],['√1','1']],x:`On vérifie en remettant au carré : 0,3 × 0,3 = 0,09 ; 20 × 20 = 400.`}
  ],
  pp:{d:['« Quel nombre multiplié par lui-même donne ce résultat ? »','« Vérifie toujours en remettant ta réponse au carré. »'],p:['Croire que √(9 + 16) = √9 + √16.','Penser que √0,4 = 0,2, alors que 0,2 × 0,2 = 0,04.']}},

 /* ---------------- 7. Nombres rationnels ---------------- */
 {id:'y2n4-7',t:'Nombres rationnels',s:'Classer les nombres : N, Z, D, Q, R',c:'#4a5bd4',d:'#3846b0',
  lesson:[
  {h:`Les familles de nombres`,b:`<div class="vis">${y2n4_sets()}</div><ul><li><b>N</b> : entiers naturels (0, 5, 12…).</li><li><b>Z</b> : entiers relatifs, positifs ou négatifs (−5, −12…).</li><li><b>D</b> : nombres décimaux (8,125 ; −0,4…).</li><li><b>Q</b> : nombres rationnels (${fx('[1/3]')}, ${fx('[2/7]')}…).</li><li><b>R</b> : nombres réels, qui contiennent aussi les irrationnels (π, √2).</li></ul>`,
   k:{y:'mcq',q:`Quel est le plus petit ensemble auquel appartient −5 ?`,c:['Z','N','D','Q'],x:`−5 est un entier négatif : il est dans Z, mais pas dans N.`}},
  {h:`Qu'est-ce qu'un nombre rationnel ?`,b:`<div class="key">Un nombre <b>rationnel</b> peut s'écrire sous forme d'une <b>fraction</b> de deux entiers (dénominateur non nul).</div><ul><li>${fx('[1/2]')} est déjà une fraction.</li><li>3 est un entier : 3 = ${fx('[3/1]')}.</li><li>0,75 est un décimal : 0,75 = ${fx('[75/100]')}.</li><li>0,333… s'écrit ${fx('[1/3]')} ; 0,121212… s'écrit ${fx('[4/33]')}.</li></ul><p>Tous ces nombres sont dans <b>Q</b>. Transformer une écriture « périodique » en fraction sera vu plus tard.</p>`,
   k:{y:'tf',q:`3 est un nombre rationnel.`,a:true,x:`3 = 3/1 : il s'écrit comme une fraction.`}},
  {h:`Des familles emboîtées`,b:`<div class="key">N ⊂ Z ⊂ D ⊂ Q ⊂ R</div><p>Le signe ⊂ se lit « est inclus dans ». Tout entier naturel est un entier relatif, tout entier relatif est un décimal (5 = 5,0), tout décimal est un rationnel.</p><div class="warn">L'inverse est faux : 8,125 est un décimal mais pas un entier ; ${fx('[1/3]')} est un rationnel mais pas un décimal.</div>`,
   k:{y:'tf',q:`Tout nombre décimal est un nombre entier.`,a:false,x:`8,125 est décimal mais pas entier. C'est l'inverse qui est vrai : tout entier est décimal.`}},
  {h:`Les rationnels décimaux`,b:`<p>Un nombre est <b>décimal</b> s'il s'écrit avec une <b>fraction décimale</b> (dénominateur 10, 100, 1 000…). Son écriture décimale a un nombre <b>limité</b> de chiffres après la virgule.</p><div class="scroll"><table class="voc"><tr><th>Fraction</th><th>Fraction décimale</th><th>Écriture décimale</th></tr><tr><td>${fx('[2/5]')}</td><td>${fx('[4/10]')}</td><td>0,4</td></tr><tr><td>${fx('[13/2]')}</td><td>${fx('[65/10]')}</td><td>6,5</td></tr><tr><td>${fx('[14/25]')}</td><td>${fx('[56/100]')}</td><td>0,56</td></tr><tr><td>${fx('[9/3]')}</td><td>${fx('[3/1]')}</td><td>3</td></tr></table></div>`,
   k:{y:'in',q:`7/20 = ?/100. Quel est le numérateur manquant ?`,a:['35'],n:35,x:`20 × 5 = 100, donc 7 × 5 = 35 : 7/20 = 35/100.`}},
  {h:`Reconnaître une fraction décimale`,b:`<p>Une puissance de 10 a autant de facteurs 2 que de facteurs 5 :</p><p>10 = 2 × 5&nbsp;;<br>100 = 2<sup>2</sup> × 5<sup>2</sup>&nbsp;;<br>1 000 = 2<sup>3</sup> × 5<sup>3</sup>&nbsp;;<br>1 000 000 000 = 2<sup>9</sup> × 5<sup>9</sup></p><div class="key">Une fraction <b>irréductible</b> est décimale si son dénominateur ne contient <b>que des facteurs 2 et/ou 5</b>.</div><p>${fx('[3/8]')} : 8 = 2<sup>3</sup>, décimale. ${fx('[5/6]')} : 6 = 2 × 3, pas décimale.</p><div class="warn">Simplifiez d'abord ! ${fx('[21/30]')} = ${fx('[7/10]')} est décimale, malgré le 3 de 30.</div>`,
   k:{y:'sort',q:`Classe chaque fraction : est-elle décimale ou non ?`,cats:['Décimale','Pas décimale'],items:[['3/8',0],['7/40',0],['5/6',1],['2/7',1]],x:`8 = 2³ et 40 = 2³ × 5 : seulement des 2 et des 5. 6 contient 3, et 7 est premier.`}},
  {h:`Transformer en fraction décimale`,b:`<p>On multiplie numérateur et dénominateur par le même nombre pour avoir autant de 2 que de 5 au dénominateur.</p><p>${fx('[3/4]')} : 4 = 2<sup>2</sup>, on multiplie par 5<sup>2</sup> = 25 → ${fx('[75/100]')} = 0,75.</p><p>${fx('[3/8]')} : 8 = 2<sup>3</sup>, on multiplie par 5<sup>3</sup> = 125 → ${fx('[375/1000]')} = 0,375.</p><p>${fx('[7/50]')} : 50 = 2 × 5<sup>2</sup>, on multiplie par 2 → ${fx('[14/100]')} = 0,14.</p><p>${fx('[6/15]')} : on simplifie d'abord, ${fx('[2/5]')} = ${fx('[4/10]')} = 0,4.</p>`,
   k:{y:'in',q:`3/25 = ?/100. Quel est le numérateur manquant ?`,a:['12'],n:12,x:`25 × 4 = 100, donc 3 × 4 = 12.`}},
  {h:`Les rationnels non décimaux`,b:`<p>${fx('[1/3]')}, ${fx('[5/6]')}, ${fx('[3/7]')} ne peuvent pas s'écrire avec une fraction décimale. Leur écriture décimale est <b>illimitée mais périodique</b> : une même suite de chiffres, la <b>période</b>, se répète sans fin.</p><div class="key">${fx('[1/3]')} = 0,333…&nbsp;;<br>${fx('[5/6]')} = 0,8333…&nbsp;;<br>${fx('[3/7]')} = 0,428571 428571…</div><p>Ils sont dans Q, mais pas dans D.</p>`,
   k:{y:'mcq',q:`Quelle est la période de 0,272727… ?`,c:['27','2','7','272'],x:`Le bloc 27 se répète sans fin.`}},
  {h:`Irrationnels et réels`,b:`<p>Certains nombres ne s'écrivent <b>pas</b> sous forme de fraction : leurs chiffres après la virgule continuent sans fin et sans période. Ce sont les <b>irrationnels</b>, notés ici Q'.</p><div class="key">π ≈ 3,14159…&nbsp;;<br>√2 ≈ 1,41421…</div><p>Rationnels et irrationnels forment ensemble les <b>nombres réels</b> : Q ∪ Q' = R.</p>`,
   k:{y:'tf',q:`π est un nombre rationnel.`,a:false,x:`π ne peut pas s'écrire comme une fraction d'entiers : c'est un irrationnel.`}},
  {h:`Trouver le plus petit ensemble`,b:`<p>On se pose les questions dans l'ordre : est-ce un entier positif ? un entier ? un décimal ? une fraction ?</p><div class="scroll"><table class="voc"><tr><th>Nombre</th><th>Plus petit ensemble</th></tr><tr><td>√16 = 4</td><td>N</td></tr><tr><td>−4</td><td>Z</td></tr><tr><td>1,5 et −7,01</td><td>D</td></tr><tr><td>${fx('[3/8]')} = 0,375</td><td>D</td></tr><tr><td>0,333… et ${fx('[5/3]')}</td><td>Q</td></tr><tr><td>2π</td><td>Q' (irrationnels)</td></tr></table></div><div class="tip">${mascot()}<div>Calculez d'abord ce qui peut l'être : √16 cache un entier !</div></div>`,
   k:{y:'mcq',q:`Quel est le plus petit ensemble auquel appartient 7/4 ?`,c:['D','Q','Z','N'],x:`7/4 = 1,75 : c'est un décimal, donc le plus petit ensemble est D.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Dessinez ensemble les « boîtes » N, Z, D, Q et rangez-y des nombres pris dans la vie : une température de −3 °C, un prix de 2,49 €, un tiers de gâteau.</li><li>Faites diviser à la main 1 par 3, puis 3 par 7 : on voit la période apparaître.</li><li>Pour chaque fraction, demandez : « peut-on la simplifier ? Le dénominateur n'a-t-il que des 2 et des 5 ? »</li></ul>`}
  ],
  quiz:[
  {y:'sort',q:`Classe chaque nombre dans le plus petit ensemble auquel il appartient.`,cats:['N','Z','D','Q'],items:[['0',0],['−4',1],['−7,01',2],['3/8',2],['0,333…',3],['√16',0]],x:`√16 = 4 est un entier naturel ; 3/8 = 0,375 est décimal ; 0,333… = 1/3 est rationnel non décimal.`},
  {y:'mcq',q:`Quel est le plus petit ensemble auquel appartient 2π ?`,c:['Les irrationnels Q\'','Q','D','N'],x:`π est irrationnel, et le double d'un irrationnel l'est aussi.`},
  {y:'mcq',q:`Quel est le plus petit ensemble auquel appartient −73/2 ?`,c:['D','Z','N','Les irrationnels Q\''],x:`−73/2 = −36,5 : c'est un décimal.`},
  {y:'in',q:`13/2 = ?/10. Quel est le numérateur manquant ?`,a:['65'],n:65,x:`2 × 5 = 10, donc 13 × 5 = 65.`},
  {y:'in',q:`3/8 = ?/1 000. Quel est le numérateur manquant ?`,a:['375'],n:375,x:`8 × 125 = 1 000, donc 3 × 125 = 375.`},
  {y:'in',q:`Quelle est l'écriture décimale de 2/5 ?`,a:['0,4'],n:0.4,x:`2/5 = 4/10 = 0,4.`},
  {y:'tf',q:`1/3 est un nombre décimal.`,a:false,x:`1/3 = 0,333… : écriture illimitée, donc rationnel mais pas décimal.`},
  {y:'tf',q:`Tout entier naturel est un nombre rationnel.`,a:true,x:`N ⊂ Z ⊂ D ⊂ Q : par exemple 5 = 5/1.`},
  {y:'mcq',q:`Laquelle de ces fractions est décimale ?`,c:['9/12','1/3','5/6','2/9'],x:`9/12 = 3/4 : le dénominateur 4 = 2², donc 3/4 = 0,75.`},
  {y:'in',q:`1 000 000 = 2 puissance n × 5 puissance n. Quelle est la valeur de n ?`,a:['6'],n:6,x:`10^6 = (2 × 5)^6 = 2^6 × 5^6.`},
  {y:'mcq',q:`Quelle fraction est égale à 0,121212… ?`,c:['4/33','12/100','1/12','121/1 000'],x:`4 : 33 = 0,121212… Les autres donnent 0,12 ; 0,0833… et 0,121.`},
  {y:'order',q:`Range ces nombres du plus petit au plus grand.`,items:['−4','−3,5','0','1/3','1,5'],sep:'<',x:`−4 < −3,5 car −4 est plus loin de 0 ; 1/3 ≈ 0,33.`},
  {y:'pairs',q:`Associe chaque lettre à sa famille de nombres.`,p:[['N','entiers naturels'],['Z','entiers relatifs'],['D','nombres décimaux'],['Q','nombres rationnels']],x:`Ces ensembles sont emboîtés : N ⊂ Z ⊂ D ⊂ Q.`},
  {y:'tf',q:`L'écriture décimale de 3/7 s'arrête après quelques chiffres.`,a:false,x:`3/7 = 0,428571 428571… : elle est illimitée et périodique.`}
  ],
  pp:{d:['« Peut-on l\'écrire comme une fraction d\'entiers ? Alors c\'est un rationnel. »','« Simplifie d\'abord la fraction, puis regarde son dénominateur. »'],p:['Croire que 9/3 n\'est pas un entier parce qu\'il est écrit en fraction.','Penser qu\'une écriture décimale sans fin est forcément irrationnelle, alors que 0,333… = 1/3.']}}
 ],
 skills:[
  ['Grandeurs composées',[['Calculer une aire, un volume ou une énergie électrique','y2n4-1'],['Calculer une vitesse, une durée, un débit ou une densité','y2n4-2'],['Reconnaître une situation proportionnelle ou inversement proportionnelle',['y2n4-1','y2n4-2']]]],
  ['Échelles',[['Passer du plan à la réalité, et inversement','y2n4-3'],['Calculer et comparer des échelles','y2n4-3']]],
  ['Puissances et racines',[['Calculer une puissance et utiliser ses règles','y2n4-4'],['Écrire un nombre avec une puissance de 10 ou en écriture scientifique','y2n4-5'],['Trouver ou encadrer une racine carrée','y2n4-6']]],
  ['Familles de nombres',[['Reconnaître et écrire une fraction décimale','y2n4-7'],['Classer un nombre dans N, Z, D, Q ou parmi les irrationnels','y2n4-7']]]
 ],
 bilan:[
  {l:'y2n4-1',y:'in',q:`Une bouilloire de 2 200 W fonctionne 6 min par jour. Combien de Wh consomme-t-elle par jour ?`,a:['220'],n:220,x:`6 min = 0,1 h. 2 200 × 0,1 = 220 Wh.`},
  {l:'y2n4-1',y:'in',q:`Un chauffe-eau de 3 000 W fonctionne 2 h par jour pendant 30 jours. Combien de kWh consomme-t-il ?`,a:['180'],n:180,x:`3 000 × 2 = 6 000 Wh par jour ; × 30 = 180 000 Wh = 180 kWh.`},
  {l:'y2n4-1',y:'in',q:`Un aquarium mesure 60 cm de long, 30 cm de large et 40 cm de haut. Quel est son volume en litres ?`,a:['72'],n:72,x:`60 × 30 × 40 = 72 000 cm³ = 72 dm³ = 72 L.`},
  {l:'y2n4-1',y:'in',q:`Une terrasse rectangulaire de 48 m² a une largeur de 4 m. Quelle est sa longueur en m ?`,a:['12'],n:12,x:`48 : 4 = 12 m.`},
  {l:'y2n4-1',y:'tf',q:`Le volume d'un cube est proportionnel à la longueur de son arête.`,a:false,x:`Arête 1 : volume 1 ; arête 2 : volume 8. On ne multiplie pas par le même nombre.`},
  {l:'y2n4-2',y:'in',q:`Un train parcourt 420 km en 3 h 30 min. Quelle est sa vitesse moyenne en km/h ?`,a:['120'],n:120,x:`3 h 30 = 3,5 h ; 420 : 3,5 = 120 km/h.`},
  {l:'y2n4-2',y:'in',q:`Combien font 108 km/h en m/s ?`,a:['30'],n:30,x:`108 : 3,6 = 30 m/s.`},
  {l:'y2n4-2',y:'mcq',q:`Une randonneuse marche 18 km à 4 km/h. Combien de temps marche-t-elle ?`,c:['4 h 30 min','4 h 50 min','72 h','4 h 18 min'],x:`18 : 4 = 4,5 h = 4 h 30 min.`},
  {l:'y2n4-2',y:'in',q:`Un robinet débite 12 L/min. Combien de litres coulent en 1 h 15 min ?`,a:['900'],n:900,x:`1 h 15 = 75 min ; 75 × 12 = 900 L.`},
  {l:'y2n4-2',y:'in',q:`Un village de 2 400 habitants s'étend sur 16 km². Quelle est sa densité en hab/km² ?`,a:['150'],n:150,x:`2 400 : 16 = 150 hab/km².`},
  {l:'y2n4-2',y:'mcq',q:`Laquelle de ces situations est inversement proportionnelle ?`,c:['La vitesse et la durée pour parcourir 50 km','La distance et la durée à 50 km/h','Le prix et le nombre de croissants à 1,20 € pièce','L\'énergie consommée et la durée d\'utilisation d\'une lampe'],x:`Pour une distance fixe, vitesse × durée = 50 km reste constant.`},
  {l:'y2n4-3',y:'in',q:`Sur une carte, 1 200 m sont représentés par 3 cm. L'échelle s'écrit 1/n. Quelle est la valeur de n ?`,a:['40 000','40000'],n:40000,x:`1 200 m = 120 000 cm ; 3/120 000 = 1/40 000.`},
  {l:'y2n4-3',y:'in',q:`Sur une carte à 1/40 000, deux villes sont distantes de 6 km. Quelle est leur distance sur la carte en cm ?`,a:['15'],n:15,x:`6 km = 600 000 cm ; 600 000 : 40 000 = 15 cm.`},
  {l:'y2n4-3',y:'in',q:`Sur une carte à 1/200 000, on mesure 7,5 cm. Quelle distance réelle cela représente-t-il en km ?`,a:['15'],n:15,x:`7,5 × 200 000 = 1 500 000 cm = 15 km.`},
  {l:'y2n4-3',y:'mcq',q:`Un insecte de 4 mm est dessiné avec une longueur de 6 cm. Quelle est l'échelle du dessin ?`,c:['15, un agrandissement','1/15, une réduction','24, un agrandissement','1,5, un agrandissement'],x:`6 cm = 60 mm ; 60 : 4 = 15. Le dessin est plus grand : agrandissement.`},
  {l:'y2n4-4',y:'in',q:`Combien vaut 2 puissance 6 ?`,a:['64'],n:64,x:`2 × 2 × 2 × 2 × 2 × 2 = 64.`},
  {l:'y2n4-4',y:'in',q:`Calcule 5 + 2 × 4².`,a:['37'],n:37,x:`4² = 16 ; 2 × 16 = 32 ; 5 + 32 = 37.`},
  {l:'y2n4-4',y:'in',q:`2³ × 2 puissance 5 = 2 puissance n. Quelle est la valeur de n ?`,a:['8'],n:8,x:`3 + 5 = 8.`},
  {l:'y2n4-4',y:'tf',q:`8 puissance 0 vaut 1.`,a:true,x:`Tout nombre non nul à la puissance 0 vaut 1.`},
  {l:'y2n4-4',y:'order',q:`Range ces puissances de la plus petite à la plus grande.`,items:['2³','3²','10²','5³'],sep:'<',x:`2³ = 8 ; 3² = 9 ; 10² = 100 ; 5³ = 125.`},
  {l:'y2n4-5',y:'in',q:`2 700 000 000 = 2,7 × 10 puissance n. Quelle est la valeur de n ?`,a:['9'],n:9,x:`La virgule recule de 9 rangs : 2,7 milliards = 2,7 × 10^9.`},
  {l:'y2n4-5',y:'in',q:`Quelle est l'écriture décimale de 4,06 × 10³ ?`,a:['4 060','4060'],n:4060,x:`On décale la virgule de 3 rangs vers la droite : 4 060.`},
  {l:'y2n4-5',y:'mcq',q:`Quelle est l'écriture scientifique de 82,5 × 10 puissance 4 ?`,c:['8,25 × 10 puissance 5','8,25 × 10³','825 × 10³','0,825 × 10 puissance 6'],x:`82,5 = 8,25 × 10, puis 10 × 10^4 = 10^5.`},
  {l:'y2n4-6',y:'in',q:`Combien vaut √196 ?`,a:['14'],n:14,x:`14 × 14 = 196.`},
  {l:'y2n4-6',y:'in',q:`Combien vaut √(9 × 49) ?`,a:['21'],n:21,x:`√9 × √49 = 3 × 7 = 21.`},
  {l:'y2n4-7',y:'mcq',q:`Quel est le plus petit ensemble auquel appartient −12 ?`,c:['Z','N','D','Les irrationnels Q\''],x:`−12 est un entier négatif : Z.`},
  {l:'y2n4-7',y:'in',q:`9/20 = ?/100. Quel est le numérateur manquant ?`,a:['45'],n:45,x:`20 × 5 = 100, donc 9 × 5 = 45.`},
  {l:'y2n4-7',y:'tf',q:`√2 est un nombre rationnel.`,a:false,x:`√2 ≈ 1,41421… ne s'écrit pas comme une fraction d'entiers : c'est un irrationnel.`},
  {l:'y2n4-7',y:'sort',q:`Trie ces fractions selon qu'elles sont décimales ou non.`,cats:['Décimale','Pas décimale'],items:[['7/25',0],['3/40',0],['4/9',1],['1/6',1]],x:`25 = 5² et 40 = 2³ × 5 : décimales. 9 = 3² et 6 = 2 × 3 contiennent un 3.`},
  {l:'y2n4-1',y:'in',q:`Une lampe de 60 W reste allumée pendant 5 h. Combien de Wh consomme-t-elle ?`,a:['300'],n:300,x:`60 × 5 = 300 Wh, soit 0,3 kWh.`},
  {l:'y2n4-3',y:'in',q:`Sur une carte à 1/25 000, deux fermes sont à 8 cm l'une de l'autre. Quelle est la distance réelle en km ?`,a:['2'],n:2,x:`8 × 25 000 = 200 000 cm = 2 000 m = 2 km.`},
  {l:'y2n4-3',y:'tf',q:`Une échelle de 1/500 indique une réduction.`,a:true,x:`1 cm sur le plan représente 500 cm en réalité : le plan est plus petit que la réalité.`},
  {l:'y2n4-4',y:'in',q:`Combien vaut 3 puissance 5 ?`,a:['243'],n:243,x:`3 × 3 × 3 × 3 × 3 = 9 × 9 × 3 = 243.`},
  {l:'y2n4-5',y:'in',q:`100 000 = 10 puissance n. Quelle est la valeur de n ?`,a:['5'],n:5,x:`100 000 s'écrit avec un 1 suivi de 5 zéros : 10 puissance 5.`},
  {l:'y2n4-5',y:'in',q:`10 puissance 7 × 10² = 10 puissance n. Quelle est la valeur de n ?`,a:['9'],n:9,x:`On additionne les exposants : 7 + 2 = 9.`},
  {l:'y2n4-5',y:'mcq',q:`Combien d'octets y a-t-il dans 1 gigaoctet ?`,c:['10 puissance 9','10 puissance 6','10³','10 puissance 12'],x:`Giga signifie un milliard : 1 Go = 10 puissance 9 octets.`},
  {l:'y2n4-6',y:'in',q:`Combien vaut √169 ?`,a:['13'],n:13,x:`13 × 13 = 169.`},
  {l:'y2n4-6',y:'in',q:`Combien vaut √0,64 ?`,a:['0,8'],n:0.8,x:`0,8 × 0,8 = 0,64.`},
  {l:'y2n4-6',y:'mcq',q:`Entre quels entiers se trouve √70 ?`,c:['8 et 9','7 et 8','9 et 10','35 et 36'],x:`64 < 70 < 81, donc 8 < √70 < 9.`},
  {l:'y2n4-6',y:'in',q:`Un carré a une aire de 121 m². Quelle est la longueur de son côté en m ?`,a:['11'],n:11,x:`11 × 11 = 121, donc le côté mesure √121 = 11 m.`},
  {l:'y2n4-7',y:'mcq',q:`Quel est le plus petit ensemble auquel appartient 5/6 ?`,c:['Q','D','Z','N'],x:`5/6 = 0,8333… : son écriture décimale ne s'arrête pas, ce n'est pas un décimal. C'est un rationnel : Q.`},
  {l:'y2n4-7',y:'tf',q:`2/3 est un nombre rationnel.`,a:true,x:`2/3 est un quotient de deux entiers : c'est un rationnel (non décimal).`}
 ]
});
