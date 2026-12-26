// Usage : node preview.js y1g1  → periods/preview_y1g1.html (à capturer avec Chrome headless)
const fs=require('fs'),path=require('path'),vm=require('vm');const key=process.argv[2],dir=__dirname;
const ctx={document:{querySelector:()=>null},window:{},matchMedia:()=>({matches:false}),PERIODS:[]};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir,'_helpers.js'),'utf8').replace(/^const /gm,'var '),ctx);vm.runInContext(fs.readFileSync(path.join(dir,'periodes',key+'.js'),'utf8'),ctx);
const P=ctx.PERIODS.find(p=>p.key===key),fq=ctx.fq,fx=ctx.fx;
const Q=q=>'<div class="card" style="margin:10px 0"><p class="q">'+fq(q.q)+'</p>'+(q.v?'<div class="vis">'+q.v()+'</div>':'')+'<p style="font-size:13px;color:#667">'+q.y+' · '+fq(JSON.stringify(q.c||q.a||q.items||q.p||q.cats))+' · '+fq(q.x||'')+'</p></div>';
let h='<!DOCTYPE html><meta charset="utf-8"><style>'+fs.readFileSync(path.join(dir,'_style.css'),'utf8')+'</style><body><main style="max-width:640px;margin:auto;padding:16px">';
P.levels.forEach(l=>{h+='<h1>'+l.id+' · '+l.t+'</h1>';l.lesson.forEach(c=>{h+='<article class="card" style="margin:14px 0"><h2>'+c.h+'</h2>'+(c.tip?'<div class="tip"><div class="body">'+c.b+'</div></div>':'<div class="body">'+c.b+'</div>')+(c.k?Q(c.k):'')+'</article>'});h+='<h2>Atelier</h2>'+l.quiz.map(Q).join('')});
h+='<h1>Bilan</h1>'+P.bilan.map(Q).join('');fs.writeFileSync(path.join(dir,'preview_'+key+'.html'),h+'</main></body>');console.log('ok');
