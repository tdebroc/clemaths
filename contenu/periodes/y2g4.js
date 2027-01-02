// y2g4 : Solides et volumes
/* ---------- figures ---------- */
const y2g4_K=0.3536; // perspective cavalière : angle 45°, coefficient 0,5
const y2g4_T=(x,y,t,o={})=>'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-family="Lexend,sans-serif" font-size="'+(o.fs||15)+'" font-weight="700" fill="'+(o.col||'#22284a')+'" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke" text-anchor="'+(o.anc||'middle')+'" dominant-baseline="middle">'+t+'</text>';
const y2g4_svg=(minx,miny,w,h,body,aria,max)=>'<svg viewBox="'+minx.toFixed(1)+' '+miny.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1)+'" width="100%" style="max-width:'+(max||Math.min(320,Math.round(w)))+'px" role="img" aria-label="'+aria+'">'+body+'</svg>';
// Polyèdre en perspective cavalière : V = sommets [x,y,z] (z vers l'arrière), F = faces. Arêtes cachées en pointillés.
const y2g4_poly=(V,F,o={})=>{const sc=o.sc||30,P=p=>[p[0]*sc+p[2]*sc*y2g4_K,-p[1]*sc-p[2]*sc*y2g4_K];
 const c=[0,1,2].map(i=>V.reduce((s,v)=>s+v[i],0)/V.length);
 const vis=F.map((f,fi)=>{if(o.nrm){const n=o.nrm[fi];return n[0]*y2g4_K+n[1]*y2g4_K-n[2]>1e-9}let n=[0,0,0];for(let i=0;i<f.length;i++){const a=V[f[i]],b=V[f[(i+1)%f.length]];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}
  const fc=[0,1,2].map(i=>f.reduce((s,k)=>s+V[k][i],0)/f.length);if(n[0]*(fc[0]-c[0])+n[1]*(fc[1]-c[1])+n[2]*(fc[2]-c[2])<0)n=n.map(x=>-x);
  return n[0]*y2g4_K+n[1]*y2g4_K-n[2]>1e-9});
 const E={};F.forEach((f,fi)=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=Math.min(a,b)+'-'+Math.max(a,b);E[k]=E[k]||vis[fi]}));
 const Q=V.map(P);let xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]);
 const L=(a,b,st)=>'<path d="M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+'L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+'" stroke="'+(st.col||'#22284a')+'" stroke-width="'+(st.w||2.5)+'"'+(st.dash?' stroke-dasharray="6 5"':'')+' stroke-linecap="round"/>';
 let s='';F.forEach((f,fi)=>{if(vis[fi])s+='<path d="M'+f.map(k=>Q[k][0].toFixed(1)+' '+Q[k][1].toFixed(1)).join('L')+'Z" fill="'+((o.fills&&o.fills[fi])||o.fill||'#e6e9fb')+'" stroke="none"/>'});
 (o.thin||[]).forEach(([a,b])=>s+=L(P(a),P(b),{w:1.4,col:'#4a5bd4'}));
 Object.keys(E).forEach(k=>{if(!E[k]){const [a,b]=k.split('-').map(Number);s+=L(Q[a],Q[b],{dash:1})}});
 (o.extra||[]).forEach(([a,b,st])=>s+=L(P(a),P(b),st||{}));
 Object.keys(E).forEach(k=>{if(E[k]){const [a,b]=k.split('-').map(Number);s+=L(Q[a],Q[b],{})}});
 (o.dots||[]).forEach(p=>{const q=P(p);s+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="3.5" fill="#22284a"/>'});
 (o.lab||[]).forEach(([t,p,dx,dy,col])=>{const q=P(p),x=q[0]+dx,y=q[1]+dy;s+=y2g4_T(x,y,t,{col:col||'#22284a'});xs.push(x-t.length*4.6,x+t.length*4.6);ys.push(y-10,y+10)});
 const mx=Math.min(...xs)-8,my=Math.min(...ys)-8,w=Math.max(...xs)+8-mx,h=Math.max(...ys)+8-my;
 return y2g4_svg(mx,my,w,h,s,o.aria||'Solide en perspective cavalière',o.max)};
// Pavé droit ABCDEFGH : face avant ABCD, face arrière EFGH ; dims = [longueur, largeur (profondeur), hauteur]
const y2g4_pave=(L,l,h,o={})=>{const V=[[0,0,0],[L,0,0],[L,h,0],[0,h,0],[0,0,l],[L,0,l],[L,h,l],[0,h,l]];
 const F=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]];const lab=[];
 if(o.dims){const [a,b,c]=o.dims;if(a)lab.push([a,[L/2,0,0],0,16,'#e0661c']);if(b)lab.push([b,[L,0,l/2],8+b.length*4.6,8,'#2bb673']);if(c)lab.push([c,[0,h/2,0],-8-c.length*4.6,0,'#4a5bd4'])}
 if(o.names){const N=o.names,off=[[-10,10],[10,10],[10,-6],[-10,-6],[-11,-4],[10,6],[10,-10],[-8,-10]];N.split('').forEach((n,i)=>lab.push([n,V[i],off[i][0],off[i][1]]))}
 const thin=[];if(o.grid){for(let i=1;i<L;i++)thin.push([[i,0,0],[i,h,0]],[[i,h,0],[i,h,l]]);for(let j=1;j<h;j++)thin.push([[0,j,0],[L,j,0]],[[L,j,0],[L,j,l]]);for(let m=1;m<l;m++)thin.push([[0,h,m],[L,h,m]],[[L,0,m],[L,h,m]])}
 return y2g4_poly(V,F,{sc:o.sc||30,lab:lab.concat(o.lab||[]),thin,fill:o.fill,fills:o.grid?['#dfe3fb','#dfe3fb','#dfe3fb','#eef0fd','#dfe3fb','#c9d0f7']:o.fills,aria:o.aria||'Pavé droit en perspective cavalière',max:o.max})};
// Prisme droit à base triangle rectangle (angle droit en A) : AB = b, AC = t, profondeur p
const y2g4_prisme=(b,t,p,o={})=>{const V=[[0,0,0],[b,0,0],[0,t,0],[0,0,p],[b,0,p],[0,t,p]];const F=[[0,1,2],[3,4,5],[0,1,4,3],[0,2,5,3],[1,2,5,4]];
 const lab=[];if(o.dims){const [x,y,z]=o.dims;if(x)lab.push([x,[b/2,0,0],0,16,'#e0661c']);if(y)lab.push([y,[0,t/2,0],-8-y.length*4.6,0,'#4a5bd4']);if(z)lab.push([z,[b,0,p/2],8+z.length*4.6,8,'#2bb673'])}
 return y2g4_poly(V,F,{sc:o.sc||30,lab,fills:['#ffe2cc','#ffe2cc','#e6e9fb','#e6e9fb','#e6e9fb'],aria:'Prisme droit à base triangulaire',max:o.max})};
// Prisme « tente » : triangle isocèle de base b, hauteur t, profondeur p
const y2g4_tente=(b,t,p,o={})=>{const V=[[0,0,0],[b,0,0],[b/2,t,0],[0,0,p],[b,0,p],[b/2,t,p]];const F=[[0,1,2],[3,4,5],[0,1,4,3],[0,2,5,3],[1,2,5,4]];
 const lab=[];if(o.dims){const [x,y,z]=o.dims;if(x)lab.push([x,[b/2,0,0],0,16,'#e0661c']);if(y)lab.push([y,[b/2,t/2,0],6+y.length*4.6,4,'#4a5bd4']);if(z)lab.push([z,[b,0,p/2],8+z.length*4.6,8,'#2bb673'])}
 const extra=o.dims&&o.dims[1]?[[[b/2,0,0],[b/2,t,0],{dash:1,col:'#4a5bd4',w:2}]]:[];
 return y2g4_poly(V,F,{sc:o.sc||30,lab,extra,fills:['#ffe2cc','#ffe2cc','#e6e9fb','#e6e9fb','#e6e9fb'],aria:'Prisme droit à base triangulaire',max:o.max})};
// Pyramide à base carrée (côté a, hauteur t), hauteur en pointillés bleus
const y2g4_pyr=(a,t,o={})=>{const V=[[0,0,0],[a,0,0],[a,0,a],[0,0,a],[a/2,t,a/2]];const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
 const lab=[['S',V[4],0,-14]];if(o.dims){if(o.dims[0])lab.push([o.dims[0],[a/2,0,0],0,16,'#e0661c']);if(o.dims[1])lab.push([o.dims[1],[a/2,t*0.4,a/2],-6-o.dims[1].length*4.6,0,'#4a5bd4'])}
 return y2g4_poly(V,F,{sc:o.sc||30,lab,extra:[[[a/2,t,a/2],[a/2,0,a/2],{dash:1,col:'#4a5bd4',w:2}]],dots:[[a/2,0,a/2]],fills:['#e6e9fb','#ffe2cc','#ffd2b0','#ffe2cc','#ffe2cc'],aria:'Pyramide à base carrée',max:o.max})};
// Tétraèdre (pyramide à base triangulaire)
const y2g4_tetra=(o={})=>{const s=4,V=[[0,0,0],[s,0,0],[s/2,0,s*0.866],[s/2,s*0.816,s*0.289]];const F=[[0,1,2],[0,1,3],[1,2,3],[2,0,3]];
 return y2g4_poly(V,F,{sc:o.sc||34,fills:['#e6e9fb','#ffe2cc','#ffd2b0','#ffe2cc'],aria:'Tétraèdre en perspective',max:o.max})};
// Cylindre (rayon r, hauteur h)
const y2g4_cyl=(r,h,o={})=>{const sc=o.sc||30,rx=r*sc,ry=rx*0.35,H=h*sc,cx=0,ty=0,by=H;let s='';
 s+='<path d="M'+(-rx)+' 0V'+by+'A'+rx+' '+ry+' 0 0 0 '+rx+' '+by+'V0Z" fill="#e6e9fb"/>';
 s+='<path d="M'+(-rx)+' '+by+'A'+rx+' '+ry+' 0 0 1 '+rx+' '+by+'" fill="none" stroke="#22284a" stroke-width="2.5" stroke-dasharray="6 5"/>';
 s+='<path d="M'+(-rx)+' 0V'+by+'A'+rx+' '+ry+' 0 0 0 '+rx+' '+by+'V0" fill="none" stroke="#22284a" stroke-width="2.5"/>';
 s+='<ellipse cx="0" cy="0" rx="'+rx+'" ry="'+ry+'" fill="#f3f6ff" stroke="#22284a" stroke-width="2.5"/>';
 s+='<path d="M0 0V'+by+'" stroke="#4a5bd4" stroke-width="2" stroke-dasharray="4 4"/><circle cx="0" cy="0" r="3.5" fill="#22284a"/><circle cx="0" cy="'+by+'" r="3.5" fill="#22284a"/>';
 let minx=-rx-10,maxx=rx+10;
 if(o.r){s+='<path d="M0 0H'+rx+'" stroke="#e0661c" stroke-width="2.5"/>'+y2g4_T(rx/2,-ry-9,o.r,{col:'#e0661c'})}
 if(o.h){s+=y2g4_T(rx+10,by/2,o.h,{col:'#4a5bd4',anc:'start'});maxx=rx+18+o.h.length*9}
 return y2g4_svg(minx,-ry-24,maxx-minx,H+2*ry+34,s,'Cylindre de révolution',o.max||220)};
// Cône de révolution (rayon r, hauteur h)
const y2g4_cone=(r,h,o={})=>{const sc=o.sc||30,rx=r*sc,ry=rx*0.35,H=h*sc;let s='';
 s+='<path d="M0 0L'+rx+' '+H+'A'+rx+' '+ry+' 0 0 1 '+(-rx)+' '+H+'Z" fill="#ffe2cc"/>';
 s+='<path d="M'+(-rx)+' '+H+'A'+rx+' '+ry+' 0 0 1 '+rx+' '+H+'" fill="none" stroke="#22284a" stroke-width="2.5" stroke-dasharray="6 5"/>';
 s+='<path d="M0 0V'+H+'H'+(rx)+'" fill="none" stroke="#4a5bd4" stroke-width="2" stroke-dasharray="4 4"/><path d="M0 '+(H-10)+'h10v10" fill="none" stroke="#4a5bd4" stroke-width="1.8"/>';
 s+='<path d="M'+(-rx)+' '+H+'L0 0L'+rx+' '+H+'A'+rx+' '+ry+' 0 0 1 '+(-rx)+' '+H+'" fill="none" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="'+H+'" r="3.5" fill="#22284a"/>'+y2g4_T(0,-12,'S');
 let maxx=rx+12;if(o.h)s+=y2g4_T(6,H*0.6,o.h,{col:'#4a5bd4',anc:'start'});if(o.r)s+=y2g4_T(rx/2,H+ry+12,o.r,{col:'#e0661c'});if(o.g){s+=y2g4_T(rx/2+10,H/2-6,o.g,{col:'#2bb673',anc:'start'});maxx=rx/2+16+o.g.length*9}
 const minx=-rx-10;
 return y2g4_svg(minx,-26,Math.max(maxx,rx+10)-minx,H+ry+(o.r?50:34),s,'Cône de révolution',o.max||220)};
// Patron fait de carrés : cells = [[colonne, ligne]]
const y2g4_net=(cells,o={})=>{const c=o.s||40;let s='';cells.forEach(([x,y],i)=>s+='<rect x="'+x*c+'" y="'+y*c+'" width="'+c+'" height="'+c+'" fill="'+((o.cols&&o.cols[i])||'#e6e9fb')+'" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>');
 const mx=Math.max(...cells.map(p=>p[0]))+1,my=Math.max(...cells.map(p=>p[1]))+1;return y2g4_svg(-4,-4,mx*c+8,my*c+8,s,o.aria||'Patron formé de carrés',o.max||Math.min(260,mx*c+8))};
// Patron de pavé droit en croix : L longueur, l largeur, h hauteur ; o.dims écrit les dimensions de chaque face ; o.bad = largeur fausse d'une face latérale
const y2g4_netPave=(L,l,h,o={})=>{const sc=o.sc||18;const R=(x,y,w,hh,col)=>'<rect x="'+x*sc+'" y="'+y*sc+'" width="'+w*sc+'" height="'+hh*sc+'" fill="'+col+'" stroke="#22284a" stroke-width="2.5"/>'+(o.dims?y2g4_T((x+w/2)*sc,(y+hh/2)*sc,w+' × '+hh,{fs:13}):'');
 const ll=o.bad||l;let s=R(l,0,L,l,'#eef0fd')+R(l,l,L,h,'#dfe3fb')+R(l,l+h,L,l,'#eef0fd')+R(l,2*l+h,L,h,'#dfe3fb')+R(0,l,l,h,'#ffe2cc')+R(l+L,l,ll,h,'#ffe2cc');
 const W=(l+L+Math.max(l,ll))*sc;return y2g4_svg(-4,-4,W+8,(2*l+2*h)*sc+8,s,'Patron de pavé droit',o.max||240)};
