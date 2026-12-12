/* Arma los dibujos de dibujos/ a partir de github.com/everkinetic/data (CC BY-SA 4.0).
   Para cada tipo de figura de la app toma las dos posiciones de un ejercicio de Everkinetic,
   les saca el relleno blanco (así se ven en modo claro y oscuro) y las junta en un solo SVG. */
const fs=require('fs');// Uso: node dibujos/armar.js <carpeta de everkinetic/data> dibujos
const path=require('path');const BASE=process.argv[2],OUT=process.argv[3];const SRC=path.join(BASE,'dist/svg/');
const M={bench:"0042",benchdb:"0055",incline:"0043",inclinedb:"0061",chestpress:"0066",fly:"0056",dip:"0054",pushup:"0077",pullover:"0046",pullup:"0087",pulldown:"0096",
cablerow:"0025",invrow:"0086",ohpseat:"0004",lateral:"0018",curl:"0224",curlbar:"0211",curlband:"0261",tri:"0198",skull:"0183",pushdown:"0205",
squat:"0122",frontsquat:"0138",goblet:"0130",boxsquat:"0133",lunge:"0115",lungebar:"0114",stepup:"0137",legpress:"0127",legext:"0142",legcurl:"0117",legcurls:"0119",
deadlift:"0099",deadliftdb:"0107",rdl:"0118",goodmorning:"0101",bridge:"0109",abd:"0156",calf:"0281",calfseat:"0279",crunch:"0291",rowdb:"0024"};
const E=JSON.parse(fs.readFileSync(path.join(BASE,'exercises.json')));const out={};
for(const[k,id] of Object.entries(M)){const fr=['relaxation','tension'].map(t=>fs.readFileSync(SRC+id+'-'+t+'.svg','utf8'));
 const vb=fr.map(s=>s.match(/viewBox="([^"]+)"/)[1]);if(vb[0]!==vb[1])console.error('vb distinto',k,vb);
 const g=fr.map(s=>{const m=s.match(/<g fill="#(?!fff)[0-9a-f]{3,6}">([\s\S]*?)<\/g>/i);return m[1];});
 const svg='<!-- Dibujo adaptado de Everkinetic (everkinetic.com, github.com/everkinetic/data), CC BY-SA 4.0. Cambios: sin el relleno blanco, dos posiciones en un archivo. -->'+'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb[0]+'" fill="currentColor"><g class="f0">'+g[0]+'</g><g class="f1">'+g[1]+'</g></svg>';
 fs.writeFileSync(OUT+'/'+k+'.svg',svg);const ex=E.find(x=>x.id_num===id);out[k]=[id,ex.title,svg.length];}
console.log(JSON.stringify(out));
