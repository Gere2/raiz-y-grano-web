'use strict';
const $=s=>document.getElementById(s), money=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'}),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(n,a,b)=>Math.max(a,Math.min(b,+n||0));
const icons={share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',redo:'m15 5 6 6-6 6m6-6H10q-7 0-7 8',ruler:'M3 7h18v10H3zM7 7v5m5-5v3m5-3v5',layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',bag:'M4 8h16l1 13H3zM8 10V7a4 4 0 0 1 8 0v3',x:'m6 6 12 12M6 18 18 6',plus:'M4 12h16M12 4v16',out:'M13 4h7v7m0-7-10 10M9 5H4v15h15v-5',back:'M19 12H4m6-6-6 6 6 6',copy:'M9 9h12v12H9zM15 6V3H3v12h3',bin:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',down:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const types=[
['Guirnalda',270,[12,153,399,113],'guirnalda abeto navidad exterior 270 cm',10.99,'https://www.leroymerlin.es/productos/guirnalda-imperial-270-cm-16432241.html','Imperial · 270 cm'],
['Corona',49,[434,17,385,393],'corona de abeto natural lazo yute 50 cm'],
['Estrella kraft',32,[861,19,360,374],'estrella papel kraft navidad 30 cm'],
['Abeto',36,[77,426,286,409],'mini abeto navidad saco yute 50 cm'],
['Lazo de yute',25,[442,458,371,355],'lazo de yute navidad 25 cm'],
['Farol',24,[930,429,225,400],'farol negro vela LED exterior',19.99,'https://www.ikea.com/es/es/p/borrby-farolillo-vela-gruesa-interior-exterior-negro-70156111/','BORRBY · vela LED aparte'],
['Regalos',42,[40,878,363,361],'cajas regalo papel kraft cinta verde'],
['Pizarra',50,[431,909,390,283],'pizarra marco madera 50 cm'],
['Bola de papel',14,[875,864,337,379],'bola navidad papel nido abeja blanco'],
['Luces LED',270,null,'guirnalda LED exterior pilas blanco cálido 40',3.99,'https://www.ikea.com/es/es/p/strala-guirnalda-luminosa-led-pilas-exterior-negro-80633254/','STRÅLA · 40 LED, pilas aparte'],
['Rótulo',112,null,'cartel madera personalizado grabado'],
['Foto propia',42,null,'decoración navideña madera verde']];
const W=1536,H=1024,scale=940/290,board=$('board'),ctx=board.getContext('2d'),img=src=>{let i=new Image;i.src=src;return i},bg=img('puesto.webp'),sheet=img('adornos.webp'),emblem=img('/brand/emblema-crema.png');
// Cotas en cm de la ficha técnica. Las ubicaciones de las lejas son esquemáticas.
const views=['Frente','Lateral','Interior','Planta'];
const zones=[
 ['Ventana frontal',0,273,117],['Fachada hasta el alero',0,290,210],['Barra a suelo',0,290,91.3],
 ['Un lado del tejado',0,159,0,'line'],['Dos caídas del frente',0,318,0,'line'],['Triángulo superior',0,290,65,'roof'],
 ['Ventana lateral',1,171,117],['Pared lateral',1,200,210],['Borde lateral',1,200,0,'line'],
 ['Estante',2,97,20,'depth'],['Puerta trasera',2,70,172],['Escalón',2,36,0,'step'],
 ['Planta exterior',3,290,200,'depth'],['Saliente',3,113,0,'line'],['Perímetro exterior',3,980,0,'line'],
 ['Borde frontal',0,290,0,'line'],['Borde de ventana frontal',0,273,0,'line'],['Borde de ventana lateral',1,171,0,'line']
];
const facts=[
 [['Ventana','273 × 117',0],['Barra a suelo','91,3',2],['Cada caída','159',3],['Triángulo','290 × 65',5]],
 [['Ventana','171 × 117',6],['Pared','200 × 210',7],['Borde superior','200',8]],
 [['Estante','97 × 20',9],['Puerta','70 × 172',10],['Escalón','36',11]],
 [['Exterior','290 × 200',12],['Saliente','113',13],['Perímetro','980',14]]
];
const guidance=['La fachada mide 290 cm de ancho. Cada lado inclinado mide 159 cm, 318 cm entre los dos sin holgura.','Vista lateral esquemática. El hueco es más estrecho que el frontal.','La distribución es ilustrativa. El estante mide 97 cm de ancho y 20 de fondo. Comprueba altura libre y posición de los soportes. Deja libre la puerta.','Los 113 cm son el saliente indicado en la ficha. Comprueba el fondo útil sobre la barra y el paso libre. Las cajas de las piezas representan su base.'];
let view=0;
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2}),scales=[scale,3.8,3.7,2.52],defaults=[0,6,9,12];
const viewOf=a=>a.v??0, zoneOf=a=>a.z??([0,9].includes(a.t)&&viewOf(a)<2?16+viewOf(a):defaults[viewOf(a)]);
function switchView(v){
 view=v;idx=-1;mode='catalog';draw();panel()
}
function tabs(){
 document.querySelectorAll('#views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===view));
 $('board').setAttribute('aria-label',views[view]+'. Selecciona una pieza para moverla. También puedes abrirla en la lista.');
 $('hint').textContent=view===0?'Arrastra las piezas o toca una medida para comparar.':view===3?'Vista superior. El trazo discontinuo indica que falta el fondo del producto.':'Esquema orientativo. Toca una medida para comparar.';
 if($('dimensions').dataset.v!==String(view)){
 $('dimensions').dataset.v=view;
 $('dimensions').innerHTML=facts[view].map(([n,s,k])=>'<button data-zone="'+k+'"><span>'+n+'</span><b>'+s+' cm</b></button>').join('');
 $('dimensions').querySelectorAll('button').forEach(b=>b.onclick=()=>compare(+b.dataset.zone))
 }
}
function frame(g,v){
 if(v===0){g.drawImage(bg,0,0,W,H);return}
 const pine='#24493b',wood='#845132',edge='#643b25';
 function rect(x,y,w,h,fill,stroke){g.fillStyle=fill;g.fillRect(x,y,w,h);if(stroke){g.strokeStyle=stroke;g.lineWidth=4;g.strokeRect(x,y,w,h)}}
 function timber(x,y,w,h){rect(x,y,w,h,'#cc9965',wood);for(let i=1;i<h/50;i++)rect(x,y+i*50,w,3,'#ac7548')}
 function label(x,y,s,c=pine){g.font='600 40px Archivo';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)}
 rect(0,0,W,H,'#f3eddf');
 if(v===1){
 timber(388,105,760,798);rect(356,73,824,36,edge);rect(380,105,18,798,wood);rect(1138,105,18,798,wood);
 rect(443,112,650,445,'#593d2e',edge);rect(443,114,650,32,'#443126');rect(418,553,700,25,'#b67745',edge);
 }else if(v===2){
 timber(230,85,1073,777);rect(217,70,1099,30,edge);rect(216,85,22,777,wood);rect(1292,85,22,777,wood);
 for(let y of [325,525,725]){rect(335,y,359,20,edge);rect(351,y+20,12,35,edge);rect(663,y+20,12,35,edge)}
 rect(973,226,259,636,'#986035',edge);rect(994,246,217,594,'#b67843',wood);rect(1000,514,50,12,'#42342b');
 rect(945,864,315,133,'#a69b84','#675e50');label(510,178,'Estantes');label(1100,174,'Acceso')
 }else{
 const u=scales[3],w=290*u,h=200*u,l=(W-w)/2,e=113*u;
 rect(l-e,260,e,420,'#d7b087',wood);rect(l+w,260,e,420,'#d7b087',wood);
 rect(l,218,w,h,'#fffaf0',pine);rect(l,218,w,17,pine);rect(l,218,14,h,pine);rect(l+w-14,218,14,h,pine);rect(l,218+h-20,w,20,wood);
 label(768,158,'Trasera');label(768,854,'Frente');label(768,466,'5,80 m²');label(768,520,'Exterior')
 }}