// Patron de cylindre
const y2g4_netCyl=(r,h,o={})=>{const sc=o.sc||14,R=r*sc,W=2*Math.PI*r*sc,H=h*sc,cx=W/2;let s='<rect x="0" y="'+2*R+'" width="'+W.toFixed(1)+'" height="'+H+'" fill="#e6e9fb" stroke="#22284a" stroke-width="2.5"/>';
 s+='<circle cx="'+cx.toFixed(1)+'" cy="'+R+'" r="'+R+'" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5"/><circle cx="'+cx.toFixed(1)+'" cy="'+(3*R+H)+'" r="'+R+'" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5"/>';
 if(o.lab){s+=y2g4_T(W/2,2*R+H/2,o.lab[0],{col:'#e0661c'})+y2g4_T(-6,2*R+H/2,o.lab[1],{col:'#4a5bd4',anc:'end'})}
 const ex=o.lab?16+o.lab[1].length*9:6;return y2g4_svg(-ex,-4,W+ex+6,4*R+H+8,s,'Patron de cylindre',o.max||300)};
// Patron de prisme droit à base triangle rectangle 3-4-5 (hauteur H)
const y2g4_netPrisme=(H,o={})=>{const sc=o.sc||22,a=3*sc,b=4*sc,c=5*sc,h=H*sc,y0=a;let s='';
 const R=(x,w,col)=>'<rect x="'+x+'" y="'+y0+'" width="'+w+'" height="'+h+'" fill="'+col+'" stroke="#22284a" stroke-width="2.5"/>';
 s+=R(0,a,'#e6e9fb')+R(a,b,'#dfe3fb')+R(a+b,c,'#e6e9fb');
 s+='<path d="M'+a+' '+y0+'L'+(a+b)+' '+y0+'L'+a+' '+(y0-a)+'Z" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 s+='<path d="M'+a+' '+(y0+h)+'L'+(a+b)+' '+(y0+h)+'L'+a+' '+(y0+h+a)+'Z" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 return y2g4_svg(-4,-4,a+b+c+8,2*a+h+8,s,'Patron de prisme droit à base triangulaire',o.max||300)};
// Patron de pyramide à base carrée (côté a, hauteur des triangles t)
const y2g4_netPyr=(a,t,o={})=>{const sc=o.sc||22,A=a*sc,T=t*sc;let s='<rect x="'+T+'" y="'+T+'" width="'+A+'" height="'+A+'" fill="#e6e9fb" stroke="#22284a" stroke-width="2.5"/>';
 const tri=(p)=>'<path d="M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 s+=tri([[T,T],[T+A,T],[T+A/2,0]])+tri([[T,T+A],[T+A,T+A],[T+A/2,2*T+A]])+tri([[T,T],[T,T+A],[0,T+A/2]])+tri([[T+A,T],[T+A,T+A],[2*T+A,T+A/2]]);
 return y2g4_svg(-4,-4,2*T+A+8,2*T+A+8,s,'Patron de pyramide à base carrée',o.max||220)};
// Patron de tétraèdre régulier : grand triangle équilatéral partagé en 4
const y2g4_netTetra=(o={})=>{const S=200,hh=S*0.866;const P=[[0,hh],[S,hh],[S/2,0]],M=[[S/2,hh],[S*0.75,hh/2],[S*0.25,hh/2]];
 let s='<path d="M'+P.map(q=>q[0]+' '+q[1].toFixed(1)).join('L')+'Z" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 s+='<path d="M'+M.map(q=>q[0]+' '+q[1].toFixed(1)).join('L')+'Z" fill="#e6e9fb" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 return y2g4_svg(-4,-4,S+8,hh+8,s,'Patron de tétraèdre régulier',o.max||200)};
// Patron de cône : secteur de rayon g (génératrice) et d'angle 360 × r / g, plus le disque de base
const y2g4_netCone=(r,g,o={})=>{const sc=o.sc||18,G=g*sc,R=r*sc,ang=2*Math.PI*r/g,a0=Math.PI/2-ang/2,a1=Math.PI/2+ang/2;
 const p0=[G*Math.cos(a0),G*Math.sin(a0)],p1=[G*Math.cos(a1),G*Math.sin(a1)];
 let s='<path d="M0 0L'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+'A'+G+' '+G+' 0 '+(ang>Math.PI?1:0)+' 1 '+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+'Z" fill="#ffe2cc" stroke="#22284a" stroke-width="2.5" stroke-linejoin="round"/>';
 s+='<circle cx="0" cy="'+(G+R)+'" r="'+R+'" fill="#e6e9fb" stroke="#22284a" stroke-width="2.5"/>'+y2g4_T(0,-12,'S');
 if(o.lab)s+=y2g4_T(p1[0]/2-14,p1[1]/2,o.lab,{col:'#2bb673',anc:'end',fs:22});
 const minx=Math.min(p1[0],-R)-10-(o.lab?40:0),maxx=Math.max(p0[0],R)+10;return y2g4_svg(minx,-26,maxx-minx,G+2*R+32,s,'Patron de cône de révolution',o.max||260)};
// Empilement « en escalier » de deux pavés (solide composé)
const y2g4_marche=(o={})=>{const V=[[0,0,0],[6,0,0],[6,2,0],[3,2,0],[3,4,0],[0,4,0],[0,0,3],[6,0,3],[6,2,3],[3,2,3],[3,4,3],[0,4,3]];
 const F=[[0,1,2,3,4,5],[6,7,8,9,10,11],[0,1,7,6],[1,2,8,7],[2,3,9,8],[3,4,10,9],[4,5,11,10],[5,0,6,11]];
 return y2g4_poly(V,F,{sc:o.sc||26,lab:[['6 cm',[3,0,0],0,16,'#e0661c'],['3 cm',[1.5,4,0],0,-14,'#e0661c'],['4 cm',[0,2,0],-30,0,'#4a5bd4'],['2 cm',[6,1,0],-24,-8,'#4a5bd4'],['3 cm',[6,0,1.5],30,8,'#2bb673']],nrm:[[0,0,-1],[0,0,1],[0,-1,0],[1,0,0],[0,1,0],[1,0,0],[0,1,0],[-1,0,0]],extra:[[[3,0,0],[3,2,0],{dash:1,col:'#ef4f4f',w:2}]],aria:'Solide en escalier formé de deux pavés',max:300})};
// Prisme « maison » (base pentagonale), unité = 10 cm : 150 cm de large, murs 40 cm, faîte 50 cm, profondeur 60 cm
const y2g4_maison=(o={})=>{const V=[[0,0,0],[15,0,0],[15,4,0],[7.5,5,0],[0,4,0],[0,0,6],[15,0,6],[15,4,6],[7.5,5,6],[0,4,6]];
 const F=[[0,1,2,3,4],[5,6,7,8,9],[0,1,6,5],[1,2,7,6],[2,3,8,7],[3,4,9,8],[4,0,5,9]];
 return y2g4_poly(V,F,{sc:o.sc||14,lab:[['150 cm',[7.5,0,0],0,16,'#e0661c'],['40 cm',[0,2,0],-30,0,'#4a5bd4'],['50 cm',[7.5,2.5,0],0,0,'#4a5bd4'],['60 cm',[15,0,3],32,6,'#2bb673']],extra:[[[7.5,0,0],[7.5,5,0],{dash:1,col:'#4a5bd4',w:2}],[[0,4,0],[15,4,0],{dash:1,col:'#ef4f4f',w:2}]],fills:['#ffe2cc','#ffe2cc','#e6e9fb','#e6e9fb','#dfe3fb','#dfe3fb','#e6e9fb'],aria:'Tente en forme de prisme droit à base pentagonale',max:o.max||320})};
// Petit tableau d'unités
const y2g4_tab=(head,rows)=>'<div class="scroll"><table class="voc"><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const y2g4_cap=(svg,t)=>'<div class="cap">'+svg+'<b>'+t+'</b></div>';

