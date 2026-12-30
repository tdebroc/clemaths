/* ---------- petits outils ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fx=s=>String(s).replace(/\[([\d ,?]+)\/([\d ?]+)\]/g,(m,a,b)=>'<span class="fr"><b>'+a.trim()+'</b><b>'+b.trim()+'</b></span>');
const fq=s=>fx(esc(s).replace(/(\d[\d ,]*|\?)\/(\d[\d ]*|\?)/g,'[$1/$2]'));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().replace(/[\s\u00a0\u202f]/g,'').replace(/\./g,',').replace(/[×*]/g,'x').replace(/[’']/g,"'");
const day=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;


/* ---------- dessins ---------- */
const sp=()=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const I={
 star:(on)=>'<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" fill="'+(on?'#ffc531':'#e4e7f2')+'" stroke="'+(on?'#e09a00':'#cdd1df')+'" stroke-width="1.5" stroke-linejoin="round"/>'+(on?'<path d="M9 8.5l1.4-2.6" stroke="#fff3c4" stroke-width="1.6" stroke-linecap="round"/>':'')+'</svg>',
 pts:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc531" stroke="#e09a00" stroke-width="1.6"/><path d="M12 6.3l1.7 3.6 3.9.5-2.9 2.6.8 3.9L12 15l-3.5 1.9.8-3.9-2.9-2.6 3.9-.5z" fill="#fff6d6"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="#e6e9fb"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 15l2.3 2.2 4.7-4.4" stroke-width="2.4"/></svg>',
 spark:'<svg viewBox="0 0 24 24"><path d="M10 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffc531" stroke="#e09a00" stroke-width="1.2" stroke-linejoin="round"/><path d="M19 13l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#ff8a3d"/></svg>',
 logo:'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="13" fill="#4a5bd4"/><circle cx="17" cy="24" r="7.5" fill="none" stroke="#ffc531" stroke-width="5"/><path d="M24.5 24H40M34 24v7M39.5 24v5" stroke="#ffc531" stroke-width="5" stroke-linecap="round"/></svg>',
 key:'<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="5" fill="none" stroke="#e09a00" stroke-width="3"/><path d="M13 12h9M18.5 12v4M21.5 12v3" stroke="#e09a00" stroke-width="3" stroke-linecap="round"/></svg>',
 gDaily:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="10" fill="#ff8a3d"/><rect x="11" y="14" width="26" height="22" rx="4" fill="#fff"/><path d="M11 20h26M17 10v7M31 10v7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M24 23l1.8 3.7 4 .5-3 2.8.8 4-3.6-2-3.6 2 .8-4-3-2.8 4-.5z" fill="#ff8a3d"/></svg>',
 gDojo:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="10" fill="#4a5bd4"/><rect x="8" y="19" width="32" height="7" rx="2" fill="#fff"/><path d="M22 25l-5 11h5l2-6 2 6h5l-5-11z" fill="#fff"/><rect x="20" y="16" width="8" height="12" rx="3" fill="#ffc531"/></svg>',
 gChrono:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="10" fill="#8b5cf6"/><circle cx="24" cy="27" r="11" fill="#fff"/><path d="M24 27v-6M24 27l4 3" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round"/><path d="M20 11h8M24 11v5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
 gChest:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="10" fill="#a0522d"/><path d="M10 22a14 8 0 0 1 28 0v14H10z" fill="#ffc531"/><path d="M10 24h28" stroke="#a0522d" stroke-width="3"/><rect x="21" y="21" width="6" height="8" rx="2" fill="#a0522d"/></svg>',
 gMedal:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="10" fill="#2bb673"/><path d="M17 8h6l3 10h-6zM31 8h-6l-3 10h6z" fill="#fff"/><circle cx="24" cy="29" r="10" fill="#ffc531" stroke="#fff" stroke-width="2.5"/><path d="M24 24l1.6 3.3 3.6.4-2.7 2.5.7 3.6-3.2-1.8-3.2 1.8.7-3.6-2.7-2.5 3.6-.4z" fill="#fff"/></svg>',
 phone:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="11" fill="#4a5bd4"/><rect x="15" y="9" width="18" height="30" rx="4" fill="#fff"/><rect x="21" y="34" width="6" height="2" rx="1" fill="#4a5bd4"/><path d="M24 15v11m-4.5-4.5L24 26l4.5-4.5" stroke="#ffc531" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',
 addhome:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M6 13l6 6 6-6"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13.5 2L4 13.5h6.5L9.5 22 20 9.5h-6.6z" fill="#ffc531" stroke="#e09a00" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 son:sp(),
 mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
 book:'<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="32" rx="6" fill="#4a5bd4"/><path d="M24 12v26" stroke="#fff" stroke-width="3"/><path d="M11 15h9M11 21h9M28 15h9M28 21h9M28 27h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
 pencil:'<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#2bb673"/><path d="M15 33l2-7 13-13 5 5-13 13z" fill="#fff"/><path d="M15 33l7-2-5-5z" fill="#ffd166"/></svg>',
 list:'<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#ff8a3d"/><path d="M14 17l3 3 5-6M14 29l3 3 5-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 18h9M26 30h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
 trophy:'<svg viewBox="0 0 48 48" fill="none"><path d="M15 8h18v10a9 9 0 0 1-18 0z" fill="#fff"/><path d="M15 11H9a5 5 0 0 0 6 7M33 11h6a5 5 0 0 1-6 7" stroke="#fff" stroke-width="3"/><path d="M24 27v7M17 38h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
 redo:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#ff8a3d"/><path d="M33 20a10 10 0 1 0 1 8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M34 12v9h-9" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
// Mascotte « Zéro » : un zéro tout rond et souriant
let MB=null; // ceinture portée par la mascotte
const mascot=(mood)=>{
 const mouth=mood==='sad'?'<path d="M40 70q10-7 20 0" stroke="#22284a" stroke-width="4" fill="none" stroke-linecap="round"/>'
  :mood==='wow'?'<ellipse cx="50" cy="69" rx="7" ry="8" fill="#22284a"/><ellipse cx="50" cy="72" rx="4" ry="3" fill="#ff7a9a"/>'
  :'<path d="M38 64q12 12 24 0" stroke="#22284a" stroke-width="4" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>';
 return '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="95" rx="26" ry="4" fill="#22284a" opacity=".12"/>'+
 '<ellipse cx="50" cy="50" rx="34" ry="42" fill="#ff8a3d"/><ellipse cx="50" cy="50" rx="34" ry="42" fill="none" stroke="#e0661c" stroke-width="3"/>'+
 '<ellipse cx="44" cy="30" rx="12" ry="7" fill="#ffb27a" transform="rotate(-20 44 30)"/>'+
 '<ellipse cx="50" cy="56" rx="17" ry="24" fill="#fff4ea"/>'+
 '<g class="eyes"><circle cx="42" cy="49" r="6" fill="#22284a"/><circle cx="58" cy="49" r="6" fill="#22284a"/><circle cx="44" cy="47" r="2" fill="#fff"/><circle cx="60" cy="47" r="2" fill="#fff"/></g>'+
 (MB?'<rect x="25" y="77" width="50" height="7" rx="2" fill="'+MB.c+'" stroke="'+MB.k+'" stroke-width="1.6"/><path d="M48 84l-4 9h4l2-5 2 5h4l-4-9z" fill="'+MB.c+'" stroke="'+MB.k+'" stroke-width="1.4"/><rect x="45" y="75" width="10" height="11" rx="3" fill="'+MB.c+'" stroke="'+MB.k+'" stroke-width="1.6"/>':'')+'<circle cx="34" cy="60" r="4" fill="#ff9fb5" opacity=".8"/><circle cx="66" cy="60" r="4" fill="#ff9fb5" opacity=".8"/>'+mouth+
 (mood==='wow'?'<path d="M12 22l4 6M88 22l-4 6M50 2v7" stroke="#ffc531" stroke-width="4" stroke-linecap="round"/>':'')+'</svg>'};

const pie=(n,d,col='#4a5bd4',size=110)=>{let out='',k=n,units=Math.max(1,Math.ceil(n/d));
 for(let u=0;u<units;u++){const take=Math.min(d,Math.max(0,k));k-=d;let s='<svg width="'+size+'" height="'+size+'" viewBox="-52 -52 104 104">';
  for(let i=0;i<d;i++){const a0=(i/d)*2*Math.PI-Math.PI/2,a1=((i+1)/d)*2*Math.PI-Math.PI/2;
   const p=d===1?'<circle r="48"':'<path d="M0 0L'+(48*Math.cos(a0)).toFixed(2)+' '+(48*Math.sin(a0)).toFixed(2)+'A48 48 0 '+(a1-a0>Math.PI?1:0)+' 1 '+(48*Math.cos(a1)).toFixed(2)+' '+(48*Math.sin(a1)).toFixed(2)+'Z"';
   s+=p+' fill="'+(i<take?col:'#fff')+'" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>'}
  out+=s+'</svg>'}return out};
const rect=(n,d,cols,col='#2bb673',cell=34)=>{const rows=Math.ceil(d/cols);let s='<svg width="'+(cols*cell+6)+'" height="'+(rows*cell+6)+'" viewBox="-3 -3 '+(cols*cell+6)+' '+(rows*cell+6)+'">';
 for(let i=0;i<d;i++)s+='<rect x="'+(i%cols)*cell+'" y="'+Math.floor(i/cols)*cell+'" width="'+cell+'" height="'+cell+'" fill="'+(i<n?col:'#fff')+'" stroke="#22284a" stroke-width="2.5"/>';return s+'</svg>'};
const grid100=(k,col='#ff5fa2')=>{let s='<svg width="190" height="190" viewBox="-2 -2 204 204">';for(let i=0;i<100;i++)s+='<rect x="'+(Math.floor(i/10)*20)+'" y="'+(i%10)*20+'" width="20" height="20" fill="'+(i<k?col:'#fff')+'" stroke="#9aa1c0" stroke-width="1"/>';return s+'<rect width="200" height="200" fill="none" stroke="#22284a" stroke-width="3"/></svg>'};
const uneven='<svg width="110" height="110" viewBox="-52 -52 104 104"><circle r="48" fill="#fff" stroke="#22284a" stroke-width="2.5"/><path d="M0 0V-48A48 48 0 0 1 41.6 24Z" fill="#ef4f4f" stroke="#22284a" stroke-width="2.5"/><path d="M0 0L41.6 24M0 0L-48 0" stroke="#22284a" stroke-width="2.5"/></svg>';
// moitié entière + moitié en 4 (colorée : n parts de droite)
const halfRect=(leftOn,rightOn)=>{let s='<svg width="240" height="130" viewBox="-3 -3 246 126"><rect x="0" y="0" width="120" height="120" fill="'+(leftOn?'#2bb673':'#fff')+'" stroke="#22284a" stroke-width="2.5"/>';
 for(let i=0;i<4;i++)s+='<rect x="'+(120+(i%2)*60)+'" y="'+Math.floor(i/2)*60+'" width="60" height="60" fill="'+(i<rightOn?'#2bb673':'#fff')+'" stroke="#22284a" stroke-width="2.5"/>';
 return s+'<path d="M60 0v120M0 60h120" stroke="#22284a" stroke-width="1.5" stroke-dasharray="6 5"/></svg>'};
const halves=()=>halfRect(true,2),halves2=()=>halfRect(true,1);
const cyl=()=>'<svg width="80" height="100" viewBox="0 0 80 100"><path d="M6 18v64a34 12 0 0 0 68 0V18" fill="#fff" stroke="#22284a" stroke-width="2.5"/><path d="M6 50a34 12 0 0 0 68 0v32a34 12 0 0 1-68 0z" fill="#2bb673" stroke="#22284a" stroke-width="2.5"/><ellipse cx="40" cy="18" rx="34" ry="12" fill="#f3f6ff" stroke="#22284a" stroke-width="2.5"/></svg>';
const tally=n=>{let s='',x=6;for(let i=0;i<n;i++){const g=i%5;if(g<4){s+='<path d="M'+(x+g*12)+' 10l2 50" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>'}else{s+='<path d="M'+(x-6)+' 50L'+(x+44)+' 16" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>';x+=70}}
 const w=x+Math.min(4,n%5)*12+10;return '<svg height="70" width="'+w+'" viewBox="0 0 '+w+' 70"><rect x="0" y="2" width="'+w+'" height="66" rx="14" fill="#f5deb3"/>'+s+'</svg>'};
const bab=n=>{const t=Math.floor(n/10),u=n%10;let s='',x=4;
 for(let i=0;i<t;i++){s+='<path d="M'+(x+18)+' 8L'+x+' 30L'+(x+18)+' 52" fill="none" stroke="#22284a" stroke-width="6" stroke-linejoin="round"/><path d="M'+(x+18)+' 8L'+(x+8)+' 30L'+(x+18)+' 52Z" fill="#22284a"/>';x+=20}
 x+=8;for(let i=0;i<u;i++){const col=i%3,row=Math.floor(i/3);s+='<path d="M'+(x+col*16)+' '+(4+row*20)+'h14l-7 8z" fill="#22284a"/><path d="M'+(x+col*16+7)+' '+(10+row*20)+'v8" stroke="#22284a" stroke-width="4"/>'}
 x+=Math.min(u,3)*16;return '<svg height="70" viewBox="0 0 '+(x+6)+' 64" width="'+((x+6)*1.1)+'">'+s+'</svg>'};
const train=()=>{let s='<svg width="100%" viewBox="0 0 560 90" style="max-width:560px"><path d="M0 78h560" stroke="#9aa1c0" stroke-width="3"/>';
 for(let i=0;i<6;i++){const x=8+i*92,last=i===5;s+='<rect x="'+x+'" y="18" width="84" height="50" rx="10" fill="'+(last?'#ffd166':'#ff8a3d')+'" stroke="#22284a" stroke-width="2.5"/><rect x="'+(x+10)+'" y="28" width="26" height="16" rx="3" fill="#fff"/><rect x="'+(x+48)+'" y="28" width="26" height="16" rx="3" fill="#fff"/><circle cx="'+(x+20)+'" cy="72" r="7" fill="#22284a"/><circle cx="'+(x+64)+'" cy="72" r="7" fill="#22284a"/><text x="'+(x+42)+'" y="62" text-anchor="middle" font-family="Lexend" font-weight="900" font-size="13" fill="#22284a">'+(last?'54':'100')+'</text>'}
 return s+'<text x="372" y="12" font-family="Lexend" font-weight="800" font-size="13" fill="#6b7194">… 12 voitures pleines + 1</text></svg>'};
// tableau de numération : heads, cells, comma (index 1re colonne décimale), groups (noms des classes, 3 colonnes chacune)
// tableau d'opération : plusieurs lignes, signe à gauche, dernière ligne = résultat
const tableOp=(heads,rows,groups)=>'<div class="scroll"><table class="num op">'+(groups?'<tr><th class="sg"></th>'+groups.map(g=>'<th class="g" colspan="3">'+g+'</th>').join('')+'</tr>':'')+'<tr><th class="sg"></th>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map((r,i)=>'<tr'+(i===rows.length-1?' class="tot"':'')+'><td class="sg">'+(r[0]||'')+'</td>'+r.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const table=(heads,cells,comma,groups)=>'<div class="scroll"><table class="num">'+(groups?'<tr>'+groups.map(g=>'<th class="g" colspan="3">'+g+'</th>').join('')+'</tr>':'')+'<tr>'+heads.map((h,i)=>'<th'+(i>=comma?' class="k"':'')+'>'+h+'</th>').join('')+'</tr><tr>'+cells.map((c,i)=>'<td'+(i===comma?' class="v"':'')+'>'+c+'</td>').join('')+'</tr></table></div>';
const ruler=(units,parts,upto,col='#ffb703')=>{const W=Math.min(560,units*parts*14+40),step=(W-40)/(units*parts);let s='<svg width="100%" viewBox="0 0 '+W+' 80" style="max-width:'+W+'px">';
 s+='<rect x="20" y="22" width="'+(upto*step).toFixed(1)+'" height="16" rx="4" fill="'+col+'"/><path d="M20 30H'+(W-20)+'" stroke="#22284a" stroke-width="3"/>';
 for(let i=0;i<=units*parts;i++){const x=20+i*step,big=i%parts===0;s+='<path d="M'+x.toFixed(1)+' '+(big?14:22)+'V'+(big?46:38)+'" stroke="#22284a" stroke-width="'+(big?3:1.6)+'"/>';if(big)s+='<text x="'+x.toFixed(1)+'" y="68" text-anchor="middle" font-weight="900" font-size="18" fill="#22284a" font-family="Lexend">'+(i/parts)+'</text>'}
 return s+'</svg>'};

// droite graduée : a,b = bornes ; n = nombre d'intervalles ; lab = 'all' (chaque entier) ou k (un entier toutes les k graduations) ; mid = [[i,texte]] ; pts = [[lettre,i]]
const nline=({a=0,b=1,n=10,lab,mid,pts=[]})=>{
 const W=560,x0=34,x1=W-44,st=(x1-x0)/n,X=i=>+(x0+i*st).toFixed(1),lb={};
 if(lab==='all')for(let i=0;i<=n;i++)lb[i]=String(+a+i*(b-a)/n);
 else if(typeof lab==='number')for(let i=0;i<=n;i+=lab)lb[i]=String(i/lab);
 else{lb[0]=a;lb[n]=b}
 (mid||[]).forEach(([i,t])=>lb[i]=t);
 let s='<svg width="100%" viewBox="0 0 '+W+' 100" style="max-width:'+W+'px" role="img" aria-label="Droite graduée"><path d="M'+(x0-20)+' 56H'+(W-10)+'" stroke="#22284a" stroke-width="3" stroke-linecap="round"/><path d="M'+(W-20)+' 49l10 7-10 7" fill="none" stroke="#22284a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
 for(let i=0;i<=n;i++){const big=lb[i]!=null,h=big?12:7;s+='<path d="M'+X(i)+' '+(56-h)+'V'+(56+h)+'" stroke="#22284a" stroke-width="'+(big?3:1.8)+'"/>';if(big)s+='<text x="'+X(i)+'" y="93" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600" font-size="18" fill="#22284a">'+esc(lb[i])+'</text>'}
 pts.forEach(([nm,i])=>{const x=X(i);s+=nm?'<path d="M'+(x-6)+' 50l12 12M'+(x+6)+' 50l-12 12" stroke="#ef4f4f" stroke-width="3.2" stroke-linecap="round"/><text x="'+x+'" y="36" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="20" fill="#cc3434">'+esc(nm)+'</text>'
  :'<path d="M'+x+' 14v26" stroke="#ef4f4f" stroke-width="3.2" stroke-linecap="round"/><path d="M'+(x-7)+' 32l7 9 7-9" fill="none" stroke="#ef4f4f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'});
 return s+'</svg>'};

// opération posée : lignes alignées à droite ; tot = index des lignes précédées d'un trait
// Retenues : chaque annotation indique la ligne à précéder, un libellé et les cases, alignées à droite.
const pose=(lines,tot=[lines.length-1],marks=[],decimalProduct=false)=>{
 // En multiplication décimale, la virgule se place entre deux cases, sans décaler les chiffres.
 const digits=l=>{const chars=[...l.replace(/\s/g,'')];return chars.map((c,i)=>c===','?'':'<span class="pose-digit">'+esc(c)+(chars[i+1]===','?'<i>,</i>':'')+'</span>').join('')};
 const annotation=([,label,cells])=>'<div class="carry">'+(label?'<small>'+esc(label)+'</small>':'')+cells.map(c=>'<span><b>'+esc(c)+'</b></span>').join('')+'</div>';
 const desc='Opération posée : '+lines.map(l=>l.trim()).join(' ; ')+(marks.length?' ; retenues : '+marks.map(([,label,cells])=>[label,...cells.filter(Boolean)].filter(Boolean).join(' ')).join(' ; '):'');
 return '<div class="pose'+(decimalProduct?' decimal-product':'')+'" role="img" aria-label="'+esc(desc)+'">'+lines.map((l,i)=>marks.filter(m=>m[0]===i).map(annotation).join('')+'<div'+(tot.includes(i)?' class="tot"':'')+'>'+(decimalProduct?digits(l):esc(l))+'</div>').join('')+'</div>';
};
// division posée (potence) : dividende, diviseur, quotient, étapes
const potence=(a,b,q,steps)=>'<div class="pot" role="img" aria-label="Division posée"><div class="l">'+[' '+a,...steps].map(t=>'<div>'+esc(t)+'</div>').join('')+'</div><div class="r"><div class="d">'+esc(b)+'</div><div>'+esc(q)+'</div></div></div>';