function markings(g,v){
 function line(x1,y1,x2,y2,s){
 let dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
 g.save();g.translate((x1+x2)/2,(y1+y2)/2);g.rotate(angle);g.beginPath();g.moveTo(-len/2,0);g.lineTo(len/2,0);
 for(let i of [-len/2,len/2]){g.moveTo(i,-18);g.lineTo(i,18)}
 g.lineWidth=9;g.strokeStyle='#fffcf0';g.stroke();g.strokeStyle='#184436';g.lineWidth=4;g.stroke();
 let size=len<200?35:45;g.font='700 '+size+'px Archivo';g.textAlign='center';g.textBaseline='middle';
 let w=g.measureText(s).width+36;g.fillStyle='#153e31';g.beginPath();g.roundRect(-w/2,-34,w,68,14);g.fill();g.fillStyle='#fffefa';g.fillText(s,0,1);g.restore()
 }
 const h=(x,y,n,s)=>line(x,y,x+n,y,s),vert=(x,y,n,s)=>line(x,y+n,x,y,s);
 if(v===0){
 h(298,973,940,'290 cm');vert(1360,74,879,'275 cm');h(351,471,833,'273 cm');vert(953,337,302,'117 cm');
 vert(183,635,318,'91,3 cm');line(235,231,739,26,'159 cm');line(797,26,1301,231,'159 cm')
 }else if(v===1){
 h(388,963,760,'200 cm');vert(1240,105,798,'210 cm');h(443,332,650,'171 cm');vert(994,112,445,'117 cm')
 }else if(v===2){
 h(335,268,359,'97 cm');vert(128,85,777,'210 cm');vert(1364,226,636,'172 cm');h(973,788,259,'70 cm');vert(1364,864,133,'36 cm');g.save();g.textAlign='center';g.fillStyle='#153e31';g.font='700 41px Archivo';g.fillText('Fondo 20 cm',515,826);g.restore()
 }else{
 h(403,956,730,'290 cm');vert(1476,218,504,'200 cm');h(118,732,285,'113 cm');h(1133,732,285,'113 cm')
 }}