/* ---------- période ---------- */
PERIODS.push({key:'y2g4',y:1,tr:'g',n:4,t:'Solides et volumes',
 tip:'Avant chaque calcul de volume, mettez toutes les longueurs dans la même unité, et retenez par cœur : 1 l = 1 dm³ et 1 m³ = 1 000 l.',
 levels:[
 /* ===== 1. Les solides ===== */
 {id:'y2g4-1',t:'Les solides',s:'Faces, arêtes, sommets, perspective',c:'#4a5bd4',d:'#3846b0',
  lesson:[
  {h:`Qu'est-ce qu'un solide ?`,b:`<p>Un <b>solide</b> est une portion d'espace délimitée par une surface fermée. C'est une forme géométrique <b>en trois dimensions</b> : elle occupe un volume.</p><p>Autour de nous, les solides sont partout : une boîte à chaussures, un dé, une canette, un ballon, un cornet de glace.</p><div class="key">Un carré ou un disque dessinés sur une feuille sont des figures <b>planes</b> (deux dimensions). Une boîte ou une balle sont des <b>solides</b>.</div>`,
   k:{y:'mcq',q:`Lequel de ces objets n'est pas un solide ?`,c:[`Un carré dessiné sur une feuille`,`Une boîte à chaussures`,`Un ballon de football`,`Une canette de soda`],x:`Le carré dessiné est une figure plane : il n'occupe pas de volume.`}},
  {h:`Faces, arêtes et sommets`,b:`<div class="vis">${y2g4_pave(5,3,2,{names:'ABCDEFGH'})}</div><ul><li>Une <b>face</b> est une surface plane qui limite le solide (ici ABCD, la face de devant).</li><li>Une <b>arête</b> est le segment où deux faces se rencontrent (ici [AB]).</li><li>Un <b>sommet</b> est un point où plusieurs arêtes se rejoignent (ici A).</li></ul>`,
   k:{y:'mcq',q:`Comment appelle-t-on le segment où deux faces d'un solide se rencontrent ?`,c:[`Une arête`,`Un sommet`,`Une face`,`Un rayon`],x:`Les côtés des faces sont les arêtes du solide.`}},
  {h:`Polyèdres et corps ronds`,b:`<p>On range les solides en deux familles.</p><div class="trio"><div><small>Polyèdres</small><b>Toutes les faces sont planes : ce sont des polygones (cube, pavé, pyramide, prisme).</b></div><div><small>Corps ronds</small><b>Au moins une surface est courbe (cylindre, cône, boule).</b></div><div><small>Astuce</small><b>Un corps rond peut rouler, un polyèdre non.</b></div></div><div class="vis">${y2g4_cap(y2g4_pave(3,3,3,{sc:22}),'Polyèdre')}${y2g4_cap(y2g4_cyl(1.5,3,{sc:22,max:120}),'Corps rond')}</div>`,
   k:{y:'sort',q:`Classe chaque solide : est-ce un polyèdre ou un corps rond ?`,cats:['Polyèdre','Corps rond'],items:[['Cube',0],['Boule',1],['Pyramide',0],['Cylindre',1],['Cône',1]],whyCat:["Le solide n'a que des faces planes.","Le solide possède une surface courbe."],x:`Cube et pyramide n'ont que des faces planes. Boule, cylindre et cône ont une surface courbe.`}},
  {h:`Le pavé droit`,b:`<p>Un <b>pavé droit</b>, aussi appelé <b>parallélépipède rectangle</b>, est un solide dont les 6 faces sont des rectangles (ou des carrés).</p><div class="vis">${y2g4_pave(5,3,2,{dims:['longueur','largeur','hauteur'],sc:34})}</div><div class="key">Un pavé droit a <b>6 faces</b>, <b>12 arêtes</b> et <b>8 sommets</b>. Il a une longueur (L), une largeur (l) et une hauteur (h).</div><p>Boîtes de céréales, briques de lait et cartons de déménagement sont des pavés droits.</p>`,
   k:{y:'in',q:`Combien d'arêtes possède un pavé droit ?`,a:['12'],n:12,x:`4 arêtes en longueur, 4 en largeur et 4 en hauteur : 12 arêtes.`}},
  {h:`Le cube`,b:`<p>Un <b>cube</b> est un pavé droit particulier : ses 6 faces sont des <b>carrés identiques</b>. Toutes ses arêtes ont donc la même longueur.</p><div class="vis">${y2g4_pave(3,3,3,{dims:['3 cm','3 cm','3 cm'],sc:28})}</div><div class="warn">Tout cube est un pavé droit, mais un pavé droit n'est pas toujours un cube : une boîte de céréales n'a pas des faces carrées.</div>`,
   k:{y:'tf',q:`Un cube est un pavé droit.`,a:true,x:`C'est un pavé droit dont toutes les faces sont des carrés.`}},
  {h:`Faces opposées, arêtes de même longueur`,b:`<p>Dans un pavé droit, les faces vont <b>par paires</b> : deux faces opposées sont parallèles et superposables (de même forme et de même taille). Il y a donc 3 paires de faces.</p><p>Les 12 arêtes se rangent en <b>3 groupes de 4 arêtes</b> de même longueur.</p><div class="key">Longueur totale des arêtes = 4 × (L + l + h)</div><p>Exemple : pour un pavé de 4 cm, 3,5 cm et 2 cm, on obtient 4 × (4 + 3,5 + 2) = 4 × 9,5 = 38 cm.</p>`,
   k:{y:'in',q:`Quelle est la longueur totale des arêtes d'un pavé droit de 6 cm sur 3 cm sur 1 cm ? Réponds en cm.`,a:['40'],n:40,x:`4 × (6 + 3 + 1) = 4 × 10 = 40 cm.`}},
  {h:`Nommer un pavé droit`,b:`<div class="vis">${y2g4_pave(5,3,2,{names:'ABCDEFGH'})}</div><p>On nomme le pavé par ses 8 sommets : <b>ABCDEFGH</b>. ABCD est la face avant, EFGH la face arrière (E est derrière A, F derrière B…).</p><p>Pour nommer une face, on cite ses 4 sommets <b>en tournant</b> autour de la face, sans sauter de sommet : BCGF, ABFE, DCGH, ADHE.</p><div class="warn">BCFG ne convient pas : en allant de C à F, on traverse la face en diagonale.</div>`,
   k:{y:'mcq',q:`Laquelle de ces écritures désigne une face du pavé ABCDEFGH ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),c:[`ADHE`,`ACGE`,`ABGH`,`BDHF`],x:`A, D, H et E forment la face de gauche, citée en tournant. Les autres groupes de lettres traversent le pavé en diagonale.`}},
  {h:`La perspective cavalière`,b:`<p>Pour dessiner un solide sur une feuille, on utilise la <b>perspective cavalière</b>.</p><ul><li>La face de devant est dessinée <b>en vraie grandeur</b>.</li><li>Les arêtes qui partent vers l'arrière (les <b>fuyantes</b>) sont tracées en oblique, souvent à 45°, et raccourcies (souvent de moitié).</li><li>Des arêtes parallèles sur le solide restent <b>parallèles</b> sur le dessin.</li><li>Les arêtes <b>cachées</b> sont en <b>pointillés</b>.</li></ul>`,
   k:{y:'mcq',q:`Comment trace-t-on les arêtes cachées en perspective cavalière ?`,c:[`En pointillés`,`En trait épais`,`On ne les trace pas`,`En double trait`],x:`Les pointillés montrent les arêtes qu'on ne verrait pas en regardant l'objet.`}},
  {h:`Dessiner un cube pas à pas`,b:`<ol><li>Tracer la face avant : un vrai carré.</li><li>Depuis 3 sommets visibles, tracer des fuyantes parallèles, en oblique, plus courtes que le côté.</li><li>Relier leurs extrémités : on obtient la face arrière.</li><li>Tracer en pointillés les 3 arêtes cachées, autour du sommet caché.</li></ol><div class="vis">${y2g4_pave(3,3,3,{sc:30})}</div><p>Sur le dessin, seule la face avant reste un carré : les faces du dessus et de côté deviennent des parallélogrammes.</p>`,
   k:{y:'tf',q:`En perspective cavalière, toutes les faces d'un cube sont dessinées comme des carrés.`,a:false,x:`Seules les faces avant et arrière sont des carrés sur le dessin. Les autres deviennent des parallélogrammes.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Partez à la chasse aux solides dans la cuisine : boîtes, conserves, cônes de glace. Classez-les en polyèdres et corps ronds.</li><li>Sur une boîte de céréales, comptez ensemble les faces, les arêtes et les sommets en posant un doigt sur chacun.</li><li>Construisez un cube avec des pailles et de la pâte à modeler : 12 pailles, 8 boules.</li><li>Dessinez la boîte en perspective : posez-la devant l'enfant, face avant bien de face, et repassez en pointillés ce qu'il ne voit pas.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Combien de sommets possède un cube ?`,a:['8'],n:8,x:`4 sommets sur la face avant et 4 sur la face arrière : 8 sommets.`},
  {y:'in',q:`Combien de faces possède un pavé droit ?`,a:['6'],n:6,x:`Dessus, dessous, devant, derrière, gauche et droite : 6 faces.`},
  {y:'mcq',q:`Quelle est la forme des faces d'un cube ?`,c:[`Des carrés identiques`,`Des rectangles de tailles différentes`,`Des triangles`,`Des disques`],x:`Un cube a 6 faces carrées superposables.`},
  {y:'sort',q:`Classe chaque solide : est-ce un polyèdre ou un corps rond ?`,cats:['Polyèdre','Corps rond'],items:[['Pavé droit',0],['Cône',1],['Prisme droit',0],['Boule',1],['Cylindre',1],['Tétraèdre',0]],whyCat:["Le solide n'a que des faces planes.","Le solide possède une surface courbe."],x:`Les polyèdres n'ont que des faces planes. Les corps ronds ont une surface courbe.`},
  {y:'tf',q:`Un cylindre est un polyèdre.`,a:false,x:`Sa surface latérale est courbe : c'est un corps rond.`},
  {y:'tf',q:`Toutes les faces d'un pavé droit sont des rectangles ou des carrés.`,a:true,x:`C'est sa définition.`},
  {y:'mcq',q:`Sur ce dessin, laquelle de ces arêtes est cachée ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),c:[`[AE]`,`[AB]`,`[CG]`,`[BF]`],x:`Les arêtes cachées sont celles qui partent de E : [AE], [EF] et [EH].`},
  {y:'mcq',q:`Sur ce pavé, quelle arête a la même longueur que [AB] ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),c:[`[HG]`,`[BC]`,`[AE]`,`[CG]`],x:`[AB], [DC], [EF] et [HG] sont parallèles et de même longueur.`},
  {y:'in',q:`Quelle est la longueur totale des arêtes d'un cube de 5 cm d'arête ? Réponds en cm.`,a:['60'],n:60,x:`Un cube a 12 arêtes de 5 cm : 12 × 5 = 60 cm.`},
  {y:'in',q:`Quelle est la longueur totale des arêtes d'un pavé droit de 6 cm sur 2 cm sur 1 cm ? Réponds en cm.`,a:['36'],n:36,x:`4 × (6 + 2 + 1) = 4 × 9 = 36 cm.`},
  {y:'in',q:`Ce pavé mesure 5 cm de long, 3 cm de large et 2 cm de haut. Quelle est la longueur de l'arête [DH] en cm ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),a:['3'],n:3,x:`[DH] part vers l'arrière : c'est une largeur, donc 3 cm (elle paraît plus courte à cause de la perspective).`},
  {y:'pairs',q:`Associe chaque mot à sa définition.`,p:[['Face','Surface plane qui limite un polyèdre'],['Arête','Segment commun à deux faces'],['Sommet','Point où se rejoignent plusieurs arêtes'],['Corps rond','Solide qui a une surface courbe']],x:`Ce vocabulaire sert dans tous les exercices sur les solides.`},
  {y:'mcq',q:`En perspective cavalière, quelle face est dessinée en vraie grandeur ?`,c:[`La face de devant`,`La face du dessus`,`La face de droite`,`Aucune face`],x:`La face avant garde ses vraies dimensions et ses angles droits.`},
  {y:'tf',q:`En perspective cavalière, deux arêtes parallèles sur le solide restent parallèles sur le dessin.`,a:true,x:`C'est la grande règle de la perspective cavalière.`},
  {y:'mcq',q:`Un pavé droit n'est pas un cube. Combien de faces carrées peut-il avoir au maximum ?`,c:['2','4','6','5'],x:`Si deux dimensions sont égales (par exemple 3 cm × 3 cm × 8 cm), seules les 2 faces opposées de 3 cm sur 3 cm sont carrées.`}
  ],
  pp:{d:['« Pose ton doigt sur chaque arête en comptant : tu n\'en oublieras aucune. »','« Ce que tu ne vois pas, on le dessine en pointillés. »'],p:['Confondre la face (une surface) et l\'arête (un segment).','Croire que les fuyantes sont plus courtes en vrai, alors que c\'est seulement l\'effet du dessin.']}},

 /* ===== 2. Patrons ===== */
 {id:'y2g4-2',t:'Patrons de solides',s:'Déplier un cube, un pavé droit',c:'#ff8a3d',d:'#e0661c',
  lesson:[
  {h:`Qu'est-ce qu'un patron ?`,b:`<p>Un <b>patron</b> d'un solide est une disposition <b>à plat</b> de toutes ses faces, d'un seul tenant. Une fois découpé et plié, il permet de construire le solide.</p><div class="key">Un patron contient le <b>même nombre</b> de faces et les <b>mêmes formes</b> de faces que le solide.</div><p>Un même solide peut avoir <b>plusieurs patrons</b> différents. Dépliez une boîte en carton : vous obtenez un patron (avec des languettes de collage en plus).</p>`,
   k:{y:'tf',q:`Un solide n'a qu'un seul patron possible.`,a:false,x:`Un même solide peut se déplier de plusieurs façons : le cube a 11 patrons différents.`}},
  {h:`Le patron du cube`,b:`<p>Le patron d'un cube est formé de <b>6 carrés identiques</b>, reliés par leurs côtés.</p><div class="vis">${y2g4_net([[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],{cols:['#ffe2cc','#e6e9fb','#dfe3fb','#e6e9fb','#dfe3fb','#ffe2cc']})}</div><p>Le patron « en croix » est le plus connu : une bande de 4 carrés (les côtés) et un carré de chaque côté de la bande (le dessus et le dessous).</p>`,
   k:{y:'in',q:`Combien de carrés compte un patron de cube ?`,a:['6'],n:6,x:`Un cube a 6 faces carrées : son patron a 6 carrés.`}},
  {h:`D'autres patrons du cube`,b:`<p>Il existe <b>11 patrons</b> du cube. En voici trois.</p><div class="vis">${y2g4_net([[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],{s:28})}${y2g4_net([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],{s:28})}${y2g4_net([[2,0],[0,1],[1,1],[2,1],[3,1],[0,2]],{s:28})}</div><div class="tip">${mascot()}<div>Pour vérifier, imaginez le pliage : chaque carré doit arriver sur une face différente du cube. Mieux : découpez et pliez pour de vrai !</div></div>`,
   k:{y:'mcq',q:`Laquelle de ces figures est un patron de cube ?`,v:()=>y2g4_cap(y2g4_net([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],{s:24}),'A')+y2g4_cap(y2g4_net([[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]],{s:24}),'B')+y2g4_cap(y2g4_net([[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]],{s:24}),'C'),c:[`La figure A`,`La figure B`,`La figure C`,`Aucune des trois`],x:`A est le patron « en escalier ». B contient un bloc de 4 carrés (2 sur 2) : deux faces se superposent. C a 5 carrés alignés : impossible à plier en cube.`}},
  {h:`Les figures qui ne marchent pas`,b:`<p>Six carrés ne forment pas toujours un patron de cube. Trois pièges fréquents :</p><ul><li><b>5 carrés alignés</b> : la bande s'enroule et le 5e carré recouvre le 1er.</li><li>Un <b>bloc de 2 carrés sur 2</b> : impossible à plier.</li><li>Deux carrés qui arrivent sur la <b>même face</b> au pliage.</li></ul><div class="vis">${y2g4_net([[0,0],[2,0],[0,1],[1,1],[2,1],[3,1]],{s:32})}</div><p>Ici, les deux carrés du haut se retrouvent tous les deux sur le dessus du cube : il manque le dessous.</p>`,
   k:{y:'tf',q:`Une figure de 6 carrés dont 5 sont alignés peut être un patron de cube.`,a:false,x:`Une bande de 4 carrés fait déjà le tour du cube : le 5e recouvre le premier.`}},
  {h:`Le patron d'un pavé droit`,b:`<p>Un patron de pavé droit est formé de <b>6 rectangles</b>, <b>superposables deux à deux</b> : 3 paires de faces opposées.</p><div class="vis">${y2g4_netPave(5,3,2,{dims:1})}</div><p>Pour un pavé de 5 cm × 3 cm × 2 cm : 2 rectangles de 5 × 3 (dessus et dessous), 2 de 5 × 2 (devant et derrière), 2 de 3 × 2 (côtés).</p>`,
   k:{y:'mcq',q:`Combien de paires de rectangles superposables trouve-t-on dans le patron d'un pavé droit ?`,c:['3','2','6','4'],x:`6 faces, opposées deux à deux : 3 paires.`}},
  {h:`Les arêtes qui se rejoignent`,b:`<p>Au pliage, deux côtés du patron se collent pour former une même arête : ils ont donc <b>la même longueur</b>. On les code avec le même signe.</p><div class="key">Pour construire un patron, on repère d'abord sur le solide la longueur, la largeur et la hauteur, puis on vérifie que les côtés qui se rejoignent sont égaux.</div><p>C'est le meilleur moyen de compléter un patron inachevé : chaque face ajoutée doit avoir un côté commun, de même longueur, avec une face déjà tracée.</p>`,
   k:{y:'tf',q:`Sur un patron, deux côtés qui se rejoignent au pliage ont la même longueur.`,a:true,x:`Ils forment la même arête du solide.`}},
  {h:`Pourquoi ce n'est pas un patron ?`,b:`<div class="vis">${y2g4_netPave(5,3,2,{bad:2})}</div><p>Cette figure ressemble à un patron de pavé droit, mais la face orange de droite est <b>trop étroite</b> : elle ne fait pas la même largeur que la face de gauche.</p><p>Autres raisons possibles : une face <b>manque</b>, une face est <b>en trop</b>, ou certaines faces ne sont <b>pas des rectangles</b>.</p>`,
   k:{y:'mcq',q:`Pourquoi cette figure n'est-elle pas un patron de pavé droit ?`,v:()=>y2g4_netPave(5,3,2,{bad:2}),c:[`Une face n'a pas les bonnes dimensions`,`Il manque une face`,`Il y a une face en trop`,`Les faces ne sont pas des rectangles`],x:`Les deux faces latérales orange doivent être superposables. Celle de droite est trop étroite.`}},
  {h:`L'aire totale d'un pavé`,b:`<p>L'<b>aire totale</b> d'un solide est l'aire de son patron : on additionne les aires de toutes les faces.</p><div class="key">Aire totale d'un pavé = 2 × (L × l + L × h + l × h)</div><p>Pour 4 cm × 3,5 cm × 2 cm : 2 × (4 × 3,5 + 4 × 2 + 3,5 × 2) = 2 × (14 + 8 + 7) = 2 × 29 = 58 cm².</p><p>Pour un cube d'arête c : 6 faces de c × c.</p>`,
   k:{y:'in',q:`Quelle est l'aire totale d'un cube de 3 cm d'arête ? Réponds en cm².`,a:['54'],n:54,x:`Une face : 3 × 3 = 9 cm². Six faces : 6 × 9 = 54 cm².`}},
  {h:`Un problème de peinture`,b:`<p>Repeindre les 4 murs d'une pièce de 4 m sur 3 m, haute de 2,5 m :</p><ul><li>2 murs de 4 m × 2,5 m = 2 × 10 = 20 m²</li><li>2 murs de 3 m × 2,5 m = 2 × 7,5 = 15 m²</li><li>Total : 35 m². Avec <b>deux couches</b> : 70 m².</li></ul><p>Si un pot couvre 5 m², il faut 70 : 5 = <b>14 pots</b>.</p><div class="warn">On oublie souvent la deuxième couche, ou on compte le sol et le plafond qu'on ne peint pas.</div>`,
   k:{y:'in',q:`On peint 30 m² de murs en deux couches. Un pot couvre 10 m². Combien de pots faut-il ?`,a:['6'],n:6,x:`2 couches : 2 × 30 = 60 m². 60 : 10 = 6 pots.`}},
  {h:`Construire un patron à la règle`,b:`<p>Pour construire le patron d'un cube de 2,8 cm d'arête, on trace <b>6 carrés de 2,8 cm</b> de côté, avec l'équerre pour les angles droits.</p><p>Pour un pavé de 5 cm × 2,5 cm × 1 cm, on trace 2 rectangles de 5 × 2,5, 2 de 5 × 1 et 2 de 2,5 × 1, bien placés.</p><div class="tip">${mascot()}<div>Commencez par la bande centrale (dessus, devant, dessous, derrière), puis ajoutez les deux côtés. Ajoutez des languettes si vous voulez coller le solide.</div></div>`,
   k:{y:'tf',q:`Pour construire le patron d'un cube de 3,6 cm d'arête, il suffit de tracer six rectangles de 3,6 cm sur 2,4 cm.`,a:false,x:`Non. Les six faces du cube sont des carrés de 3,6 cm de côté.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Dépliez une boîte de dentifrice ou de céréales avec lui : observez le patron obtenu et repérez les faces qui vont par paires.</li><li>Sur du papier quadrillé, cherchez ensemble les 11 patrons du cube, puis découpez-les pour vérifier.</li><li>Avant de plier, faites-lui prédire : « quel carré sera le dessus ? »</li><li>Construisez un petit cube de 3 cm pour en faire un dé.</li></ul>`}
  ],
  quiz:[
  {y:'mcq',q:`Laquelle de ces figures est un patron de cube ?`,v:()=>y2g4_cap(y2g4_net([[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]],{s:24}),'A')+y2g4_cap(y2g4_net([[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],{s:24}),'B')+y2g4_cap(y2g4_net([[0,0],[1,0],[2,0],[3,0],[4,0],[0,1]],{s:24}),'C'),c:[`La figure B`,`La figure A`,`La figure C`,`Aucune des trois`],x:`B a une bande de 4 carrés avec un carré au-dessus et un en dessous. A contient un bloc 2 sur 2, C a 5 carrés alignés.`},
  {y:'tf',q:`Cette figure est un patron de cube.`,v:()=>y2g4_net([[0,0],[2,0],[0,1],[1,1],[2,1],[3,1]],{s:34}),a:false,x:`Les deux carrés du haut arrivent tous les deux sur le dessus du cube : il manque le dessous.`},
  {y:'tf',q:`Cette figure « en escalier » est un patron de cube.`,v:()=>y2g4_net([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],{s:34}),a:true,x:`C'est l'un des 11 patrons du cube.`},
  {y:'tf',q:`Cette figure de 6 carrés est un patron de cube.`,v:()=>y2g4_net([[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]],{s:34}),a:false,x:`Le bloc de 2 carrés sur 2 ne peut pas se plier en cube.`},
  {y:'tf',q:`Cette figure est un patron de cube.`,v:()=>y2g4_net([[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],{s:34}),a:true,x:`Une bande de 4 carrés, un carré au-dessus à gauche et un en dessous à droite : le pliage fonctionne.`},
  {y:'in',q:`Quelle est l'aire totale d'un pavé droit de 5 cm sur 3 cm sur 2 cm ? Réponds en cm².`,a:['62'],n:62,x:`2 × (5 × 3 + 5 × 2 + 3 × 2) = 2 × (15 + 10 + 6) = 2 × 31 = 62 cm².`},
  {y:'in',q:`Quelle est l'aire d'une face d'un cube de 4 cm d'arête ? Réponds en cm².`,a:['16'],n:16,x:`Une face est un carré : 4 × 4 = 16 cm².`},
  {y:'in',q:`Quelle est l'aire totale d'un cube de 4,2 cm d'arête ? Réponds en cm².`,a:['105,84'],n:105.84,x:`Une face : 4,2 × 4,2 = 17,64 cm². Six faces : 6 × 17,64 = 105,84 cm².`},
  {y:'mcq',q:`Dans le patron d'un pavé de 8 cm × 4 cm × 3 cm, combien y a-t-il de rectangles de 8 cm sur 4 cm ?`,c:['2','1','4','6'],x:`Le dessus et le dessous mesurent 8 cm sur 4 cm : 2 rectangles.`},
  {y:'mcq',q:`De quoi est formé un patron de pavé droit ?`,c:[`De 6 rectangles superposables deux à deux`,`De 6 carrés tous identiques, toujours`,`De 4 rectangles et 2 triangles`,`De 5 rectangles`],x:`3 paires de faces opposées identiques (un cube est le cas où ce sont 6 carrés).`},
  {y:'pairs',q:`Associe chaque solide à son patron.`,p:[['Cube','6 carrés identiques'],['Pavé droit','3 paires de rectangles'],['Cylindre','2 disques et 1 rectangle'],['Pyramide à base carrée','1 carré et 4 triangles']],x:`Le patron a toujours les mêmes faces que le solide.`},
  {y:'in',q:`On peint les murs d'une chambre : 36 m² en deux couches. Un pot couvre 12 m². Combien de pots faut-il ?`,a:['6'],n:6,x:`2 × 36 = 72 m². 72 : 12 = 6 pots.`},
  {y:'mcq',q:`Que manque-t-il à cette figure pour être un patron de cube ?`,v:()=>y2g4_net([[1,0],[0,1],[1,1],[2,1],[3,1]],{s:34}),c:[`Un carré`,`Deux carrés`,`Rien du tout`,`Un triangle`],x:`Il n'y a que 5 carrés : il manque une face, par exemple sous le 2e carré de la bande.`},
  {y:'in',q:`Une boîte de 20 cm × 10 cm × 5 cm est recouverte de papier sur toutes ses faces. Quelle aire de papier faut-il, en cm² ?`,a:['700'],n:700,x:`2 × (20 × 10 + 20 × 5 + 10 × 5) = 2 × (200 + 100 + 50) = 2 × 350 = 700 cm².`}
  ],
  pp:{d:['« Imagine que tu plies : où va ce carré ? »','« Les deux côtés qui se collent doivent avoir la même longueur. »'],p:['Penser que 6 carrés reliés font toujours un patron de cube.','Oublier une face, ou ne pas mettre les faces superposables face à face dans le patron d\'un pavé.']}},

 /* ===== 3. Contenances ===== */
 {id:'y2g4-3',t:'Unités de contenance',s:'Le litre, ses multiples et sous-multiples',c:'#2bb673',d:'#1f9a5e',
  lesson:[
  {h:`La contenance`,b:`<p>La <b>contenance</b> (ou <b>capacité</b>) d'un récipient est la quantité de liquide qu'il peut contenir.</p><div class="key">L'unité de base de contenance est le <b>litre</b> (l ou L).</div><p>Une bouteille d'eau contient 1,5 l, une brique de lait 1 l, un seau environ 10 l.</p>`,
   k:{y:'mcq',q:`Quelle est l'unité de base pour mesurer une contenance ?`,c:[`Le litre`,`Le mètre`,`Le gramme`,`Le mètre carré`],x:`On mesure les liquides en litres, avec ses multiples et sous-multiples.`}},
  {h:`Multiples et sous-multiples`,b:`${y2g4_tab(['kl','hl','dal','l','dl','cl','ml'],[['kilolitre','hectolitre','décalitre','litre','décilitre','centilitre','millilitre'],['1 000 l','100 l','10 l','1 l','0,1 l','0,01 l','0,001 l']])}<div class="key">Chaque unité est <b>10 fois plus grande</b> que celle de droite : 1 l = 10 dl = 100 cl = 1 000 ml.</div><p>Le kilolitre est peu utilisé : on lui préfère le mètre cube (1 kl = 1 m³).</p>`,
   k:{y:'in',q:`Combien de centilitres y a-t-il dans 1 litre ?`,a:['100'],n:100,x:`1 l = 10 dl = 100 cl.`}},
  {h:`Ordres de grandeur`,b:`${y2g4_tab(['Récipient','Contenance'],[['Cuillère à café','5 ml'],['Verre d\'eau','25 cl'],['Canette de soda','33 cl'],['Brique de lait','1 l'],['Arrosoir de jardin','environ 14 l'],['Douche rapide de 5 min','environ 40 l'],['Citerne de camion','de 9 000 à 30 000 l']])}<p>Ces repères aident à repérer une réponse absurde : une douche de 4 000 l, c'est impossible !</p>`,
   k:{y:'mcq',q:`Quelle est la contenance d'une canette de soda ?`,c:[`33 cl`,`33 l`,`33 ml`,`3,3 dl`],x:`Une canette contient 33 cl, soit un peu plus d'un tiers de litre.`}},
  {h:`Les outils de mesure`,b:`<p>Pour mesurer une contenance, on peut utiliser un récipient dont on connaît la contenance : une tasse, un verre, une bouteille.</p><p>À la maison, l'outil le plus pratique est le <b>verre doseur</b>, gradué en millilitres, centilitres ou décilitres.</p><p>Il existe aussi d'autres unités dans le monde, comme le <b>gallon</b> américain, qui vaut environ 3,8 litres.</p>`,
   k:{y:'tf',q:`Un verre doseur sert à mesurer des contenances.`,a:true,x:`Ses graduations indiquent la quantité de liquide versée.`}},
  {h:`Convertir avec le tableau`,b:`<p>On place le chiffre des unités dans la colonne de l'unité de départ, puis on lit le nombre dans la colonne d'arrivée (en ajoutant des zéros si besoin).</p>${table(['hl','dal','l','dl','cl','ml'],['','','1','3','2',''],2)}<ul><li>132 cl = 1,32 l</li><li>127 ml = 0,127 l</li><li>752,3 hl = 75 230 l</li></ul>`,
   k:{y:'in',q:`Combien de litres font 245 cl ?`,a:['2,45'],n:2.45,x:`1 l = 100 cl, donc 245 cl = 245 : 100 = 2,45 l.`}},
  {h:`Les fractions de litre`,b:`<p>Dans la vie courante, on entend souvent parler de fractions de litre.</p>${y2g4_tab(['Fraction','En cl','En ml'],[[fx('[1/2]')+' l','50 cl','500 ml'],[fx('[1/4]')+' l','25 cl','250 ml'],[fx('[3/4]')+' l','75 cl','750 ml']])}<p>Une bouteille de vin contient 75 cl, soit trois quarts de litre.</p>`,
   k:{y:'in',q:`Combien de centilitres font trois quarts de litre ?`,a:['75'],n:75,x:`1 l = 100 cl. Un quart : 25 cl. Trois quarts : 75 cl.`}},
  {h:`Mesures en plusieurs unités`,b:`<p>Une mesure peut être écrite avec deux unités : on convertit chaque partie dans la même unité, puis on additionne.</p><ul><li>12 l 2 dl = 1 200 cl + 20 cl = 1 220 cl</li><li>3 dl 25 cl = 300 ml + 250 ml = 550 ml</li><li>4 hl 10 dal = 400 l + 100 l = 500 l</li></ul>`,
   k:{y:'in',q:`Combien de centilitres font 2 l et 5 dl ?`,a:['250'],n:250,x:`2 l = 200 cl et 5 dl = 50 cl : 200 + 50 = 250 cl.`}},
  {h:`Comparer et ranger`,b:`<p>Pour comparer des contenances, on les convertit d'abord <b>dans la même unité</b>.</p><p>Exemple : 35 cl ; 4 dl ; 99 ml ; 423 ml ; un quart de litre. En ml : 350 ; 400 ; 99 ; 423 ; 250.</p><div class="key">99 ml &lt; ${fx('[1/4]')} l &lt; 35 cl &lt; 4 dl &lt; 423 ml</div>`,
   k:{y:'order',q:`Range ces contenances de la plus petite à la plus grande.`,items:['80 ml','1/4 l','3 dl','45 cl'],sep:'<',x:`En ml : 80 ; 250 ; 300 ; 450.`}},
  {h:`Problèmes de contenance`,b:`<p><b>Julie</b> doit verser un demi-litre de lait avec un verre de 10 cl. Un demi-litre = 50 cl, et 50 : 10 = <b>5 verres</b>.</p><p><b>Anniversaire de Paul</b> : bouteilles de 1 l, verres de 20 cl. Une bouteille sert 100 : 20 = 5 verres. Pour 7 personnes à 2 verres, il faut 14 verres : 2 bouteilles ne suffisent pas (10 verres), il en faut <b>3</b>.</p><div class="warn">Quand on compte des objets à acheter, on arrondit toujours au-dessus.</div>`,
   k:{y:'in',q:`Une bouteille de 1,5 l sert des verres de 25 cl. Combien de verres peut-on remplir ?`,a:['6'],n:6,x:`1,5 l = 150 cl. 150 : 25 = 6 verres.`}},
  {h:`La menthe à l'eau`,b:`<p>Un verre contient 24 cl. Il faut ${fx('[1/8]')} de sirop pour ${fx('[7/8]')} d'eau. Combien de verres avec une bouteille de 0,75 l de sirop ?</p><ul><li>Sirop dans un verre : 24 : 8 = 3 cl.</li><li>Bouteille : 0,75 l = 75 cl.</li><li>Nombre de verres : 75 : 3 = <b>25 verres</b>.</li></ul>`,
   k:{y:'in',q:`Un verre de 20 cl contient un quart de sirop. Combien de cl de sirop contient-il ?`,a:['5'],n:5,x:`20 : 4 = 5 cl.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>En cuisine, mesurez ensemble au verre doseur : 25 cl de lait, un demi-litre d'eau.</li><li>Lisez les étiquettes (33 cl, 1,5 l, 75 cl) et rangez les bouteilles de la plus petite à la plus grande contenance.</li><li>Remplissez une bouteille de 1 l avec un verre : combien de verres faut-il ?</li><li>Faites deviner la contenance d'un seau ou d'un arrosoir, puis vérifiez.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Combien de litres font 923,7 dl ?`,a:['92,37'],n:92.37,x:`1 l = 10 dl : 923,7 : 10 = 92,37 l.`},
  {y:'in',q:`Combien de litres font 81,7 dal ?`,a:['817'],n:817,x:`1 dal = 10 l : 81,7 × 10 = 817 l.`},
  {y:'in',q:`Combien de litres font 9 781 ml ?`,a:['9,781'],n:9.781,x:`1 l = 1 000 ml : 9 781 : 1 000 = 9,781 l.`},
  {y:'in',q:`Combien de litres font 7 hl ?`,a:['700'],n:700,x:`1 hl = 100 l : 7 × 100 = 700 l.`},
  {y:'order',q:`Range ces contenances de la plus petite à la plus grande.`,items:['682 cl','6,91 l','9 781 ml','923,7 dl','7 hl','81,7 dal'],sep:'<',x:`En litres : 6,82 ; 6,91 ; 9,781 ; 92,37 ; 700 ; 817.`},
  {y:'in',q:`Une baignoire contient 2,4 hl d'eau. Combien de bouteilles de 1,5 l peut-on remplir avec ?`,a:['160'],n:160,x:`2,4 hl = 240 l. 240 : 1,5 = 160 bouteilles.`},
  {y:'mcq',q:`Quelle quantité d'eau utilise environ une douche rapide de 5 minutes ?`,c:['40 l','400 l','4 000 l','4 l'],x:`Environ 40 litres : un bain en demande bien plus (150 l environ).`},
  {y:'mcq',q:`Quelle quantité de lait une vache produit-elle environ par jour ?`,c:['25 l','25 dl','25 hl','25 cl'],x:`Environ 25 litres par jour.`},
  {y:'mcq',q:`Quelle est la contenance la plus vraisemblable d'un arrosoir de jardin ?`,c:['14 l','14 dl','140 l','14 cl'],x:`14 dl (1,4 l) serait trop petit, 140 l impossible à porter.`},
  {y:'in',q:`Zoé prend 4 cuillerées de sirop de 5 ml par jour pendant 10 jours. Le sirop est vendu en flacons de 150 ml. Combien de flacons faut-il acheter ?`,a:['2'],n:2,x:`4 × 5 × 10 = 200 ml. Un flacon ne suffit pas (150 ml), il en faut 2.`},
  {y:'in',q:`M. Perrin vide un bassin : il remplit deux citernes de 3 hl et 10 arrosoirs de 6 l, puis arrose 20 minutes avec un tuyau qui débite 5 l par minute. Combien de litres a-t-il retirés en tout ?`,a:['760'],n:760,x:`2 × 300 = 600 l ; 10 × 6 = 60 l ; 20 × 5 = 100 l. Total : 600 + 60 + 100 = 760 l.`},
  {y:'tf',q:`1 dl est égal à 10 cl.`,a:true,x:`Le décilitre est 10 fois plus grand que le centilitre.`},
  {y:'tf',q:`1 hl est égal à 10 l.`,a:false,x:`1 hl = 100 l. C'est le décalitre qui vaut 10 l.`},
  {y:'pairs',q:`Associe chaque unité à sa valeur en litres.`,p:[['1 kl','1 000 l'],['1 hl','100 l'],['1 dal','10 l'],['1 dl','0,1 l'],['1 ml','0,001 l']],x:`On multiplie ou on divise par 10 à chaque rang du tableau.`},
  {y:'in',q:`Combien de décalitres font 50 hl et 1 dal ?`,a:['501'],n:501,x:`50 hl = 500 dal, plus 1 dal : 501 dal.`}
  ],
  pp:{d:['« Avant de comparer, mets tout dans la même unité. »','« Est-ce que ta réponse est possible dans la vraie vie ? »'],p:['Décaler la virgule du mauvais côté (132 cl = 132 000 l au lieu de 1,32 l).','Oublier d\'arrondir au-dessus quand on achète des bouteilles.']}},

 /* ===== 4. Volumes et relation ===== */
 {id:'y2g4-4',t:'Unités de volume',s:'m³, dm³, cm³ et le lien avec le litre',c:'#ff5fa2',d:'#d9407f',
  lesson:[
  {h:`Mesurer un volume`,b:`<p>Le <b>volume</b> d'un solide est la mesure de l'espace qu'il occupe. Pour le mesurer, on compte combien de <b>cubes unités</b> il contient.</p><div class="vis">${y2g4_pave(4,3,2,{grid:1})}</div><p>Ce pavé contient 4 × 3 = 12 cubes par couche, et 2 couches : <b>24 cubes</b>. Si chaque cube a 1 cm d'arête, le volume est 24 cm³.</p>`,
   k:{y:'in',q:`Combien de petits cubes forment ce pavé ?`,v:()=>y2g4_pave(3,2,2,{grid:1}),a:['12'],n:12,x:`3 × 2 = 6 cubes par couche, 2 couches : 12 cubes.`}},
  {h:`Le mètre cube et ses cousins`,b:`<p>L'unité de volume usuelle est le <b>mètre cube</b> (m³) : c'est le volume d'un cube de 1 m d'arête.</p><ul><li>1 dm³ : volume d'un cube de 1 dm (10 cm) d'arête.</li><li>1 cm³ : volume d'un cube de 1 cm d'arête, comme un petit dé à jouer.</li></ul><p>Il existe aussi km³, hm³, dam³ et mm³.</p><div class="warn">Le petit « ³ » rappelle qu'on multiplie <b>trois</b> longueurs : longueur, largeur, hauteur.</div>`,
   k:{y:'mcq',q:`Que représente 1 cm³ ?`,c:[`Le volume d'un cube de 1 cm d'arête`,`L'aire d'un carré de 1 cm de côté`,`Une longueur de 3 cm`,`Le volume d'un cube de 3 cm d'arête`],x:`Le cm³ est le volume d'un cube de 1 cm sur 1 cm sur 1 cm.`}},
  {h:`Pourquoi 1 000 ?`,b:`<p>Dans un cube de 1 m d'arête, on peut ranger 10 cubes de 1 dm dans la longueur, 10 dans la largeur et 10 couches en hauteur.</p><div class="key">10 × 10 × 10 = 1 000, donc 1 m³ = 1 000 dm³ et 1 dm³ = 1 000 cm³.</div><p>Chaque unité de volume est <b>1 000 fois plus grande</b> que l'unité juste en dessous, et 1 000 fois plus petite que celle du dessus.</p>`,
   k:{y:'in',q:`Combien de cm³ y a-t-il dans 1 dm³ ?`,a:['1 000','1000'],n:1000,x:`1 dm = 10 cm, donc 1 dm³ = 10 × 10 × 10 = 1 000 cm³.`}},
  {h:`Le tableau à trois colonnes`,b:`<p>Comme on passe d'une unité à l'autre par 1 000, le tableau de conversion a <b>3 colonnes par unité</b>.</p>${table(['c','d','u','c','d','u','c','d','u'],['','','0','7','5','0','','',''],6,['m³','dm³','cm³'])}<p>On écrit 0,75 m³ : le 0 des unités dans la colonne u des m³, puis 7 et 5 à sa droite. On lit jusqu'à la colonne u des dm³ : <b>0,75 m³ = 750 dm³</b>.</p>`,
   k:{y:'in',q:`Combien de dm³ font 3,4 m³ ?`,a:['3 400','3400'],n:3400,x:`1 m³ = 1 000 dm³ : 3,4 × 1 000 = 3 400 dm³.`}},
  {h:`Exemples de conversions`,b:`<ul><li>12 m³ = 12 000 dm³</li><li>1 200 dm³ = 1,2 m³</li><li>25,7 cm³ = 25 700 mm³</li><li>12 456 mm³ = 12,456 cm³</li><li>10 mm³ = 0,01 cm³ = 0,000 01 dm³</li></ul><div class="key">Vers une unité plus petite, on multiplie par 1 000. Vers une unité plus grande, on divise par 1 000.</div>`,
   k:{y:'in',q:`Combien de cm³ font 4 500 mm³ ?`,a:['4,5'],n:4.5,x:`1 cm³ = 1 000 mm³ : 4 500 : 1 000 = 4,5 cm³.`}},
  {h:`Le litre et le décimètre cube`,b:`<div class="vis">${y2g4_pave(3,3,3,{dims:['1 dm','1 dm','1 dm'],sc:30})}</div><div class="key">Un litre est la quantité de liquide que peut contenir un cube de 1 dm d'arête : <b>1 l = 1 dm³</b>.</div><p>Vérifiez avec une brique de lait de 9 cm × 5,9 cm × 19,2 cm : 9 × 5,9 × 19,2 ≈ 1 019 cm³, soit environ 1 dm³, donc environ 1 l.</p>`,
   k:{y:'tf',q:`Un cube de 10 cm d'arête peut contenir 1 litre d'eau.`,a:true,x:`10 cm = 1 dm. Le cube a un volume de 1 dm³ = 1 l.`}},
  {h:`Les correspondances à connaître`,b:`${y2g4_tab(['Volume','Contenance'],[['1 m³','1 000 l (= 1 kl)'],['1 dm³','1 l'],['1 cm³','1 ml']])}<p>Le tableau des volumes et celui des contenances se superposent : le <b>litre</b> est sous la colonne u des <b>dm³</b>, le <b>ml</b> sous celle des <b>cm³</b>, et le kl sous celle des m³.</p>`,
   k:{y:'in',q:`Combien de litres font 2,5 m³ ?`,a:['2 500','2500'],n:2500,x:`1 m³ = 1 000 l : 2,5 × 1 000 = 2 500 l.`}},
  {h:`La méthode : passer par le dm³`,b:`<p>Pour passer d'un volume à une contenance (ou l'inverse), on passe par le dm³, qui vaut 1 l.</p><ul><li>53,1 m³ = 53 100 dm³ = 53 100 l = 5 310 000 cl</li><li>250 l = 250 dm³ = 0,25 m³</li><li>97 dm³ = 97 l = 9,7 dal</li></ul><div class="key">m³ → dm³ → litre, ou litre → dm³ → m³</div>`,
   k:{y:'in',q:`Combien de cm³ font 6,2 cl ?`,a:['62'],n:62,x:`6,2 cl = 62 ml et 1 ml = 1 cm³ : 62 cm³.`}},
  {h:`Problèmes de volume`,b:`<p><b>La citerne</b> : une citerne de fioul de 3 m³ est à moitié pleine. Pour la remplir, il faut la moitié de 3 m³, soit 1,5 m³ = <b>1 500 l</b>.</p><p><b>L'éléphant</b> boit 2 hl par jour. Une mare de 10 m³ contient 10 000 l = 100 hl. Il la vide en 100 : 2 = <b>50 jours</b>.</p><div class="tip">${mascot()}<div>Dans un problème, convertissez d'abord toutes les données dans la même unité, puis calculez.</div></div>`,
   k:{y:'in',q:`Une cuve de 4 m³ est à moitié pleine. Combien de litres faut-il pour la remplir ?`,a:['2 000','2000'],n:2000,x:`La moitié de 4 m³ : 2 m³ = 2 000 l.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Fabriquez un cube de 10 cm d'arête en carton, rendez-le étanche avec un sac plastique, et versez 1 l d'eau : il est plein !</li><li>Montrez qu'un dé à jouer fait à peu près 1 cm³, soit 1 ml.</li><li>Avec des morceaux de sucre, construisez des pavés et comptez les cubes.</li><li>Lisez une facture d'eau : la consommation est en m³. Combien de litres cela fait-il ?</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Combien de dm³ font 70,4 m³ ?`,a:['70 400','70400'],n:70400,x:`70,4 × 1 000 = 70 400 dm³.`},
  {y:'in',q:`Combien de hm³ font 5 248 dam³ ?`,a:['5,248'],n:5.248,x:`1 hm³ = 1 000 dam³ : 5 248 : 1 000 = 5,248 hm³.`},
  {y:'in',q:`Combien de dm³ font 10 200 mm³ ?`,a:['0,0102'],n:0.0102,x:`1 dm³ = 1 000 000 mm³ : 10 200 mm³ = 10,2 cm³ = 0,0102 dm³.`},
  {y:'in',q:`Combien de dam³ font 0,02 hm³ ?`,a:['20'],n:20,x:`1 hm³ = 1 000 dam³ : 0,02 × 1 000 = 20 dam³.`},
  {y:'in',q:`Combien de cm³ font 0,5236 dm³ ?`,a:['523,6'],n:523.6,x:`0,5236 × 1 000 = 523,6 cm³.`},
  {y:'in',q:`Combien de cm³ font 21 l ?`,a:['21 000','21000'],n:21000,x:`21 l = 21 dm³ = 21 000 cm³.`},
  {y:'in',q:`Combien de m³ font 5,2 hl ?`,a:['0,52'],n:0.52,x:`5,2 hl = 520 l = 520 dm³ = 0,52 m³.`},
  {y:'in',q:`Combien de litres font 54 dm³ ?`,a:['54'],n:54,x:`1 dm³ = 1 l : 54 l.`},
  {y:'in',q:`Combien de décalitres font 0,1 m³ ?`,a:['10'],n:10,x:`0,1 m³ = 100 dm³ = 100 l = 10 dal.`},
  {y:'in',q:`Combien de petits cubes forment ce pavé ?`,v:()=>y2g4_pave(4,2,3,{grid:1}),a:['24'],n:24,x:`4 × 2 = 8 cubes par couche, 3 couches : 24 cubes.`},
  {y:'in',q:`Yani veut construire un grand cube avec 5 petits cubes sur chaque arête. Combien de petits cubes doit-il prévoir ?`,a:['125'],n:125,x:`5 × 5 × 5 = 125 petits cubes.`},
  {y:'in',q:`La première couche d'un pavé compte 10 petits cubes. Le pavé complet en compte 40. Combien de couches a-t-il ?`,a:['4'],n:4,x:`40 : 10 = 4 couches : le pavé a 4 cubes de haut.`},
  {y:'pairs',q:`Associe chaque objet au volume qui lui convient.`,p:[['Un dé à jouer','1 cm³'],['Une cuillère à café','5 cm³'],['Une bouteille d\'eau','1,5 dm³'],['Une piscine municipale','750 m³']],x:`Pensez aux repères : 1 cm³ = 1 ml, 1 dm³ = 1 l.`},
  {y:'mcq',q:`Un château d'eau plein contient 1 000 m³. Le village consomme 260 × 330 l par jour. Pendant quel jour le château d'eau se vide-t-il ?`,c:[`Le 12e jour`,`Le 11e jour`,`Le 3e jour`,`Le 120e jour`],x:`260 × 330 = 85 800 l par jour. 1 000 m³ = 1 000 000 l. 1 000 000 : 85 800 ≈ 11,7 : 11 jours complets, puis il se vide pendant le 12e jour.`},
  {y:'in',q:`Le bassin pour enfants d'une piscine contient 32 000 l. Quel est son volume en m³ ?`,a:['32'],n:32,x:`32 000 l = 32 000 dm³ = 32 m³.`}
  ],
  pp:{d:['« Pour les volumes, on saute de 1 000 en 1 000 : trois colonnes par unité. »','« Un litre, c\'est un cube de 10 cm de côté. »'],p:['Multiplier par 10 ou par 100 au lieu de 1 000 entre deux unités de volume.','Confondre m³ et litre : 1 m³ vaut 1 000 l, pas 1 l.']}},

 /* ===== 5. Pavé et cube ===== */
 {id:'y2g4-5',t:'Volume du pavé et du cube',s:'L × l × h et c × c × c',c:'#16b8c4',d:'#0f96a0',
  lesson:[
  {h:`Compter les cubes`,b:`<div class="vis">${y2g4_pave(4,3,2,{grid:1,dims:['4 m','3 m','2 m']})}</div><p>On peut ranger 4 cubes de 1 m dans la longueur et 3 dans la largeur : la couche du fond compte 4 × 3 = 12 cubes. On empile 2 couches : 12 × 2 = <b>24 cubes</b>.</p><p>Le volume est donc <b>24 m³</b>. On a simplement multiplié la longueur par la largeur par la hauteur.</p>`,
   k:{y:'in',q:`Combien de cubes unités contient ce pavé ?`,v:()=>y2g4_pave(5,2,3,{grid:1}),a:['30'],n:30,x:`5 × 2 = 10 cubes par couche, 3 couches : 30 cubes.`}},
  {h:`La formule du pavé droit`,b:`<div class="key">Volume du pavé droit : <b>V = L × l × h</b>, les trois dimensions étant dans la <b>même unité</b>.</div><div class="vis">${y2g4_pave(5,3,2,{dims:['5 cm','3 cm','2 cm']})}</div><p>V = 5 cm × 3 cm × 2 cm = <b>30 cm³</b>.</p>`,
   k:{y:'in',q:`Quel est le volume d'un pavé droit de 6 cm sur 4 cm sur 2,5 cm ? Réponds en cm³.`,a:['60'],n:60,x:`6 × 4 × 2,5 = 24 × 2,5 = 60 cm³.`}},
  {h:`Aire de la base × hauteur`,b:`<p>On peut aussi calculer d'abord l'<b>aire de la base</b>, puis multiplier par la hauteur.</p><div class="key">V = A<sub>base</sub> × h</div><p>Pour le pavé de 5 cm × 3 cm × 2 cm : aire de la base = 5 × 3 = 15 cm², puis V = 15 cm² × 2 cm = 30 cm³.</p><p>Cette deuxième façon est très utile : elle marche aussi pour les prismes et les cylindres.</p>`,
   k:{y:'in',q:`Un pavé a une base de 12 cm² et une hauteur de 7 cm. Quel est son volume en cm³ ?`,a:['84'],n:84,x:`12 × 7 = 84 cm³.`}},
  {h:`Attention aux unités`,b:`<p>Calculer le volume d'un pavé de 5 dm de long, 3 cm de large et 4 cm de haut.</p><ul><li>On convertit : 5 dm = 50 cm.</li><li>V = 50 × 3 × 4 = <b>600 cm³</b>.</li></ul><div class="warn">Multiplier 5 × 3 × 4 = 60 sans convertir donne un résultat faux : vérifiez toujours les unités avant de calculer.</div>`,
   k:{y:'mcq',q:`Quel est le volume d'un pavé de 2 m sur 50 cm sur 1 m ?`,c:['1 m³','100 m³','2,5 m³','0,1 m³'],x:`50 cm = 0,5 m. V = 2 × 0,5 × 1 = 1 m³.`}},
  {h:`Le volume du cube`,b:`<div class="key">Volume du cube d'arête c : <b>V = c × c × c</b></div><div class="vis">${y2g4_pave(3,3,3,{dims:['5 cm','5 cm','5 cm'],sc:28})}</div><p>Pour un cube de 5 cm d'arête : V = 5 × 5 × 5 = 25 × 5 = <b>125 cm³</b>.</p><div class="warn">Ce n'est pas 3 × 5 = 15 : on multiplie l'arête trois fois par elle-même.</div>`,
   k:{y:'in',q:`Quel est le volume d'un cube de 4 cm d'arête ? Réponds en cm³.`,a:['64'],n:64,x:`4 × 4 × 4 = 16 × 4 = 64 cm³.`}},
  {h:`Du volume à la contenance`,b:`<p>Une piscine mesure 25 m de long, 18 m de large et 3 m de profondeur.</p><ul><li>V = 25 × 18 × 3 = <b>1 350 m³</b>.</li><li>On la remplit aux ${fx('[2/3]')} : 1 350 × 2 : 3 = 900 m³.</li><li>900 m³ = 900 000 dm³ = <b>900 000 l</b>.</li></ul>`,
   k:{y:'in',q:`Un aquarium mesure 70 cm de long, 42 cm de large et 50 cm de haut. Combien de litres contient-il quand il est plein ?`,a:['147'],n:147,x:`70 × 42 × 50 = 147 000 cm³ = 147 dm³ = 147 l.`}},
  {h:`Trouver une dimension manquante`,b:`<p>Un pavé a le même volume qu'un cube de 6 dm d'arête. Sa longueur est 12 dm et sa largeur 4 dm. Quelle est sa hauteur ?</p><ul><li>Volume du cube : 6 × 6 × 6 = 216 dm³.</li><li>h = V : (L × l) = 216 : (12 × 4) = 216 : 48 = <b>4,5 dm</b>.</li></ul><div class="key">h = V : (L × l)</div>`,
   k:{y:'in',q:`Un pavé a un volume de 120 cm³, une longueur de 6 cm et une largeur de 4 cm. Quelle est sa hauteur en cm ?`,a:['5'],n:5,x:`120 : (6 × 4) = 120 : 24 = 5 cm.`}},
  {h:`La hauteur de l'eau`,b:`<p>Un cube de 6 cm d'arête est plein d'eau : 216 cm³. On verse cette eau dans un pavé de 9 cm sur 3 cm. L'eau monte à 216 : (9 × 3) = 216 : 27 = <b>8 cm</b>.</p><p>Une citerne de 2 m sur 1,5 m : si on enlève 1,5 m³, le niveau baisse de 1,5 : (2 × 1,5) = 1,5 : 3 = <b>0,5 m</b>.</p>`,
   k:{y:'in',q:`On verse 600 cm³ d'eau dans un bac de 10 cm sur 12 cm. À quelle hauteur monte l'eau, en cm ?`,a:['5'],n:5,x:`600 : (10 × 12) = 600 : 120 = 5 cm.`}},
  {h:`Les solides composés`,b:`<p>Pour un solide fait de plusieurs pavés accolés, on le <b>découpe</b> en pavés, on calcule chaque volume, puis on additionne.</p><div class="vis">${y2g4_marche()}</div><p>La ligne rouge coupe le solide en deux pavés : un bas de 6 cm × 3 cm × 2 cm, et un haut de 3 cm × 3 cm × 2 cm, posé à gauche.</p>`,
   k:{y:'in',q:`Quel est le volume de ce solide en cm³ ?`,v:()=>y2g4_marche(),a:['54'],n:54,x:`Pavé du bas : 6 × 3 × 2 = 36 cm³. Pavé du haut : 3 × 3 × 2 = 18 cm³. Total : 54 cm³.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Mesurez une boîte à chaussures avec lui et calculez son volume. Combien de litres de sable pourrait-elle contenir ?</li><li>Avec des morceaux de sucre, construisez un cube de 2 sur 2 sur 2, puis de 3 sur 3 sur 3 : 8, puis 27 sucres.</li><li>Faites écrire l'unité à chaque ligne de calcul : cm × cm × cm = cm³.</li><li>Dans le bain, regardez de combien l'eau monte quand on plonge un objet.</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Quel est le volume d'un pavé droit de 8 cm sur 5 cm sur 3 cm ? Réponds en cm³.`,a:['120'],n:120,x:`8 × 5 × 3 = 120 cm³.`},
  {y:'in',q:`Quel est le volume d'un cube de 3 cm d'arête ? Réponds en cm³.`,a:['27'],n:27,x:`3 × 3 × 3 = 27 cm³.`},
  {y:'in',q:`Quel est le volume d'un cube de 10 cm d'arête ? Réponds en cm³.`,a:['1 000','1000'],n:1000,x:`10 × 10 × 10 = 1 000 cm³, soit 1 dm³ ou 1 l.`},
  {y:'in',q:`Quel est le volume d'un coffre de 2,5 m sur 2 m sur 1,2 m ? Réponds en m³.`,a:['6'],n:6,x:`2,5 × 2 = 5 ; 5 × 1,2 = 6 m³.`},
  {y:'in',q:`Un pavé a une base de 35 cm² et une hauteur de 4 cm. Quel est son volume en cm³ ?`,a:['140'],n:140,x:`35 × 4 = 140 cm³.`},
  {y:'in',q:`Un pavé de 216 dm³ a une longueur de 12 dm et une largeur de 4 dm. Quelle est sa hauteur en dm ?`,a:['4,5'],n:4.5,x:`216 : (12 × 4) = 216 : 48 = 4,5 dm.`},
  {y:'in',q:`Un pavé a un volume de 90 cm³, une largeur de 3 cm et une hauteur de 5 cm. Quelle est sa longueur en cm ?`,a:['6'],n:6,x:`90 : (3 × 5) = 90 : 15 = 6 cm.`},
  {y:'in',q:`Un aquarium de 58 cm sur 32 cm est rempli d'eau sur 20 cm de haut. Combien de litres d'eau contient-il ?`,a:['37,12'],n:37.12,x:`58 × 32 × 20 = 37 120 cm³ = 37,12 dm³ = 37,12 l.`},
  {y:'in',q:`Un bassin de 10 m sur 5 m sur 2 m est rempli aux trois quarts. Combien de litres d'eau contient-il ?`,a:['75 000','75000'],n:75000,x:`10 × 5 × 2 = 100 m³. Trois quarts : 75 m³ = 75 000 l.`},
  {y:'mcq',q:`Quel est le volume d'un pavé de 1 m sur 20 cm sur 30 cm ?`,c:['60 dm³','600 dm³','6 dm³','6 000 dm³'],x:`En dm : 10 × 2 × 3 = 60 dm³.`},
  {y:'tf',q:`Si on double l'arête d'un cube, son volume est multiplié par 2.`,a:false,x:`Il est multiplié par 2 × 2 × 2 = 8. Par exemple 1 cm³ devient 8 cm³.`},
  {y:'in',q:`Un pavé a une longueur de 7 cm, une largeur de 4 cm et un volume de 84 cm³. Quelle est sa hauteur en cm ?`,a:['3'],n:3,x:`84 : (7 × 4) = 84 : 28 = 3 cm.`},
  {y:'in',q:`On verse l'eau d'un cube plein de 10 cm d'arête dans un bac de 20 cm sur 10 cm. À quelle hauteur monte l'eau, en cm ?`,a:['5'],n:5,x:`Volume : 1 000 cm³. Hauteur : 1 000 : (20 × 10) = 5 cm.`},
  {y:'mcq',q:`Quelle formule donne le volume d'un cube d'arête c ?`,c:['c × c × c','c × c','4 × c','6 × c × c'],x:`c × c est l'aire d'une face, 6 × c × c l'aire totale, 4 × c le périmètre d'une face.`},
  {y:'in',q:`Combien de dm³ font 1 080 cm³ ?`,a:['1,08'],n:1.08,x:`1 080 : 1 000 = 1,08 dm³.`}
  ],
  pp:{d:['« Toutes les longueurs dans la même unité, et seulement après on multiplie. »','« Combien de cubes dans une couche ? Combien de couches ? »'],p:['Calculer c × 3 au lieu de c × c × c pour le cube.','Mélanger les unités (m et cm) dans la même multiplication.']}},

 /* ===== 6. Cylindre et prisme ===== */
 {id:'y2g4-6',t:'Cylindre et prisme droit',s:'Aire de la base × hauteur',c:'#8b5cf6',d:'#6d3fd6',
  lesson:[
  {h:`Le cylindre de révolution`,b:`<div class="vis">${y2g4_cyl(2,4,{r:'rayon',h:'hauteur'})}</div><p>Un <b>cylindre de révolution</b> est le solide obtenu quand un rectangle tourne autour d'un de ses côtés. Il a :</p><ul><li>deux <b>bases</b> : des disques parallèles et superposables (même rayon) ;</li><li>une <b>surface latérale</b> : un rectangle « enroulé » autour des bases.</li></ul><p>La <b>hauteur</b> est le segment qui joint les centres des deux bases ; elle est perpendiculaire aux bases.</p>`,
   k:{y:'mcq',q:`Quelle est la forme des bases d'un cylindre de révolution ?`,c:[`Deux disques de même rayon`,`Deux carrés`,`Un disque et un point`,`Deux rectangles`],x:`Les deux bases sont des disques parallèles et superposables.`}},
  {h:`Le patron du cylindre`,b:`<div class="vis">${y2g4_netCyl(2,5,{lab:['2 × π × r','h']})}</div><p>Le patron est formé de <b>deux disques</b> et d'un <b>rectangle</b>.</p><div class="key">La longueur du rectangle est égale au <b>périmètre du disque</b> : 2 × π × r. Sa largeur est la hauteur du cylindre.</div><p>Pour un rayon de 2 cm : 2 × 3,14 × 2 ≈ 12,56 cm.</p>`,
   k:{y:'in',q:`Le cylindre a un rayon de 3 cm. Quelle est la longueur du rectangle de son patron, en cm, avec π ≈ 3,14 ?`,a:['18,84'],n:18.84,x:`2 × 3,14 × 3 = 18,84 cm.`}},
  {h:`Rappel : l'aire du disque`,b:`<div class="key">Aire du disque de rayon r : <b>A = π × r × r</b> (on note aussi π × r²)</div><p>Pour un rayon de 2 cm : A = π × 2 × 2 = 4π cm², soit environ 3,14 × 4 = 12,56 cm².</p><p>On peut garder la <b>valeur exacte</b> (4π) ou donner une <b>valeur approchée</b> avec π ≈ 3,14 ou la touche π de la calculatrice.</p>`,
   k:{y:'in',q:`Quelle est l'aire d'un disque de 5 cm de rayon, en cm², avec π ≈ 3,14 ?`,a:['78,5'],n:78.5,x:`3,14 × 5 × 5 = 3,14 × 25 = 78,5 cm².`}},
  {h:`Le volume du cylindre`,b:`<div class="key">Volume du cylindre : <b>V = aire de la base × hauteur = π × r × r × h</b></div><p>Exemple : rayon 2 cm, hauteur 4 cm.</p><ul><li>Aire de la base : 4π ≈ 12,56 cm².</li><li>V = 4π × 4 = 16π cm³ (valeur exacte) ≈ 12,56 × 4 = <b>50,24 cm³</b> (valeur approchée).</li></ul>`,
   k:{y:'in',q:`Quel est le volume d'un cylindre de rayon 1 cm et de hauteur 10 cm, en cm³, avec π ≈ 3,14 ?`,a:['31,4'],n:31.4,x:`3,14 × 1 × 1 × 10 = 31,4 cm³.`}},
  {h:`La canette et le bocal`,b:`<p><b>Canette</b> : rayon 3 cm, hauteur 11 cm. Base : 9π cm². V = 9π × 11 = 99π ≈ 311 cm³. Comme 10 cm³ = 1 cl, sa contenance est d'environ <b>31,1 cl</b>.</p><p><b>Bocal</b> : hauteur 6 dm, rayon 50 cm. On met tout en dm : r = 5 dm. V = π × 5 × 5 × 6 = <b>150π dm³</b> ≈ 471,2 dm³, soit environ 471 l.</p>`,
   k:{y:'mcq',q:`Un cylindre a un rayon de 5 dm et une hauteur de 6 dm. Quelle est la valeur exacte de son volume ?`,c:[`150π dm³`,`30π dm³`,`60π dm³`,`25π dm³`],x:`π × 5 × 5 × 6 = 150π dm³.`}},
  {h:`Le prisme droit`,b:`<div class="vis">${y2g4_prisme(4,3,5)}</div><p>Un <b>prisme droit</b> a :</p><ul><li>deux <b>bases</b> parallèles et superposables, qui sont des polygones (triangles, quadrilatères…) ;</li><li>des <b>faces latérales</b> qui sont des rectangles.</li></ul><div class="key">Un pavé droit est un prisme droit dont les bases sont des rectangles.</div>`,
   k:{y:'tf',q:`Un pavé droit est un prisme droit.`,a:true,x:`Ses bases sont des rectangles et ses faces latérales aussi.`}},
  {h:`Le patron du prisme`,b:`<div class="vis">${y2g4_netPrisme(4)}</div><p>Un prisme droit à base triangulaire a <b>2 bases triangulaires</b> superposables et <b>3 faces latérales</b> rectangulaires.</p><p>Dans le patron, les 3 rectangles ont la même hauteur (celle du prisme), et leurs largeurs sont les 3 côtés du triangle. D'autres patrons sont possibles.</p>`,
   k:{y:'in',q:`Combien de faces possède un prisme droit à base triangulaire ?`,a:['5'],n:5,x:`2 bases triangulaires et 3 faces latérales : 5 faces.`}},
  {h:`Le volume du prisme droit`,b:`<div class="key">Volume du prisme droit : <b>V = aire de la base × hauteur du prisme</b></div><div class="vis">${y2g4_prisme(4,3,5,{dims:['4 cm','3 cm','5 cm']})}</div><p>La base est un triangle rectangle de côtés 4 cm et 3 cm : aire = 4 × 3 : 2 = 6 cm². Le prisme a une hauteur de 5 cm : V = 6 × 5 = <b>30 cm³</b>.</p>`,
   k:{y:'in',q:`Un prisme droit a une base de 8 cm² et une hauteur de 9 cm. Quel est son volume en cm³ ?`,a:['72'],n:72,x:`8 × 9 = 72 cm³.`}},
  {h:`Le volume d'air dans une tente`,b:`<div class="vis">${y2g4_maison()}</div><p>La base est un triangle (le toit) posé sur un rectangle.</p><ul><li>Toit : base 150 cm, hauteur 50 − 40 = 10 cm, aire 150 × 10 : 2 = 750 cm².</li><li>Rectangle : 150 × 40 = 6 000 cm².</li><li>Base : 6 750 cm². V = 6 750 × 60 = 405 000 cm³ = <b>405 l</b>.</li></ul>`,
   k:{y:'in',q:`Quelle est l'aire, en cm², d'un triangle de base 120 cm et de hauteur 30 cm ?`,a:['1 800','1800'],n:1800,x:`120 × 30 : 2 = 1 800 cm².`}},
  {h:`Bases en parallélogramme ou en trapèze`,b:`<p>Il suffit de connaître l'aire de la base :</p><ul><li>Parallélogramme : <b>base × hauteur</b>. Base 4 cm, hauteur 2,5 cm : 10 cm². Prisme de 6 cm : V = 60 cm³.</li><li>Trapèze : <b>(grande base + petite base) × hauteur : 2</b>. Bases 6 cm et 4 cm, hauteur 3 cm : 15 cm².</li></ul>`,
   k:{y:'in',q:`Un prisme a pour base un trapèze de 15 cm² et une hauteur de 10 cm. Quel est son volume en cm³ ?`,a:['150'],n:150,x:`15 × 10 = 150 cm³.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Déroulez l'étiquette d'une boîte de conserve : c'est un rectangle dont la longueur fait le tour de la boîte.</li><li>Mesurez une canette, calculez son volume et comparez avec les 33 cl de l'étiquette.</li><li>Cherchez des prismes à la maison : barre chocolatée triangulaire, crayon à 6 pans, toit de maison.</li><li>Faites dire la phrase magique : « aire de la base fois hauteur ».</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Quel est le volume d'un cylindre de rayon 3 cm et de hauteur 5 cm, en cm³, avec π ≈ 3,14 ?`,a:['141,3'],n:141.3,x:`3,14 × 3 × 3 × 5 = 3,14 × 45 = 141,3 cm³.`},
  {y:'in',q:`Quel est le volume d'un cylindre de rayon 3,5 m et de hauteur 8 m, en m³, avec π ≈ 3,14 ?`,a:['307,72'],n:307.72,x:`3,5 × 3,5 = 12,25 ; 3,14 × 12,25 × 8 = 307,72 m³.`},
  {y:'in',q:`Un cylindre a un rayon de 5 mm et une hauteur de 3 mm. Quelle est l'aire de sa face latérale, en mm², avec π ≈ 3,14 ?`,a:['94,2'],n:94.2,x:`Périmètre de la base : 2 × 3,14 × 5 = 31,4 mm. Aire latérale : 31,4 × 3 = 94,2 mm².`},
  {y:'in',q:`Un cylindre a un diamètre de 9 mm et une hauteur de 0,4 cm. Quel est son volume en mm³, avec π ≈ 3,14 ?`,a:['254,34'],n:254.34,x:`Rayon : 4,5 mm. Hauteur : 4 mm. 3,14 × 4,5 × 4,5 × 4 = 254,34 mm³.`},
  {y:'mcq',q:`Dans le patron d'un cylindre, à quoi est égale la longueur du rectangle ?`,c:[`Au périmètre du disque de base`,`Au rayon du disque`,`À l'aire du disque`,`Au diamètre du disque`],x:`Le rectangle s'enroule exactement une fois autour du disque.`},
  {y:'tf',q:`Les faces latérales d'un prisme droit sont des rectangles.`,a:true,x:`C'est sa définition. Seules les bases peuvent être d'autres polygones.`},
  {y:'in',q:`Un prisme droit a pour base un triangle rectangle de côtés 6 cm et 8 cm autour de l'angle droit. Sa hauteur est 10 cm. Quel est son volume en cm³ ?`,a:['240'],n:240,x:`Base : 6 × 8 : 2 = 24 cm². V = 24 × 10 = 240 cm³.`},
  {y:'in',q:`Un prisme droit a pour base un parallélogramme de base 5 cm et de hauteur 2,5 cm. Sa hauteur est 4 cm. Quel est son volume en cm³ ?`,a:['50'],n:50,x:`Base : 5 × 2,5 = 12,5 cm². V = 12,5 × 4 = 50 cm³.`},
  {y:'in',q:`Cette tente a une base triangulaire de 2 m de large et 1,5 m de haut. Elle mesure 3 m de long. Quel est son volume en m³ ?`,v:()=>y2g4_tente(4,3,6,{sc:24,dims:['2 m','1,5 m','3 m']}),a:['4,5'],n:4.5,x:`Base : 2 × 1,5 : 2 = 1,5 m². V = 1,5 × 3 = 4,5 m³.`},
  {y:'sort',q:`Classe chaque solide : est-ce un prisme droit ou non ?`,cats:['Prisme droit','Pas un prisme'],items:[['Cube',0],['Cylindre',1],['Pavé droit',0],['Pyramide',1],['Crayon à 6 pans',0],['Cône',1]],whyCat:["Ce solide possède deux bases polygonales parallèles et identiques et des faces latérales rectangulaires.","Ce solide ne possède pas les deux bases polygonales et les faces latérales rectangulaires d'un prisme droit."],x:`Un prisme a deux bases polygonales et des faces latérales rectangulaires. Le cylindre a des bases rondes.`},
  {y:'in',q:`Une canette a un rayon de 3 cm et une hauteur de 11 cm. Quel est son volume arrondi au cm³, avec π ≈ 3,14 ?`,a:['311'],n:311,x:`3,14 × 9 × 11 = 310,86 ≈ 311 cm³, soit environ 31,1 cl.`},
  {y:'mcq',q:`Un rectangle de 6 cm sur 4 cm tourne autour de son côté de 4 cm. Quel solide obtient-on ?`,c:[`Un cylindre de rayon 6 cm et de hauteur 4 cm`,`Un cylindre de rayon 4 cm et de hauteur 6 cm`,`Un cône de hauteur 4 cm`,`Une boule de rayon 6 cm`],x:`Le côté de 4 cm est l'axe : c'est la hauteur. L'autre côté, 6 cm, devient le rayon.`},
  {y:'in',q:`Un prisme a pour base un trapèze de bases 8 cm et 5 cm et de hauteur 4 cm. Le prisme est haut de 10 cm. Quel est son volume en cm³ ?`,a:['260'],n:260,x:`Base : (8 + 5) × 4 : 2 = 26 cm². V = 26 × 10 = 260 cm³.`},
  {y:'in',q:`Combien d'arêtes possède un prisme droit à base triangulaire ?`,a:['9'],n:9,x:`3 arêtes par triangle (6) et 3 arêtes latérales : 9.`}
  ],
  pp:{d:['« Quelle est la base ? Calcule son aire, puis multiplie par la hauteur. »','« Garde π dans le calcul jusqu\'au bout, puis arrondis. »'],p:['Utiliser le diamètre au lieu du rayon dans π × r × r.','Prendre pour « hauteur du prisme » la hauteur du triangle de base.']}},

 /* ===== 7. Pyramide et cône ===== */
 {id:'y2g4-7',t:'Pyramide et cône',s:'Le tiers du prisme ou du cylindre',c:'#4a5bd4',d:'#3846b0',
  lesson:[
  {h:`La pyramide`,b:`<div class="vis">${y2g4_pyr(4,4)}</div><p>Une <b>pyramide</b> a une <b>base</b> qui est un polygone, et des <b>faces latérales</b> qui sont des triangles ayant un sommet commun : le <b>sommet</b> de la pyramide (S).</p><p>La <b>hauteur</b> est le segment issu du sommet et perpendiculaire à la base (en pointillés bleus).</p>`,
   k:{y:'mcq',q:`Quelle est la forme des faces latérales d'une pyramide ?`,c:[`Des triangles`,`Des rectangles`,`Des carrés`,`Des disques`],x:`Toutes les faces latérales se rejoignent au sommet : ce sont des triangles.`}},
  {h:`Pyramide régulière et tétraèdre`,b:`<p>Une pyramide est <b>régulière</b> quand :</p><ul><li>sa base est un polygone régulier (côtés de même longueur, angles de même mesure), comme un carré ;</li><li>ses faces latérales sont des triangles isocèles de sommet principal S.</li></ul><div class="key">Un <b>tétraèdre régulier</b> est une pyramide dont les 4 faces sont des triangles équilatéraux superposables : ses 6 arêtes ont la même longueur.</div>`,
   k:{y:'in',q:`Combien de faces possède un tétraèdre ?`,a:['4'],n:4,x:`Une base triangulaire et 3 faces latérales : 4 faces.`}},
  {h:`Patrons de pyramides`,b:`<div class="vis">${y2g4_cap(y2g4_netPyr(4,3,{max:170}),'Pyramide à base carrée')}${y2g4_cap(y2g4_netTetra({max:160}),'Tétraèdre régulier')}</div><p>Le patron d'une pyramide à base carrée : un carré entouré de 4 triangles. Celui d'un tétraèdre régulier : 4 triangles équilatéraux identiques. Une même pyramide a plusieurs patrons.</p>`,
   k:{y:'tf',q:`Le patron d'une pyramide à base carrée est formé d'un carré et de 4 triangles.`,a:true,x:`Une face par côté du carré, plus la base.`}},
  {h:`Le cône de révolution`,b:`<div class="vis">${y2g4_cone(2,4,{r:'rayon',h:'hauteur',g:'génératrice'})}</div><p>Un <b>cône de révolution</b> est obtenu quand un triangle rectangle tourne autour d'un côté de son angle droit. Sa base est un disque.</p><ul><li>La <b>hauteur</b> relie le sommet S au centre de la base, perpendiculairement.</li><li>Une <b>génératrice</b> relie le sommet à un point du cercle de base.</li></ul>`,
   k:{y:'mcq',q:`Comment appelle-t-on un segment qui relie le sommet d'un cône à un point du cercle de base ?`,c:[`Une génératrice`,`Une hauteur`,`Un rayon`,`Un diamètre`],x:`La génératrice « génère » la surface du cône en tournant.`}},
  {h:`Le volume : un tiers`,b:`<div class="key">Volume d'une pyramide ou d'un cône : <b>V = aire de la base × hauteur : 3</b></div><p>Une pyramide occupe le <b>tiers</b> du prisme de même base et de même hauteur ; un cône, le tiers du cylindre.</p><div class="tip">${mascot()}<div>Expérience : remplissez un cône en papier de riz et versez-le dans un cylindre de même base et de même hauteur. Il faut 3 cônes pour le remplir !</div></div>`,
   k:{y:'tf',q:`Une pyramide a le tiers du volume du prisme de même base et de même hauteur.`,a:true,x:`D'où la division par 3 dans la formule.`}},
  {h:`Exemple : pyramide à base rectangulaire`,b:`<p>Une pyramide a une hauteur de 5 m et une base rectangulaire de 9 m sur 7 m.</p><ul><li>Aire de la base : 9 × 7 = 63 m².</li><li>V = 63 × 5 : 3 = 315 : 3 = <b>105 m³</b>.</li></ul><div class="warn">N'oubliez pas de diviser par 3 : sans cela, on calcule le volume du prisme.</div>`,
   k:{y:'in',q:`Une pyramide a une base carrée de 6 cm de côté et une hauteur de 4 cm. Quel est son volume en cm³ ?`,a:['48'],n:48,x:`Base : 36 cm². V = 36 × 4 : 3 = 48 cm³.`}},
  {h:`Exemple : pyramide à base triangulaire`,b:`<p>SABC est une pyramide de hauteur SH = 4 cm. Sa base ABC est un triangle avec BC = 6 cm et une hauteur AK = 5 cm.</p><ul><li>Aire de la base : 6 × 5 : 2 = 15 cm².</li><li>V = 15 × 4 : 3 = <b>20 cm³</b>.</li></ul><p>Il y a deux « hauteurs » différentes : celle du triangle de base (AK) et celle de la pyramide (SH).</p>`,
   k:{y:'in',q:`Une pyramide a une base de 12 cm² et une hauteur de 7 cm. Quel est son volume en cm³ ?`,a:['28'],n:28,x:`12 × 7 : 3 = 84 : 3 = 28 cm³.`}},
  {h:`Le volume du cône`,b:`<div class="key">V<sub>cône</sub> = π × r × r × h : 3</div><p>Cône de rayon 3 cm et de hauteur 4 cm : V = π × 9 × 4 : 3 = 12π cm³ ≈ 3,14 × 12 = <b>37,68 cm³</b>.</p>`,
   k:{y:'in',q:`Quel est le volume d'un cône de rayon 3 cm et de hauteur 10 cm, en cm³, avec π ≈ 3,14 ?`,a:['94,2'],n:94.2,x:`π × 9 × 10 : 3 = 30π ≈ 94,2 cm³.`}},
  {h:`Le patron du cône`,b:`<div class="vis">${y2g4_netCone(3,7.5,{lab:'7,5 cm'})}</div><p>Le patron d'un cône est un <b>secteur de disque</b> (de rayon égal à la génératrice) et un <b>disque</b> (la base).</p><p>La longueur de l'arc du secteur est égale au périmètre de la base. On en déduit l'angle : <b>360° × r : g</b>. Pour r = 3 cm et g = 7,5 cm : 360 × 3 : 7,5 = <b>144°</b>.</p>`,
   k:{y:'in',q:`Un cône a un rayon de 2 cm et une génératrice de 6 cm. Quel est l'angle du secteur de son patron, en degrés ?`,a:['120'],n:120,x:`360 × 2 : 6 = 120°.`}},
  {h:`Avec votre enfant`,tip:true,b:`<ul><li>Fabriquez un cône avec un disque de papier découpé et enroulé, comme un chapeau de fête.</li><li>Construisez un tétraèdre avec le patron des 4 triangles : c'est un joli dé à 4 faces.</li><li>Remplissez de riz un cône et un cylindre de même base et de même hauteur pour voir le « un tiers ».</li><li>Comparez les formules : pavé, prisme, cylindre (base × hauteur) puis pyramide et cône (le tiers).</li></ul>`}
  ],
  quiz:[
  {y:'in',q:`Une pyramide a une base rectangulaire de 4 cm sur 3 cm et une hauteur de 5 cm. Quel est son volume en cm³ ?`,a:['20'],n:20,x:`Base : 12 cm². V = 12 × 5 : 3 = 20 cm³.`},
  {y:'in',q:`Quel est le volume d'un cône de rayon 2 cm et de hauteur 6 cm, en cm³, avec π ≈ 3,14 ?`,a:['25,12'],n:25.12,x:`π × 4 × 6 : 3 = 8π ≈ 25,12 cm³.`},
  {y:'tf',q:`Une pyramide à base carrée a 5 sommets.`,a:true,x:`4 sommets pour la base, plus le sommet S.`},
  {y:'in',q:`Combien d'arêtes possède une pyramide à base carrée ?`,a:['8'],n:8,x:`4 arêtes pour la base et 4 arêtes latérales : 8.`},
  {y:'in',q:`Combien de faces possède une pyramide à base hexagonale ?`,a:['7'],n:7,x:`1 base et 6 faces latérales : 7.`},
  {y:'mcq',q:`Un triangle rectangle tourne autour d'un côté de son angle droit. Quel solide obtient-on ?`,c:[`Un cône de révolution`,`Un cylindre`,`Une pyramide`,`Une boule`],x:`C'est la définition du cône de révolution.`},
  {y:'tf',q:`La hauteur d'un cône est égale à sa génératrice.`,a:false,x:`La génératrice est plus longue : c'est l'hypoténuse du triangle rectangle formé avec la hauteur et le rayon.`},
  {y:'sort',q:`Classe chaque solide : est-ce un polyèdre ou un corps rond ?`,cats:['Polyèdre','Corps rond'],items:[['Pyramide',0],['Cône',1],['Tétraèdre',0],['Cylindre',1],['Prisme droit',0]],whyCat:["Le solide n'a que des faces planes.","Le solide possède une surface courbe."],x:`Le cône et le cylindre ont une surface courbe.`},
  {y:'pairs',q:`Associe chaque solide à la formule de son volume.`,p:[['Pavé droit','L × l × h'],['Cube','c × c × c'],['Cylindre','π × r × r × h'],['Pyramide','aire de la base × h : 3']],x:`Pavé, cube, prisme et cylindre : base × hauteur. Pyramide et cône : le tiers.`},
  {y:'in',q:`Une pyramide a un volume de 30 cm³ et une base de 18 cm². Quelle est sa hauteur en cm ?`,a:['5'],n:5,x:`30 × 3 = 90 ; 90 : 18 = 5 cm.`},
  {y:'mcq',q:`De quoi est formé le patron d'un cône de révolution ?`,c:[`D'un secteur de disque et d'un disque`,`De deux disques et d'un rectangle`,`D'un carré et de quatre triangles`,`De quatre triangles`],x:`Le secteur s'enroule pour former la surface latérale, le disque est la base.`},
  {y:'in',q:`Un cône a un rayon de 5 cm et une génératrice de 10 cm. Quel est l'angle du secteur de son patron, en degrés ?`,a:['180'],n:180,x:`360 × 5 : 10 = 180° : un demi-disque.`},
  {y:'in',q:`Combien d'arêtes possède un tétraèdre ?`,a:['6'],n:6,x:`3 arêtes pour la base et 3 arêtes latérales : 6.`}
  ],
  pp:{d:['« Pyramide et cône, c\'est le tiers : n\'oublie pas de diviser par 3. »','« Repère bien quelle hauteur on te donne : celle du solide ou celle du triangle. »'],p:['Oublier la division par 3.','Confondre la génératrice et la hauteur du cône.']}}
 ],
 skills:[
  ['Je reconnais et je représente les solides',[['Reconnaître un pavé droit, un cube et nommer faces, arêtes, sommets','y2g4-1'],['Dessiner un solide en perspective cavalière','y2g4-1'],['Reconnaître et compléter un patron de solide',['y2g4-2','y2g4-6','y2g4-7']]]],
  ['Je maîtrise les unités',[['Convertir, comparer et ranger des contenances','y2g4-3'],['Convertir des volumes et passer des m³ aux litres','y2g4-4'],['Résoudre un problème de contenance ou de volume',['y2g4-3','y2g4-4','y2g4-5']]]],
  ['Je calcule des volumes',[['Calculer le volume d\'un pavé droit et d\'un cube','y2g4-5'],['Calculer le volume d\'un cylindre et d\'un prisme droit','y2g4-6'],['Calculer le volume d\'une pyramide et d\'un cône','y2g4-7']]]
 ],
 bilan:[
  {y:'in',q:`Quelle est la longueur totale des arêtes d'un cube de 7 cm d'arête ? Réponds en cm.`,a:['84'],n:84,x:`12 arêtes de 7 cm : 12 × 7 = 84 cm.`,l:'y2g4-1'},
  {y:'mcq',q:`Sur ce dessin en perspective, laquelle de ces arêtes doit être en pointillés ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),c:[`[EH]`,`[DH]`,`[FG]`,`[CD]`],x:`Le sommet caché est E : [AE], [EF] et [EH] sont cachées.`,l:'y2g4-1'},
  {y:'tf',q:`Ce dessin représente un patron de cube.`,v:()=>y2g4_net([[2,0],[0,1],[1,1],[2,1],[3,1],[0,2]],{s:34}),a:true,x:`Une bande de 4 carrés, un carré au-dessus et un en dessous : le pliage fonctionne.`,l:'y2g4-2'},
  {y:'tf',q:`Cette figure, dont 5 carrés sont alignés, est un patron de cube.`,v:()=>y2g4_net([[0,0],[1,0],[2,0],[3,0],[4,0],[1,1]],{s:30}),a:false,x:`Une bande de 4 carrés fait déjà le tour : le 5e recouvre le premier.`,l:'y2g4-2'},
  {y:'in',q:`Quelle est l'aire totale d'un pavé droit de 6 cm sur 4 cm sur 2 cm ? Réponds en cm².`,a:['88'],n:88,x:`2 × (6 × 4 + 6 × 2 + 4 × 2) = 2 × (24 + 12 + 8) = 2 × 44 = 88 cm².`,l:'y2g4-2'},
  {y:'in',q:`Combien de centilitres font 3,5 l ?`,a:['350'],n:350,x:`3,5 × 100 = 350 cl.`,l:'y2g4-3'},
  {y:'in',q:`Combien de litres font 4 500 ml ?`,a:['4,5'],n:4.5,x:`4 500 : 1 000 = 4,5 l.`,l:'y2g4-3'},
  {y:'order',q:`Range ces quatre bouteilles de la moins remplie à la plus remplie.`,items:['95 cl','11 dl','1,2 l','1 300 ml'],sep:'<',x:`En litres : 0,95 ; 1,1 ; 1,2 ; 1,3.`,l:'y2g4-3'},
  {y:'mcq',q:`Quelle est la contenance la plus vraisemblable d'une baignoire ?`,c:['150 l','15 l','15 hl','1,5 l'],x:`Une baignoire contient environ 150 à 200 litres.`,l:'y2g4-3'},
  {y:'in',q:`Combien de dm³ font 2,6 m³ ?`,a:['2 600','2600'],n:2600,x:`2,6 × 1 000 = 2 600 dm³.`,l:'y2g4-4'},
  {y:'in',q:`Combien de centilitres font 750 cm³ ?`,a:['75'],n:75,x:`750 cm³ = 750 ml = 75 cl.`,l:'y2g4-4'},
  {y:'in',q:`Combien de litres font 0,8 m³ ?`,a:['800'],n:800,x:`0,8 m³ = 800 dm³ = 800 l.`,l:'y2g4-4'},
  {y:'in',q:`On vide une cuve de 3 m³ avec un seau de 10 l. Combien de seaux faut-il ?`,a:['300'],n:300,x:`3 m³ = 3 000 l. 3 000 : 10 = 300 seaux.`,l:'y2g4-4'},
  {y:'in',q:`Quel est le volume d'un pavé droit de 7 cm sur 4 cm sur 3 cm ? Réponds en cm³.`,a:['84'],n:84,x:`7 × 4 × 3 = 84 cm³.`,l:'y2g4-5'},
  {y:'in',q:`Quel est le volume d'un cube de 8 cm d'arête ? Réponds en cm³.`,a:['512'],n:512,x:`8 × 8 × 8 = 64 × 8 = 512 cm³.`,l:'y2g4-5'},
  {y:'in',q:`On verse 2 l d'eau dans un aquarium vide de 25 cm sur 20 cm. À quelle hauteur monte l'eau, en cm ?`,a:['4'],n:4,x:`2 l = 2 000 cm³. 2 000 : (25 × 20) = 2 000 : 500 = 4 cm.`,l:'y2g4-5'},
  {y:'in',q:`Un solide est formé de deux pavés accolés : l'un de 5 cm × 4 cm × 2 cm, l'autre de 3 cm × 4 cm × 2 cm. Quel est son volume en cm³ ?`,a:['64'],n:64,x:`40 + 24 = 64 cm³.`,l:'y2g4-5'},
  {y:'in',q:`Quel est le volume d'un cylindre de rayon 4 cm et de hauteur 5 cm, en cm³, avec π ≈ 3,14 ?`,a:['251,2'],n:251.2,x:`3,14 × 4 × 4 × 5 = 3,14 × 80 = 251,2 cm³.`,l:'y2g4-6'},
  {y:'mcq',q:`Quelle est la valeur exacte du volume d'un cylindre de rayon 3 cm et de hauteur 7 cm ?`,c:[`63π cm³`,`21π cm³`,`42π cm³`,`147π cm³`],x:`π × 3 × 3 × 7 = 63π cm³.`,l:'y2g4-6'},
  {y:'in',q:`Un prisme droit a pour base un triangle rectangle de côtés 5 cm et 4 cm autour de l'angle droit. Il est haut de 10 cm. Quel est son volume en cm³ ?`,a:['100'],n:100,x:`Base : 5 × 4 : 2 = 10 cm². V = 10 × 10 = 100 cm³.`,l:'y2g4-6'},
  {y:'in',q:`Une pyramide a une base carrée de 3 m de côté et une hauteur de 4 m. Quel est son volume en m³ ?`,a:['12'],n:12,x:`Base : 9 m². V = 9 × 4 : 3 = 12 m³.`,l:'y2g4-7'},
  {y:'tf',q:`Un cône est un polyèdre.`,a:false,x:`Il a une surface courbe : c'est un corps rond.`,l:'y2g4-1'},
  {y:'mcq',q:`Quel solide a 6 faces rectangulaires, 12 arêtes et 8 sommets ?`,c:[`Un pavé droit`,`Un prisme à base triangulaire`,`Une pyramide à base carrée`,`Un cylindre`],x:`Le prisme triangulaire a 5 faces, la pyramide à base carrée 5 faces, le cylindre n'a pas d'arête droite.`,l:'y2g4-1'},
  {y:'in',q:`Une bouteille cylindrique a un rayon de 5 cm et une hauteur de 20 cm. Quelle est sa contenance en litres, avec π ≈ 3,14 ?`,a:['1,57'],n:1.57,x:`3,14 × 5 × 5 × 20 = 1 570 cm³ = 1,57 dm³ = 1,57 l.`,l:'y2g4-6'},
  {y:'pairs',q:`Associe chaque volume à la contenance égale.`,p:[['1 dm³','1 l'],['1 cm³','1 ml'],['1 m³','1 000 l'],['0,1 m³','1 hl']],x:`Tout part de 1 dm³ = 1 l.`,l:'y2g4-4'},
  {y:'in',q:`Ce patron est celui d'un cylindre de rayon 2 cm. Quelle est la longueur du rectangle, en cm, avec π ≈ 3,14 ?`,v:()=>y2g4_netCyl(2,5),a:['12,56'],n:12.56,x:`Périmètre du disque : 2 × 3,14 × 2 = 12,56 cm.`,l:'y2g4-6'},
  {y:'in',q:`Combien de sommets possède un pavé droit ?`,a:['8'],n:8,x:`4 sommets sur la face avant et 4 sur la face arrière : 8 sommets.`,l:'y2g4-1'},
  {y:'mcq',q:`Sur ce pavé, quelle arête a la même longueur que [AE] ?`,v:()=>y2g4_pave(5,3,2,{names:'ABCDEFGH'}),c:[`[CG]`,`[AB]`,`[AD]`,`[EF]`],x:`[AE], [BF], [CG] et [DH] partent vers l'arrière : ce sont les 4 arêtes de la largeur, de même longueur.`,l:'y2g4-1'},
  {y:'in',q:`Quelle est l'aire totale d'un cube de 5 cm d'arête ? Réponds en cm².`,a:['150'],n:150,x:`Une face : 5 × 5 = 25 cm². Six faces : 6 × 25 = 150 cm².`,l:'y2g4-2'},
  {y:'tf',q:`Cette figure de 6 carrés est un patron de cube.`,v:()=>y2g4_net([[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]],{s:34}),a:true,x:`Une bande de 4 carrés fait le tour du cube ; le carré du haut devient le dessus et celui du bas le dessous.`,l:'y2g4-2'},
  {y:'in',q:`Une boîte sans couvercle mesure 30 cm sur 20 cm, et 10 cm de haut. Quelle aire de carton faut-il pour la fabriquer, en cm² ?`,a:['1 600','1600'],n:1600,x:`Fond : 30 × 20 = 600 cm². Deux faces de 30 × 10 = 600 cm². Deux faces de 20 × 10 = 400 cm². Total : 600 + 600 + 400 = 1 600 cm² (pas de dessus).`,l:'y2g4-2'},
  {y:'in',q:`Combien de millilitres font 3 dl et 4 cl ?`,a:['340'],n:340,x:`3 dl = 300 ml et 4 cl = 40 ml : 300 + 40 = 340 ml.`,l:'y2g4-3'},
  {y:'in',q:`Combien de bouteilles de 75 cl faut-il verser pour remplir un seau de 9 l ?`,a:['12'],n:12,x:`9 l = 900 cl. 900 : 75 = 12 bouteilles.`,l:'y2g4-3'},
  {y:'in',q:`Combien de cm³ font 0,35 l ?`,a:['350'],n:350,x:`0,35 l = 0,35 dm³ = 0,35 × 1 000 = 350 cm³.`,l:'y2g4-4'},
  {y:'in',q:`Un pavé a un volume de 180 cm³, une longueur de 9 cm et une hauteur de 4 cm. Quelle est sa largeur en cm ?`,a:['5'],n:5,x:`180 : (9 × 4) = 180 : 36 = 5 cm. Vérification : 9 × 5 × 4 = 180.`,l:'y2g4-5'},
  {y:'in',q:`Combien de cubes unités forment ce pavé ?`,v:()=>y2g4_pave(4,3,3,{grid:1}),a:['36'],n:36,x:`4 × 3 = 12 cubes par couche, 3 couches : 12 × 3 = 36 cubes.`,l:'y2g4-5'},
  {y:'in',q:`Un prisme droit a pour base un triangle de base 6 cm et de hauteur 5 cm. Le prisme est haut de 8 cm. Quel est son volume en cm³ ?`,a:['120'],n:120,x:`Base : 6 × 5 : 2 = 15 cm². V = 15 × 8 = 120 cm³.`,l:'y2g4-6'},
  {y:'in',q:`Une pyramide a une base rectangulaire de 6 m sur 5 m et une hauteur de 4 m. Quel est son volume en m³ ?`,a:['40'],n:40,x:`Base : 6 × 5 = 30 m². V = 30 × 4 : 3 = 120 : 3 = 40 m³.`,l:'y2g4-7'},
  {y:'in',q:`Quel est le volume d'un cône de rayon 3 cm et de hauteur 5 cm, en cm³, avec π ≈ 3,14 ?`,a:['47,1'],n:47.1,x:`π × 3 × 3 × 5 : 3 = 15π ≈ 15 × 3,14 = 47,1 cm³.`,l:'y2g4-7'},
  {y:'in',q:`Combien de faces possède une pyramide à base pentagonale ?`,a:['6'],n:6,x:`1 base à 5 côtés et 5 faces latérales triangulaires : 6 faces.`,l:'y2g4-7'},
  {y:'mcq',q:`Cette pyramide a une base carrée de 6 cm de côté et une hauteur de 5 cm. Quel est son volume ?`,v:()=>y2g4_pyr(6,5,{sc:24,dims:['6 cm','5 cm']}),c:['60 cm³','180 cm³','90 cm³','30 cm³'],x:`Base : 6 × 6 = 36 cm². V = 36 × 5 : 3 = 180 : 3 = 60 cm³. 180 cm³ serait le volume du prisme : il faut diviser par 3.`,l:'y2g4-7'},
  {y:'in',q:`Un cône a un rayon de 4 cm et une génératrice de 10 cm. Quel est l'angle du secteur de son patron, en degrés ?`,a:['144'],n:144,x:`360 × 4 : 10 = 1 440 : 10 = 144°.`,l:'y2g4-7'}
 ]
});