function metrics(a,z){
 let [,v,wide,other,kind]=zones[z],w=a.w,h=a.h,d=a.d;
 const delta=(limit,value)=>Math.round((limit-value)*100)/100;
 function check(label,lim,val){if(!val)return [null,label+' pendiente'];let x=delta(lim,val);return [x>=0,label+' · '+(x===0?'justo, sin margen':x>0?'sobran '+fmt(x)+' cm':'excede en '+fmt(-x)+' cm')]}
 if(kind==='line'){let n=delta(w,wide);return [[n>=0,n===0?'Longitud justa, sin holgura':n<0?'Faltan '+fmt(-n)+' cm para cubrir el tramo':'Sobran '+fmt(n)+' cm de longitud']]}
 if(kind==='step')return [check('Alto',wide,h)];
 let result=[check('Ancho',wide,w)];
 if(kind==='roof'&&w<=wide){other=65*(1-w/290);result.push(check('Alto con la pieza centrada ('+fmt(other)+' cm)',other,h))}
 else result.push(kind==='depth'?check('Fondo',other,d):check('Alto',other,h));
 return result
}
function comparison(a,z){
 const [,v,w,h,k]=zones[z],lines=metrics(a,z),warning=lines.some(l=>l[0]===false),pending=lines.some(l=>l[0]==null);
 let msg=z===11?'La ficha indica 36 cm para el escalón. Comprueba en la caseta su orientación y deja libre el acceso.':z===14?'Perímetro del cuerpo de la caseta sin salientes. Deja margen para las esquinas.':k==='line'?'Para luces o guirnaldas, añade margen para la caída y la fijación.':k==='roof'?'Rectángulo centrado, con la base apoyada en la del triángulo.':z===12?'El tamaño exterior no indica el espacio interior libre.':z===9?'Mide también la separación entre baldas y comprueba la carga.':z===2?'La cota de 91,3 cm mide la altura de la barra. Comprueba la superficie útil.':'Medidas sin giro, herrajes ni otros objetos.';
 if(a.w*scales[v]>W||(v===3?a.d:a.h)*scales[v]>H)msg+=' El dibujo se recorta al superar la vista.';
 return '<div class="checkResult '+(warning?'warn':'')+'"><strong>'+zones[z][0]+' · '+fmt(w)+(h?' × '+fmt(h):'')+' cm</strong>'+lines.map(l=>'<span>'+l[1]+'</span>').join('')+'<small>'+msg+'</small></div>'
}
function options(z){return zones.map(([n,v,w,h],j)=>'<option value="'+j+'" '+(j===z?'selected':'')+'>'+views[v]+' · '+n+' ('+fmt(w)+(h?' × '+fmt(h):'')+' cm)</option>').join('')}
function changeZone(a,z){
 if(viewOf(a)!==zones[z][1]){a.v=zones[z][1];a.x=768;a.y=493}
 if(a.t===11&&!items().includes(a)){
 let pts=[[768,470],[768,779],[768,805],[497,159],[768,175],[768,236],[768,362],[768,735],[768,132],[515,325-size(a)[1]/2],[1102,478],[1079,930],[768,595],[255,467]];
 [a.x,a.y]=pts[z]||[768,493];a.y=clamp(a.y,0,H)}
 a.z=z;view=viewOf(a)
}
function compare(z,fresh=false){
 let a=fresh?null:active();
 modal(a?'Comparar '+a.n:'Comprobar un producto',
 '<p class="sub">Copia las medidas de la tienda. Para luces, elige un tramo y escribe su longitud. Cada pieza se coloca en una sola vista.</p><label>Zona<select id="zone">'+options(z)+'</select></label><div class="row"><label>Unidad<select id="unit"><option value="1">cm</option><option value="100">m</option><option value="0.1">mm</option></select></label><label>Ancho / largo<input inputmode="decimal" id="cw" placeholder="0"></label><label>Alto<input inputmode="decimal" id="ch" placeholder="—"></label><label>Fondo<input inputmode="decimal" id="cd" placeholder="—"></label></div><div id="match" aria-live="polite"></div><label>Producto<input maxlength="70" id="cn" placeholder="Ej. Guirnalda de eucalipto" value="'+esc(a?.n)+'"></label><label>Enlace de cualquier tienda<input type="url" maxlength="1600" id="cu" placeholder="https://…" value="'+esc(a?.u)+'"></label><label>Precio (€)<input type="number" step=".01" min="0" max="100000" id="cp" placeholder="Pendiente" value="'+(a?.p??'')+'"></label><p class="sub" id="error"></p><button class="primary wide" id="place">'+(a?'Aplicar y ver en su zona':'Añadir al diseño')+'</button>');
 if(a){let b=document.createElement('button');b.className='line wide';b.id='newCheck';b.textContent='Comparar otro producto sin cambiar este';b.onclick=()=>compare(+$('zone').value,true);$('form').prepend(b)}
 let unit=1,keys=['w','h','d'],read=k=>$('c'+k).value.trim(),parse=k=>read(k)===''?null:Math.round(Number(read(k).replace(',','.'))*unit*100)/100;
 for(let k of keys)$('c'+k).value=a?.[k]??'';
 function update(){let m={w:parse('w'),h:parse('h'),d:parse('d')};let invalid=keys.some(k=>m[k]!=null&&(!(m[k]>=.1)||m[k]>5000));$('match').innerHTML=invalid?'<p>Usa números entre 0,1 y 5.000 cm.</p>':(m.w||(+$('zone').value===11&&m.h))?comparison(m,+$('zone').value):'<p>Introduce el ancho o largo para comparar. Para el escalón usa el alto.</p>';
 $('place').disabled=invalid||!m.w;$('place').title=m.w?'':'Para colocarlo indica también el ancho';return m}
 $('unit').onchange=()=>{let prev=unit;unit=+$('unit').value;for(let k of keys)if(read(k))$('c'+k).value=Number((Number(read(k).replace(',','.'))*prev/unit).toFixed(5));update()};
 $('zone').onchange=update;for(let k of keys)$('c'+k).oninput=update;update();
 $('place').onclick=()=>{let data=update();if($('place').disabled||!$('cp').reportValidity())return;if($('cu').value&&!url($('cu').value)){$('error').textContent='Usa un enlace completo con https://';return}
 if(!a&&items().length>=80){$('error').textContent='Ya hay 80 piezas en el diseño.';return}
 let it=a||piece(11);record();Object.assign(it,data,{n:$('cn').value.trim()||'Producto',u:url($('cu').value),p:$('cp').value===''?null:+$('cp').value});changeZone(it,+$('zone').value);
 if(!a){items().push(it);idx=items().length-1}mode='edit';closeModal();refresh();select(idx)
 }
}
function allViews(){
 const paper=document.createElement('canvas');paper.width=3272;paper.height=2710;
 const g=paper.getContext('2d');g.fillStyle='#f6f2e9';g.fillRect(0,0,paper.width,paper.height);
 g.fillStyle='#153e31';g.font='700 75px Playfair';g.fillText('Raíz y Grano   /   Caseta de Pozuelo',80,110);
 g.font='500 38px Archivo';g.fillText('Medidas en centímetros  ·  Esquemas orientativos  ·  Comprueba el espacio útil y los anclajes antes de comprar.',82,183);
 const labels=['Triángulo 290 × 65   ·   Dos caídas 318 sin holgura','Hueco 171 × 117   ·   Pared 200 × 210','Estante 97 × 20 de fondo   ·   Puerta 70 × 172','Exterior 290 × 200   ·   Perímetro sin salientes 980'];
 views.forEach((v,i)=>{
 let x=80+(i%2)*1576,y=305+Math.floor(i/2)*1210;
 g.fillStyle='#153e31';g.font='700 52px Archivo';g.fillText(v,x,y-35);g.font='500 37px Archivo';g.fillText(labels[i],x,y+1080);
 g.save();g.translate(x,y);frame(g,i);markings(g,i);g.restore()
 });
 paper.toBlob(b=>{if(b)file('Pozuelo-medidas-'+stamp()+'.jpg',b);else toast('No se pudo guardar la ficha.')},'image/jpeg',.93)
}

function guide(){
 modal('Medidas de la caseta','<button class="primary wide" id="guideFile">Descargar las cuatro vistas con medidas</button><p>Todo en centímetros. Toca una zona para comparar un producto. Las medidas son ancho × alto, salvo el estante y la planta, que indican ancho × fondo.</p>'+views.map((v,i)=>'<h3>'+v+'</h3><div class="spec">'+zones.map(([n,j,w,h,k],z)=>j===i?'<button data-spec="'+z+'">'+n+'<b>'+fmt(w)+(h?' × '+fmt(h):'')+'</b></button>':'').join('')+'</div><p class="sub">'+guidance[i]+'</p>').join('')+'<p>Altura máxima de 275 cm. Las posiciones de estantes y puerta son orientativas. Comprueba anclajes y paso libre antes de comprar. Las medidas del perímetro y las dos caídas juntas se han calculado a partir de la ficha.</p>');
 $('guideFile').onclick=allViews;$('form').querySelectorAll('[data-spec]').forEach(b=>b.onclick=()=>compare(+b.dataset.spec))
}

const photos=new Map(),previews=[],key='ryg.caseta.v1';
function piece(t,x=768,y=493,w=types[t][1],r=0){return {t,x,y,w,r,n:types[t][0],p:types[t][4]??null,u:types[t][5]||'',txt:t===10?'Raíz y Grano':'',photo:''}}
function initial(){return [piece(0,766,316),piece(9,770,338),piece(1,768,192,50),piece(2,439,400,28,-10),piece(2,1092,400,28,10),piece(4,336,318,33),piece(4,1199,318,33),piece(3,405,558,36),piece(6,512,589,33),piece(5,1110,574,23),piece(10,768,790,119)]}
let project={items:initial(),limit:null},idx=-1,mode='catalog',past=[],future=[],measures=true,drag,timer;
const clone=x=>JSON.parse(JSON.stringify(x)),items=()=>project.items,active=()=>items()[idx];
function toast(s){clearTimeout(timer);$('notice').hidden=false;$('notice').textContent=s;timer=setTimeout(()=>$('notice').hidden=true,3600)}
function url(u){try{let v=new URL(u);if(v.protocol==='https:'&&!v.username&&!v.password&&v.href.length<=1600)return v.href}catch{}return ''}
function clean(raw){
 if(!Array.isArray(raw?.items)||raw.items.length>80)throw Error();
 return {limit:raw.limit==null?null:clamp(raw.limit,0,1e6),items:raw.items.map(a=>{
 let t=Number.isInteger(a.t)&&types[a.t]?a.t:11,v=Number.isInteger(a.v)&&views[a.v]?a.v:0,z=Number.isInteger(a.z)&&zones[a.z]?.[1]===v?a.z:undefined;
 return {t,v,z,h:a.h?clamp(a.h,.1,5000):null,d:a.d?clamp(a.d,.1,5000):null,x:clamp(a.x,0,W),y:clamp(a.y,0,H),r:clamp(a.r,-180,180),w:clamp(a.w,.1,5000),n:String(a.n||types[t][0]).slice(0,70),p:a.p==null?null:clamp(a.p,0,1e5),u:url(a.u),txt:String(a.txt||'').slice(0,32),photo:typeof a.photo==='string'&&a.photo.length<800000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a.photo)?a.photo:''}
 })}}
function save(){try{localStorage.setItem(key,JSON.stringify(project));$('save').textContent='Guardado en este dispositivo'}catch{$('save').textContent='Sin guardar · descarga el diseño'}}
function record(prev=clone(project)){past.push(prev);if(past.length>30)past.shift();future=[]}
function refresh(){save();draw();cost();panel()}
function select(i){idx=i;if(active())view=viewOf(active());mode=i<0?'catalog':'edit';draw();panel();if(innerWidth<=760&&i>=0)window.scrollTo(0,document.querySelector('header').offsetHeight+20)}
function moveHistory(a,b){if(!a.length)return;b.push(project);project=a.pop();idx=-1;mode='catalog';refresh()}
function photo(a){if(!a.photo)return;if(!photos.has(a.photo)){const i=img(a.photo);i.onload=()=>{draw();if(mode==='list')panel()};photos.set(a.photo,i)}return photos.get(a.photo)}
function size(a){let v=viewOf(a),u=scales[v],w=a.w*u,i=photo(a),c=types[a.t][2];
 if(v===3)return [w,a.d?a.d*u:54];
 return [w,a.h?a.h*u:w*(i?.naturalWidth?clamp(i.naturalHeight/i.naturalWidth,.1,3):a.t===0?.116:c?c[3]/c[2]:a.t===9?.075:a.t===10?.32:.74)]}
function paint(g,a,w,h){
 let t=a.t,i=photo(a),src=types[t][2];g.save();g.translate(-w/2,-h/2);
 if(i?.naturalWidth)g.drawImage(i,0,0,w,h);
 else if(t===0){for(let j=0;j<3;j++)g.drawImage(sheet,...src,j*w*.31,0,w*.38,h)}
 else if(src)g.drawImage(sheet,...src,0,0,w,h);
 else if(t===9){g.lineWidth=2;g.strokeStyle='#403a23';g.beginPath();for(let j=0;j<=40;j++){let x=j*w/40,y=h*(.12+.55*Math.abs(Math.sin(j*Math.PI/20)));g.lineTo(x,y)}g.stroke();for(let j=0;j<40;j++){let x=(j+.5)*w/40,y=h*(.12+.55*Math.abs(Math.sin((j+.5)*Math.PI/20)))+4;g.fillStyle='#ffdc78';g.shadowBlur=14;g.shadowColor='#ffad30';g.beginPath();g.arc(x,y,Math.max(1,w/165),0,Math.PI*2);g.fill();g.fillStyle='#fffee3';g.fillRect(x-2,y-2,4,4)}}
 else{g.fillStyle=t===10?'#173d30':'#b98d56';g.fillRect(0,0,w,h);g.lineWidth=w*.004;g.strokeStyle='#d5bc8a';g.strokeRect(w*.016,w*.016,w*.968,h-w*.032);if(t===10&&emblem.naturalWidth)g.drawImage(emblem,w*.07,h*.18,h*.43,h*.64)}
 if((a.txt||t===11&&!a.photo)&&!i){g.font='700 '+Math.min(h*.66,w*(t===7?.108:.106))+'px Playfair, Georgia';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff5df';g.fillText(a.txt||a.n,w*(t===10?.582:.5),h*.49,w*(t===10?.68:.8))}
 g.restore()
}
function draw(show=true){
 if(!bg.naturalWidth||!sheet.naturalWidth)return;frame(ctx,view);tabs();
 items().forEach((a,j)=>{if(viewOf(a)!==view)return;let [w,h]=size(a);ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.r*Math.PI/180);ctx.shadowColor='#210f074a';ctx.shadowBlur=7;ctx.shadowOffsetY=5;if(view===3){
 ctx.save();ctx.fillStyle='#28573d99';ctx.fillRect(-w/2,-h/2,w,h);ctx.strokeStyle='#174632';ctx.lineWidth=4;if(!a.d)ctx.setLineDash([12,6]);ctx.strokeRect(-w/2,-h/2,w,h);ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.min(38,h*.64)+'px Archivo';ctx.fillText(a.d?a.n:'¿Fondo?',0,0,w*.95);ctx.restore()
 }else paint(ctx,a,w,h);if(j===idx&&show){ctx.shadowColor='transparent';ctx.strokeStyle='#fff8e9';ctx.lineWidth=5;ctx.strokeRect(-w/2-6,-h/2-6,w+12,h+12);ctx.setLineDash([12,9]);ctx.strokeStyle='#1f513f';ctx.lineWidth=3;ctx.strokeRect(-w/2-6,-h/2-6,w+12,h+12)}ctx.restore()});
 if(measures&&show)markings(ctx,view);
 $('undo').disabled=!past.length;$('redo').disabled=!future.length;
}
function preview(t){let c=document.createElement('canvas');c.width=260;c.height=210;let g=c.getContext('2d'),a=piece(t),[w,h]=size(a),f=Math.min(226/w,178/h);g.translate(130,105);if(t===9){g.fillStyle='#365443';g.fillRect(-130,-105,260,210)}paint(g,a,w*f,h*f);return c.toDataURL('image/webp',.84)}
function pos(e){let z=board.getBoundingClientRect();return [(e.clientX-z.left)*W/z.width,(e.clientY-z.top)*H/z.height]}
board.onpointerdown=e=>{if(drag)return;let [x,y]=pos(e),k=items().findLastIndex(a=>{if(viewOf(a)!==view)return false;let [w,h]=size(a),r=-a.r*Math.PI/180,X=x-a.x,Y=y-a.y;return Math.abs(X*Math.cos(r)-Y*Math.sin(r))<=Math.max(28,w/2)&&Math.abs(X*Math.sin(r)+Y*Math.cos(r))<=Math.max(28,h/2)});idx=k;draw();if(k<0){select(-1);return}board.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:x-active().x,y:y-active().y,before:clone(project)}};
board.onpointermove=e=>{if(drag?.id!==e.pointerId)return;let [x,y]=pos(e);active().x=Math.round(clamp(x-drag.x,0,W));active().y=Math.round(clamp(y-drag.y,0,H));draw()};
board.onlostpointercapture=()=>{if(!drag)return;if(JSON.stringify(project)!==JSON.stringify(drag.before)){record(drag.before);save()}drag=null;select(idx)};
board.onkeydown=e=>{if(!active())return;let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!dir)return;e.preventDefault();record();let a=active(),k=e.shiftKey?16:3;a.x=clamp(a.x+dir[0]*k,0,W);a.y=clamp(a.y+dir[1]*k,0,H);draw();save()};
function add(a){a.v??=view;if(items().length>=80)return toast('Máximo de 80 piezas por diseño');record();items().push(a);save();cost();select(items().length-1)}
function cost(){let n=items().filter(a=>a.p==null).length,v=items().reduce((s,a)=>s+(a.p||0),0),l=project.limit;$('sum').textContent=money(v);$('count').textContent=items().length;$('budget').textContent=l===null?'Fijar presupuesto':'Límite '+money(l);$('bar').hidden=l===null;$('bar').className=l!=null&&v>l?'over':'';$('bar').firstChild.style.width=Math.min(100,l?v/l*100:v?100:0)+'%';$('missing').textContent=[n?n+' sin precio':'',l!=null?(v>l?'Exceso ':'Quedan ')+money(Math.abs(l-v)):''].filter(Boolean).join(' · ')||'Sin portes'}
const link=(v,n)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(v)+'">'+esc(n)+icon('out')+'</a>';
function panel(){
 let p=$('panel');p.scrollTop=0;for(let id of ['catalog','list'])$(id).setAttribute('aria-pressed',mode===id);
 if(mode==='catalog'){p.innerHTML='<button id="new" class="add">'+icon('plus')+'Añadir un producto</button><div class="grid">'+types.slice(0,11).map(([name],t)=>'<button data-type="'+t+'" class="tile"><img alt="" src="'+previews[t]+'"><span>'+name+'</span></button>').join('')+'</div><p class="sub">Elige una pieza para colocarla y buscar opciones en Amazon, IKEA o Leroy Merlin.</p>';$('new').onclick=()=>add(piece(11));p.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>add(piece(+b.dataset.type)));return}
 if(mode==='list'){p.innerHTML='<h3>Lista de compra</h3><p class="sub">Una unidad por pieza. Revisa los lotes, el envío y la entrega antes del 19 de diciembre.</p>'+items().map((a,i)=>'<div class="item"><button data-i="'+i+'"><img class="prev" alt="" src="'+(a.photo||previews[a.t])+'"><span>'+esc(a.n)+'<small>'+views[viewOf(a)]+' · '+fmt(a.w)+(a.h?' × '+fmt(a.h):'')+' cm'+(a.d?' · fondo '+fmt(a.d)+' cm':'')+' · '+(a.u?esc(new URL(a.u).hostname):'Sin tienda')+'</small></span></button><b>'+(a.p==null?'Pendiente':money(a.p))+'</b>'+(a.u?link(a.u,'Ver'):'')+'</div>').join('')+'<button class="wide line" id="csv">'+icon('down')+'Descargar lista CSV</button>';p.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>select(+b.dataset.i));$('csv').onclick=csv;return}
 let a=active(),t=types[a.t];p.innerHTML='<div class="row"><button id="back" class="flat">'+icon('back')+'Adornos</button><button class="flat" id="dup">'+icon('copy')+'Duplicar</button></div><div class="item"><img class="prev" src="'+(a.photo||previews[a.t])+'" alt=""><div class="editname"><b>'+t[0]+'</b><span><small>'+(a.u===t[5]?t[6]+' · precio orientativo':'Ajusta el tamaño y el producto')+'</small></span></div></div><label>Nombre<input id="name" maxlength="70" value="'+esc(a.n)+'"></label>'+(a.t===7||a.t===10?'<label>Texto visible<input id="caption" maxlength="32" value="'+esc(a.txt)+'"></label>':'')+'<div class="half"><label>Ancho (cm)<input id="cm" type="number" min="0.1" max="5000" step=".01" value="'+a.w+'"></label><label>Precio unitario (€)<input type="number" id="price" step="0.01" min="0" placeholder="Pendiente" value="'+(a.p??'')+'"></label></div><button id="fitButton" class="wide line">Comparar medidas</button><div id="fit"></div><label>Giro <output id="deg">'+a.r+'°</output><input id="angle" type="range" min="-180" max="180" value="'+a.r+'"></label><div class="row wrap"><button class="line" id="photo">Usar mi foto</button><button id="front" class="flat">Traer al frente</button></div><input hidden type="file" id="pick" accept="image/*"><label>Enlace del producto<input type="url" id="url" placeholder="https://…" maxlength="1600" value="'+esc(a.u)+'"></label><div id="shops"></div><small>El precio se introduce a mano. Comprueba las medidas y el uso en exterior.</small><div class="row separator"><button class="flat danger" id="remove">'+icon('bin')+'Quitar</button><button id="done" class="primary">Listo</button></div>';
 function shops(){let q=encodeURIComponent(a.n===t[0]?t[3]:a.n);$('shops').innerHTML=(a.u?link(a.u,'Abrir '+new URL(a.u).hostname):$('url').value?'<small>Usa un enlace completo con https://</small>':'')+'<div class="links">'+link('https://www.amazon.es/s?k='+q,'Amazon')+link('https://www.ikea.com/es/es/search/?q='+q,'IKEA')+link('https://www.leroymerlin.es/search?q='+q,'Leroy Merlin')+'</div>'}
 if(a.t===11&&!a.photo){
 let pick=document.createElement('label');pick.innerHTML='Usar como referencia visual<select id="style"><option value="">Foto propia o etiqueta</option>'+types.slice(0,11).map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>';
 $('name').parentElement.after(pick);$('style').onchange=e=>{if(!e.target.value)return;record();a.t=+e.target.value;if(a.n==='Foto propia')a.n=types[a.t][0];refresh()}}
 const fit=()=>{$('fit').innerHTML=comparison(a,zoneOf(a))};fit();$('fitButton').onclick=()=>compare(zoneOf(a));
 shops();$('back').onclick=$('done').onclick=()=>select(-1);$('dup').onclick=()=>add({...a,x:clamp(a.x+70,0,W),y:clamp(a.y+32,0,H)});
 $('remove').onclick=()=>{record();items().splice(idx,1);idx=-1;mode='catalog';refresh()};
 $('front').onclick=()=>{record();items().push(...items().splice(idx,1));idx=items().length-1;refresh()};
 for(let [id,k] of [['name','n'],['price','p'],['angle','r'],['cm','w'],['url','u'],['caption','txt']]){
 let f=$(id);if(!f)continue;let changed=false;f.oninput=()=>{if(!changed){record();changed=true}let v=f.value;a[k]=k==='r'?+v:k==='w'?clamp(v,.1,5000):k==='p'?(v===''?null:Math.round(clamp(v,0,1e5)*100)/100):k==='u'?url(v):v;$('deg').textContent=a.r+'°';draw();save();cost();if(id==='cm')fit();if(id==='url'||id==='name')shops()};f.onchange=()=>{changed=false;if(k==='w'||k==='p')f.value=a[k]??''}}
 $('photo').onclick=()=>$('pick').click();$('pick').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let src=URL.createObjectURL(f),i=img(src);await i.decode();URL.revokeObjectURL(src);let c=document.createElement('canvas'),s=Math.min(1,520/Math.max(i.width,i.height));c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);let data=c.toDataURL('image/webp',.85);if(data.length>790000)data=c.toDataURL('image/jpeg',.8);if(!items().includes(a))return;record();a.photo=data;refresh()}catch{toast('Prueba con una foto JPG o PNG más pequeña.')}};
}
function modal(title,html){$('title').textContent=title;$('form').innerHTML=html;if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0}
function closeModal(){$('dialog').close()}
$('close').onclick=closeModal;
$('catalog').onclick=()=>select(-1);$('list').onclick=$('total').onclick=()=>{idx=-1;mode='list';draw();panel()};
$('undo').onclick=()=>moveHistory(past,future);$('redo').onclick=()=>moveHistory(future,past);
$('measure').onclick=()=>{measures=!measures;$('measure').setAttribute('aria-pressed',measures);draw()};
document.querySelectorAll('#views button').forEach((b,i)=>b.onclick=()=>switchView(i));
$('guide').onclick=guide;
$('check').onclick=()=>compare(active()?zoneOf(active()):defaults[view]);
$('budget').onclick=()=>{modal('Presupuesto','<p>Fija un máximo para la decoración. Puedes dejarlo vacío si aún no lo tienes claro.</p><label>Importe en euros<input id="max" type="number" step=".01" min="0" max="1000000" value="'+(project.limit??'')+'"></label><button class="primary wide" id="ok">Guardar presupuesto</button>');$('ok').onclick=()=>{if(!$('max').reportValidity())return;record();project.limit=$('max').value===''?null:+$('max').value;closeModal();refresh()}};
function file(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function csv(){let rows=[['Adorno','Vista','Zona de referencia','Ancho o largo (cm)','Alto (cm)','Fondo (cm)','Precio (€)','Enlace'],...items().map(a=>[a.n,views[viewOf(a)],zones[zoneOf(a)][0],...[a.w,a.h,a.d].map(n=>n?String(n).replace('.',','):''),a.p==null?'Pendiente':a.p.toFixed(2).replace('.',','),a.u]),['Total conocido','','','','','',items().reduce((s,a)=>s+(a.p||0),0).toFixed(2).replace('.',','),'']];let t=rows.map(row=>row.map(v=>'"'+(/^[\s]*[=+@-]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');file('Compra-Pozuelo.csv',new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'}))}
const stamp=()=>new Date().toISOString().slice(0,16).replace(/:/g,'-');
function backup(){file('Caseta-'+stamp()+'.json',new Blob([JSON.stringify(project)],{type:'application/json'}))}
function incoming(p){modal('Abrir diseño','<p>Se abrirá una copia con '+p.items.length+' piezas en este navegador. Puedes descargar tu diseño actual antes de sustituirlo o recuperarlo con Deshacer.</p><button class="line wide" id="old">Descargar el actual</button><button class="primary wide" id="load">Abrir la copia</button>');$('old').onclick=backup;$('load').onclick=()=>{record();project=p;view=p.items.length?viewOf(p.items[0]):0;idx=-1;mode='catalog';closeModal();refresh()}}
$('designs').onclick=()=>{modal('Mis diseños','<p>El diseño actual se guarda en este navegador. Descarga una copia para conservar una versión o abrirla en otro dispositivo.</p><button class="primary wide" id="backup">Guardar una copia</button><button class="line wide" id="import">Abrir archivo de diseño</button><input id="read" type="file" accept=".json,application/json" hidden><div class="separator"><button class="wide line" id="start">Recuperar estilo natural</button><button class="wide danger" id="clear">Vaciar la caseta</button></div>');$('backup').onclick=backup;$('import').onclick=()=>$('read').click();$('read').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>16000000)throw Error();incoming(clean(JSON.parse(await f.text())))}catch{modal('Archivo no válido','<p>Elige una copia .json del editor de menos de 16 MB.</p>')}};for(let id of ['start','clear'])$(id).onclick=()=>incoming({items:id==='start'?initial():[],limit:project.limit})};
async function makeLink(){
 if(items().some(a=>a.photo)||!window.CompressionStream)return '';
 let stream=new Blob([JSON.stringify(project)]).stream().pipeThrough(new CompressionStream('deflate'));
 let bytes=new Uint8Array(await new Response(stream).arrayBuffer());if(bytes.length>3900)return '';
 return location.origin+location.pathname+'#v1='+btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
}
$('share').onclick=async()=>{let u=await makeLink().catch(()=>'');modal('Compartir propuesta','<p>'+(u?'El enlace abre una copia editable con las piezas, precios y enlaces actuales. Los cambios posteriores quedan en cada dispositivo.':'Para incluir las fotos o diseños grandes, envía el archivo. Se abre desde Diseños → Abrir archivo de diseño.')+'</p>'+(u?'<button class="primary wide" id="copy">Copiar enlace del diseño</button>':'')+'<button class="line wide" id="picture">Descargar imagen sin cotas</button><button class="line wide" id="measured">Descargar vista con medidas</button><button class="line wide" id="allViews">Ficha de las cuatro vistas sin adornos</button><button class="line wide" id="backup">Descargar diseño editable</button><button class="line wide" id="csvShare">Descargar lista de compra</button><p class="sub" id="result">Revisa los enlaces y las fotos antes de compartir. No incluyas datos privados.</p>');
 if(u)$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(u);$('copy').textContent='Enlace copiado'}catch{$('result').innerHTML='<input aria-label="Enlace del diseño" readonly id="manual">';$('manual').value=u;$('manual').select()}};
 $('backup').onclick=backup;$('csvShare').onclick=csv;
 $('allViews').onclick=allViews;$('measured').onclick=$('picture').onclick=e=>{draw(false);let marked=e.currentTarget.id==='measured';if(marked)markings(ctx,view);let name='Pozuelo-'+views[view]+(marked?'-medidas-':'-');board.toBlob(b=>{if(b)file(name+stamp()+'.jpg',b);else $('result').textContent='La imagen no pudo guardarse.'},'image/jpeg',.94);draw()}
};
async function shared(){if(!location.hash.startsWith('#v1='))return;let text=location.hash.slice(4);history.replaceState(null,'',location.pathname);try{if(text.length>5500)throw Error();let bytes=Uint8Array.from(atob(text.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)),reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader(),chunks=[],size=0;while(true){let {done,value}=await reader.read();if(done)break;size+=value.length;if(size>225000)throw Error();chunks.push(value)}incoming(clean(JSON.parse(await new Blob(chunks).text())))}catch{modal('Enlace incompleto','<p>Prueba a copiar el enlace entero o pide la copia en archivo de diseño.</p>')}}
window.onhashchange=shared;
async function init(){
 try{let s=localStorage.getItem(key);if(s){project=clean(JSON.parse(s));if(items().length)view=viewOf(items()[0])}}catch{}
 await Promise.all([bg.decode(),sheet.decode(),emblem.decode(),document.fonts.load('700 36px Playfair').catch(()=>{}),document.fonts.load('600 18px Archivo').catch(()=>{})]);
 for(let i=0;i<types.length;i++)previews.push(preview(i));
 refresh();await shared()
}
init().catch(()=>{$('save').textContent='Error de carga';$('panel').innerHTML='<p>No se pudo abrir la caseta. Comprueba la conexión.</p><button class="line" id="reload">Volver a intentar</button>';$('reload').onclick=()=>location.reload()})
