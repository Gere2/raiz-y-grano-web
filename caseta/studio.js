'use strict';
let activation='';
function getActivation(){
 if(location.hash==='#vista-previa'){activation='privada';history.replaceState(null,'',location.pathname+'#canva');return}
 const match=location.hash.match(/^#activar=([a-zA-Z0-9_-]{43})$/);
 if(match){activation=match[1];history.replaceState(null,'',location.pathname+'#canva')}
}
getActivation();
const $=s=>document.getElementById(s), money=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'}),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(n,a,b)=>Math.max(a,Math.min(b,+n||0));
const icons={cup:'M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1 0 6h-2M6 3l1 3M10 3l1 3M14 3l1 3',menu:'M3 6h18M3 12h18M3 18h18',spark:'M10 3c0 6 3 9 8 9-5 0-8 3-8 9 0-6-3-9-8-9 5 0 8-3 8-9Zm9-2v6m-3-3h6',camera:'M3 6h4l2-3h6l2 3h4v15H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',yes:'m4 12 5 5L20 6',expand:'m5 15 7-7 7 7',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6M10 7v6',shrink:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6',share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',redo:'m15 5 6 6-6 6m6-6H10q-7 0-7 8',ruler:'M3 7h18v10H3zM7 7v5m5-5v3m5-3v5',layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',bag:'M4 8h16l1 13H3zM8 10V7a4 4 0 0 1 8 0v3',x:'m6 6 12 12M6 18 18 6',plus:'M4 12h16M12 4v16',out:'M13 4h7v7m0-7-10 10M9 5H4v15h15v-5',back:'M19 12H4m6-6-6 6 6 6',copy:'M9 9h12v12H9zM15 6V3H3v12h3',bin:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',down:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4'};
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
// Las anchuras de piezas son referencias de dibujo, no medidas de proveedor.
const kit=img('cafeteria.webp'),mark=img('/brand/emblema.png');
const stock=[
 ['Cafetera',65,[31,65,380,325],'cafetera profesional dos grupos'],
 ['Vitrina de cookies',54,[433,76,377,305],'vitrina mostrador galletas metacrilato'],
 ['Bollería envasada',42,[839,90,399,261],'bolsas transparentes bollería'],
 ['Expositor de café',44,[26,427,385,408],'escalera expositora madera mostrador 3 niveles'],
 ['Nevera de leche',49,[475,430,302,405],'nevera bebidas sobremesa'],
 ['Carrito de leches',47,[865,426,346,410],'carrito cocina madera ruedas'],
 ['Siropes',37,[28,884,387,326],'dispensador de siropes café'],
 ['Vasos y tapas',37,[424,888,391,322],'organizador vasos tapas pajitas'],
 ['Matcha, chai y cacao',37,[831,935,411,256],'tarros cristal tapa madera'],
 ['Dónde estamos',43,[0,0,500,680],'marco para cartel'],
 ['Bebidas',45,[0,0,500,680],'portacartel carta bebidas'],
 ['Quiénes somos',43,[0,0,500,680],'portacartel kraft'],
 ['Hay café',49,[0,0,500,730],'pizarra caballete de madera'],
 ['Carta de comida',26,[0,0,550,386],'portamenú triangular sobremesa'],
 ['Guirnalda natural',273,[12,153,399,113],'guirnalda natural de abeto 270 cm']
];
types.push(...stock,
 ['Linea Micra',29,[0,0,290,338],'La Marzocco Linea Micra',0],
 ['Ceado Leon 800',21,[0,0,210,615],'molino Ceado Leon 800',0]
);
// Referencias en cm, orden de las cotas: ancho, alto y fondo.
const specs={27:[29,33.8,47.2],28:[21,61.5,24]};
const machine=t=>Object.hasOwn(specs,t);
function equipment(t){
 const drawing=t===27?
 '<rect x="14" y="12" width="262" height="51" rx="8" fill="url(#chrome)"/><rect x="19" y="19" width="252" height="20" rx="5" fill="#303535"/>'+
 '<path d="M4 35Q4 28 15 28H275Q286 28 286 40V305H4Z" fill="url(#green)" stroke="#0a251f" stroke-width="4"/><rect x="18" y="54" width="254" height="212" rx="8" fill="url(#chrome)"/>'+
 '<rect x="18" y="62" width="254" height="9" fill="#181c1d"/><path d="M19 143h252v117H19z" fill="#474c4e"/><path d="M28 144h234v115H28z" fill="url(#steel)"/>'+
 '<rect x="115" y="86" width="60" height="53" rx="7" fill="#1e2524"/><rect x="120" y="95" width="50" height="14" rx="4" fill="url(#chrome)"/><circle cx="144" cy="117" r="8" fill="#1e2524"/>'+
 [48,242].map(x=>'<circle cx="'+x+'" cy="107" r="25" fill="url(#chrome)"/><circle cx="'+x+'" cy="107" r="21" fill="url(#knob)"/><path d="M'+x+' 89v7" stroke="white" stroke-width="3"/>').join('')+
 '<path d="M109 142h72v21h-72zM118 165h54v18h-54z" fill="url(#chrome)" stroke="#1c1d1b" stroke-width="3"/><path d="M145 178v22m-10 5 10-7 10 7" fill="none" stroke="#262622" stroke-width="6"/>'+
 '<path d="M154 174l78 12" stroke="#242523" stroke-width="14" stroke-linecap="round"/><path d="M168 170l65 11" stroke="#656665" stroke-width="3"/>'+
 '<path d="M45 145l-2 36-22 52 12 20M244 145l4 36 22 35-8 30" stroke="#efebd8" stroke-width="8" fill="none"/>'+
 '<rect x="17" y="261" width="256" height="46" rx="5" fill="url(#steel)"/><path d="M18 275H272" stroke="#2b3437" stroke-width="9" stroke-dasharray="5 6"/><path fill="#161c19" d="M15 307h42v22H15zm218 0h42v22h-42z"/>'+
 '<circle cx="87" cy="114" r="9" fill="#faf7e3" stroke="#484d43" stroke-width="3"/><circle cx="203" cy="114" r="9" fill="#faf7e3" stroke="#484d43" stroke-width="3"/>':
 '<path d="M15 19H195L188 182 140 270H70L22 182Z" fill="#e1e4dc" fill-opacity=".72" stroke="#636969" stroke-width="4"/>'+
 '<path d="M22 99Q56 93 98 99T188 94L182 182 136 269H74L28 181Z" fill="url(#beans)"/>'+
 '<path d="M33 21L41 182 79 269M165 22L157 181 131 266" stroke="#fff" opacity=".48" stroke-width="9" fill="none"/>'+
 '<rect x="6" y="4" width="198" height="20" rx="9" fill="url(#knob)"/><rect x="63" y="253" width="84" height="36" rx="4" fill="url(#chrome)"/>'+
 '<rect x="34" y="278" width="142" height="37" rx="10" fill="url(#knob)"/><rect x="22" y="307" width="166" height="78" rx="16" fill="url(#chrome)"/>'+
 '<path d="M23 341H187L179 565H31Z" fill="url(#knob)"/><rect x="52" y="323" width="106" height="63" rx="9" fill="#181e20" stroke="#85877e" stroke-width="3"/><rect x="69" y="333" width="72" height="28" rx="3" fill="#cee2d5"/>'+
 '<path d="M79 377h51v59h-51zM64 488h82v13H64zM84 433h42v12H84z" fill="url(#steel)"/><path d="M74 483l-13 40m72-40 13 40" stroke="#c4c6c0" stroke-width="10" fill="none"/>'+
 '<rect x="20" y="560" width="170" height="33" rx="6" fill="url(#steel)"/><rect x="7" y="580" width="196" height="28" rx="12" fill="url(#knob)"/>';
 const grad=(id,colors)=>'<linearGradient id="'+id+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>';
 const defs=grad('chrome',['6d706d','fffdee','c7ccc7','828783','ebeae1','aaa99f'])+grad('steel',['363d3e','aaa9a1','888e8b','c1c6c0','606563'])+grad('knob',['0c1012','414548','181f21','101516','303638'])+grad('green',['0a3128','416357','143a2d','103527'])+
 '<pattern id="beans" width="23" height="18" patternUnits="userSpaceOnUse"><rect width="23" height="18" fill="#33221b"/><ellipse cx="9" cy="6" rx="8" ry="5" fill="#68452d" transform="rotate(-23 9 6)"/><ellipse cx="17" cy="14" rx="7" ry="4" fill="#4a2d1f"/></pattern>';
 const dims=t===27?'290" height="338':'210" height="615';
 return img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+dims+'"><defs>'+defs+'</defs>'+drawing+'</svg>'))
}
const micra=equipment(27),leon=equipment(28);
function adaptKit(p){
 const j=p.items.findIndex(a=>a.t===12&&a.n==='Cafetera'&&a.w===65&&a.x===489&&a.y===542&&a.v===0&&a.z===0&&!a.r&&!a.h&&!a.d&&!a.photo&&!a.u&&a.p==null);
 if(j!==-1&&p.items.length<80&&!p.items.some(a=>machine(a.t)))p.items.splice(j,1,...sketch().filter(a=>machine(a.t)));
 return p
}

function sketch(){
 const placed=(t,v,z,x,y,w)=>Object.assign(piece(t,x,y,w),{v,z});
 const counter=(t,x,w)=>{const a=placed(t,0,0,x,0,w);a.y=Math.round(632-w*scale*types[t][2][3]/types[t][2][2]/2);return a};
 const shelf=(t,y,w)=>{let r=types[t][2];return placed(t,2,9,515,Math.round(y-w*3.7*r[3]/r[2]/2),w)};
 return [
 placed(26,0,16,768,317,273),placed(10,0,5,768,214,105),
 counter(27,452,29),counter(28,555,21),counter(13,725,56),counter(14,911,40),counter(15,1081,45),
 placed(26,0,16,768,651,273),
 placed(21,0,2,526,809,43),placed(22,0,2,768,809,45),placed(23,0,2,1010,809,43),
 placed(25,1,6,774,518,26),placed(24,1,7,1111,764,49),
 shelf(18,325,42),shelf(20,525,44),shelf(19,725,42),
 placed(16,2,18,786,738,48),placed(17,2,18,338,778,34)
 ]
}
const priceRows=[
 ['Latte o cappuccino',300,1],['Flat white',350],['Espresso',250],['Espresso doble',300],['Americano',250],['Iced latte',400,1],
 ['Matcha',350,1],['Matcha frío',400,1],['Chai',350,1],['Chai frío',400,1],['Dirty chai',500],['Chocolate',300],
 ['3 cookies',400],['Bizcocho o panettone',500],['Sirope extra',50]
];
const syrups=['Vainilla','Caramelo','Chocolate blanco','Chocolate negro','Fresa'];
const milks=['Avena','Entera','Sin lactosa','Coco','Almendra'];
const tasks=[
 ['Fachada y carteles',['Rótulo de Raíz y Grano','Guirnalda natural superior','Guirnalda natural de la barra','Cartel «Dónde estamos»','Cartel «Bebidas»','Cartel «Quiénes somos»','Caballete «Hay café»','Folleto de comida o pizarra']],
 ['Mostrador',['La Marzocco Linea Micra','Expositor de cookies','Bollería envasada','Escalera para exponer café','Bolsas de café','Cookies en paquetes de tres','Bizcocho o panettone']],
 ['Zona de preparación',['Nevera para hielo y leche','Hielo','Carrito de leches','Agua para el americano','Café de especialidad','Matcha','Chai','Chocolate']],
 ['Leches y bebidas vegetales',milks],['Siropes',syrups],
 ['Vasos y complementos',['Vasos para frío','Vasos para caliente · tamaño 1','Vasos para caliente · tamaño 2','Tapas','Pajitas','Azúcar','Sacarina','Cacao','Canela']],
 ['Molino',['Ceado Leon 800']]
];
const taskCount=tasks.flatMap(t=>t[1]).length;
function planFields(p){
 return {names:priceRows.map(([name],i)=>typeof p.names?.[i]==="string"&&Array.isArray(p.names)?p.names[i].trim().slice(0,36)||name:name),prices:priceRows.map(([,base],i)=>{const x=p.prices?.[i];return Number.isInteger(x)&&x>=0&&x<=100000?x:base}),ready:[...new Set((Array.isArray(p.ready)?p.ready:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<taskCount))]}
}
const productName=i=>project.names?.[i]||priceRows[i][0];
const cash=n=>money(n/100);
const basePrice=i=>project.prices?.[i]??priceRows[i][1],rate=(i,syrup=false)=>cash(basePrice(i)+(syrup?basePrice(14):0));
const ink='#193e32',cream='#fff6df',clay='#a44225';
function boardArt(g,t,w,h){
 g.save();g.scale(w/600,h/820);
 const back=t===22||t===24?ink:t===23?clay:cream,fg=back===cream?ink:cream;
 function block(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function words(v,y,s,face='Archivo',x=300,max=525){g.textAlign='center';g.fillStyle=fg;g.font='700 '+s+'px '+face+', sans-serif';g.fillText(v,x,y,max)}
 if(t===24){block(18,635,65,185,'#a97143');block(512,635,65,185,'#a97143');block(0,0,600,710,'#d7a364');block(26,26,548,658,ink)}
 else {block(0,0,600,820,back);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(21,21,558,778)}
 const logo=fg===ink?mark:emblem;
 if(logo.naturalWidth)g.drawImage(logo,245,48,110,152);
 words('RAÍZ Y GRANO',247,41);
 if(t===21){words('Dónde estamos',362,66,'Playfair');words('UFV',580,172,'Playfair');words('Todo el año',706,59)}
 if(t===22){words('Bebidas',375,103,'Playfair');['Café','Matcha','Chai','Chocolate'].forEach((v,i)=>words(v,470+i*86,54))}
 if(t===23){words('Quiénes',378,95,'Playfair');words('somos',492,95,'Playfair');words('SPECIALTY COFFEE',607,44);words('Hecho con amor',685,48);words('Natural',748,45)}
 if(t===24){words('HAY',421,141,'Playfair');words('CAFÉ',602,165,'Playfair')}
 if(t===25){words('Para acompañar',395,70,'Playfair');for(let i=12;i<=13;i++)words(productName(i)+'   '+rate(i),547+(i-12)*139,62)}
 g.restore()
}

// Cotas en cm de la ficha técnica. Las ubicaciones de las lejas son esquemáticas.
const views=['Frente','Lateral','Interior','Planta'];
const zones=[
 ['Ventana frontal',0,273,117],['Fachada hasta el alero',0,290,210],['Barra a suelo',0,290,91.3],
 ['Un lado del tejado',0,159,0,'line'],['Dos caídas del frente',0,318,0,'line'],['Triángulo superior',0,290,65,'roof'],
 ['Ventana lateral',1,171,117],['Pared lateral',1,200,210],['Borde lateral',1,200,0,'line'],
 ['Estante',2,97,20,'depth'],['Puerta trasera',2,70,172],['Escalón',2,36,0,'step'],
 ['Planta exterior',3,290,200,'depth'],['Saliente',3,113,0,'line'],['Perímetro exterior',3,980,0,'line'],
 ['Borde frontal',0,290,0,'line'],['Borde de ventana frontal',0,273,0,'line'],['Borde de ventana lateral',1,171,0,'line'],['Interior · referencia exterior',2,290,210,'room']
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
const viewOf=a=>a.v??0, zoneOf=a=>a.z??([0,9,26].includes(a.t)&&viewOf(a)<2?16+viewOf(a):viewOf(a)===0&&a.y<292?5:viewOf(a)===0&&a.y>655?2:defaults[viewOf(a)]);
// Miniaturas de las cuatro vistas y pruebas sin duplicar la compra.
let trial=null;
const viewButtons=[...document.querySelectorAll('#views button')];
function previewViews(){
 viewButtons.forEach((b,i)=>{
 let c=document.createElement('canvas');c.width=204;c.height=136;let g=c.getContext('2d');g.scale(c.width/W,c.height/H);frame(g,i);
 let img=document.createElement('img');img.alt='';img.src=c.toDataURL('image/webp',.9);b.prepend(img)
 })
}
function spot(a,z){
 const h=size(a)[1];
 const locations=[[768,470],[768,785],[768,810],[492,153],[768,178],[768,290-h/2],[768,337],[768,738],[768,103],[515,325-h/2],[1102,478],[1079,930],[768,528],[255,460],[768,675],[768,328],[768,321],[768,140]];
 let [x,y]=locations[z]||[768,493];
 if((z===0||z===6)&&([3,5,6].includes(a.t)||machine(a.t)))y=(z===0?635:553)-h/2;
 a.x=x;a.y=clamp(y,Math.min(h/2,490),H-Math.min(h/2,490))
}
function summaryFit(a,z){
 const [,v,w,h,k]=zones[z],lines=metrics(a,z),fails=lines.find(([n])=>n===false),unknown=lines.find(([n])=>n===null);
 let label=fails?(k==='line'?'Se queda corto':'No cabe'):unknown?(k==='depth'?'Falta el fondo':'Falta el alto'):k==='line'?'Cubre el tramo':z===12?'Cabe en el contorno exterior':z===10?'Dentro del marco':z===11?'Dentro de la medida':z===9?'Cabe en la base':'Cabe por medidas';
 let text=fails?fails[1]:unknown?(lines[0][0]?'El ancho cabe. Añade '+(k==='depth'?'el fondo':'el alto')+'.':'Añade la medida'):lines.map(l=>l[1]).join(' · ');
 if(!fails&&!unknown&&z===9)text='Sobran '+fmt(97-a.w)+' cm de ancho y '+fmt(20-a.d)+' de fondo. Comprueba el alto.';
 if(!fails&&!unknown&&z===12)text='Comprueba el paso libre y el espacio útil.';
 if(machine(a.t)&&[0,6].includes(z)&&!fails){label='Falta medir la barra';text='Comprueba el fondo útil y el espacio para trabajar.'}
 if(a.r&&k!=='line')text+=' Sin contar el giro.';
 return {label,text,status:fails?'bad':unknown?'ask':'ok',place:zones[z][0]+' · '+fmt(w)+(h?' × '+fmt(h):'')+' cm'}
}
let focusZone=null,showcase=false;
function present(yes){
 showcase=yes;focusZone=null;resetZoom();document.body.classList.toggle('showcase',yes);draw();panel()
}
$('seeResult').onclick=()=>present(true);
$('goBack').onclick=()=>present(false);
$('sendResult').onclick=()=>$('share').click();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&showcase&&!$('dialog').open)present(false)});
const anchors=[
 [[5,505,253,'Tejado'],[0,891,417,'Ventana'],[2,1170,774,'Frontal']],
 [[8,552,105,'Luces'],[6,848,368,'Ventana'],[7,584,737,'Pared']],
 [[9,521,258,'Estante superior'],[9,521,458,'Estante central'],[9,521,658,'Estante inferior'],[10,1100,430,'Puerta']],
 [[12,612,502,'Suelo'],[12,972,502,'Suelo']]
];
const candid=[27,28,13,15,14,2,1,3,5,26,10,9,4,16,17,18,19,20,21,22,23,24,25,0,6,7,8];
const recommended={5:[2,1,10,4,8],0:[27,28,13,15,14,3,5,2,6,1,7],2:[21,22,23,7,10,1,2],8:[9,0,4],6:[25,13,14,1,3,2,7],7:[24,10,1,7],9:[18,19,20,5,6,3,8],10:[1,4,2,7],12:[3,6,5]};
function uiState(){
 const selected=!!active(),shopping=mode==='list',onMenu=mode==='menu';
 if(selected||shopping||measures||onMenu){showcase=false;document.body.classList.remove('showcase')}
 document.body.dataset.page=onMenu?'menu':shopping?'list':measures?'rulers':trial?'trial':selected?'edit':'decor';
 document.body.dataset.view=view;
 $('measure').setAttribute('aria-pressed',measures);
 $('catalog').setAttribute('aria-pressed',!shopping&&!measures&&!onMenu);
 $('list').setAttribute('aria-pressed',shopping);$('menu').setAttribute('aria-pressed',onMenu);
 $('hint').textContent=showcase?'Elige una vista para verla en grande':trial?'Prueba otra vista o elige «Colocar aquí»':selected?'Arrastra la pieza o pruébala en otra vista':measures?'Toca una medida para comparar':focusZone?'Toca una foto para colocar el adorno':view===3?'Ubicaciones orientativas · Toca una pieza para editarla':'Toca un + para decorar esa zona';
 $('sideName').textContent='Medidas · '+views[view];
}
function newItem(t,where=focusZone){
 const a=piece(t);a.v=view;
 if(t===11)a.n='Mi producto';
 let z=where?where[0]:zoneOf(a);
 if(!where&&view===0&&[1,2].includes(t))z=5;
 if(!where&&view===0&&[7,21,22,23].includes(t))z=2;
 if(!where&&view===0&&t===10)z=5;
 if(view===2&&[16,17].includes(t))z=18;
 if([0,9,26].includes(t)&&view<2)z=view===0?16:(z===8?8:17);
 if(![0,9,26].includes(t)&&z===8)z=6;
 a.z=z;spot(a,z);
 if(where&&z===9){a.y=clamp(where[2]+67-size(a)[1]/2,0,H)}
 if(where&&z===12)a.x=where[1];
 if(where&&z===2&&a.w<80)a.x=where[1];
 if(where&&z===5&&[2,4,8].includes(t)){a.x=where[1];a.y=where[2]}
 if(!where&&z===5&&[2,4,8].includes(t)){a.x=580;a.y=237}
 if(!where&&z===2&&a.w<90)a.x=1085;
 if([0,6].includes(z)&&[3,5,6].includes(t))a.x=where?where[1]:768;
 if([0,6].includes(z)&&![3,5,6,0,9].includes(t)&&where)a.x=where[1];
 if([0,6,18].includes(z)&&((t>=12&&t<=25)||machine(t)))a.y=clamp((z===0?632:z===6?553:862)-size(a)[1]/2,0,H);
 return a
}
function drawSample(g,a){
 const [w,h]=size(a);g.save();g.translate(a.x,a.y);g.rotate(a.r*Math.PI/180);
 g.shadowColor='#210f074a';g.shadowBlur=6;g.shadowOffsetY=3;
 if(viewOf(a)===3){g.fillStyle='#33644bcc';g.fillRect(-w/2,-h/2,w,h); }
 else paint(g,a,w,h);g.restore()
}
function tryOther(v){
 const a=trial||active(); if(!a)return;
 if(viewOf(active())===v)return active();
 if(trial&&viewOf(trial)===v)return trial;
 let sample={...a,v,z:undefined,y:493};
 if(v===0&&[1,2].includes(a.t))sample.z=5;
 spot(sample,zoneOf(sample));return sample
}
function thumbnail(v,example){
 const c=document.createElement('canvas'),g=c.getContext('2d');
 c.width=300;c.height=192;
 let w=[1470,1430,1490,1536][v],x=W/2,y=499;
 if(example){
 const [a,b]=size(example),z=zoneOf(example);
 w=Math.min(W,Math.max(420,a*1.65,b*2.35));
 x=clamp(example.x,w/2,W-w/2);y=clamp(example.y,w*.32,H-w*.32)
 }
 g.translate(c.width/2,c.height/2);g.scale(c.width/w,c.width/w);g.translate(-x,-y);
 frame(g,v);if(v===3)drawPlan(g);
 items().forEach((a,i)=>{if(viewOf(a)===v&&i!==idx)drawSample(g,a)});
 const selected=example||tryOther(v);if(selected)drawSample(g,selected);
 return c.toDataURL('image/webp',.88)
}
let repaint=0;
function refreshViews(){
 if(repaint)cancelAnimationFrame(repaint);
 repaint=requestAnimationFrame(()=>{
 repaint=0;if(drag||mode==='list'||mode==='menu')return;
 viewButtons.forEach((b,v)=>{const i=b.querySelector('img');if(i)i.src=thumbnail(v)})
 })
}
function showPins(){
 const area=$('pins');
 if(area.dataset.v!==String(view)){
 area.dataset.v=view;area.replaceChildren();
 anchors[view].forEach((locator,j)=>{
 const [z,x,y,n]=locator,b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Decorar '+n.toLowerCase());b.dataset.spot=j;
 b.style.left=(100*x/W)+'%';b.style.top=(100*y/H)+'%';b.innerHTML=icon('plus');
 b.onclick=()=>{focusZone=focusZone===locator?null:locator;draw();panel()};
 area.append(b)
 })
 }
 Array.from(area.children).forEach((b,i)=>{
 b.setAttribute('aria-pressed',focusZone===anchors[view][i]);
 const [,x,y]=anchors[view][i];
 const occupied=items().some(a=>viewOf(a)===view&&Math.hypot(a.x-x,a.y-y)<78);
 b.style.left=((x+(occupied?(x>900?-160:155):0))*100/W)+'%'
 })
}
function catalogUI(p){
 const z=focusZone?.[0],subset=[...new Set([...(recommended[z]||[]),...candid])];
 document.body.classList.toggle('picked',!!focusZone);
 $('choiceTitle').textContent=focusZone?focusZone[3]:'Añadir a la caseta';
 $('where').textContent=focusZone?fmt(zones[z][2])+(zones[z][3]?' × '+fmt(zones[z][3]):'')+' cm':'';
 let grid=document.createElement('div');grid.className='grid';p.replaceChildren(grid);
 for(const t of subset){
 const a=newItem(t),b=document.createElement('button');
 b.className='tile';b.dataset.type=t;
 const i=document.createElement('img');i.alt='';i.src=focusZone?thumbnail(view,a):previews[t];
 const name=document.createElement('span');name.textContent=types[t][0];
 b.append(i,name);
 const already=machine(t)?items().findIndex(item=>item.t===t):-1;
 if(already>=0){b.setAttribute('aria-label','Ver '+types[t][0]+' en la caseta');b.classList.add('inKit')}
 b.onclick=()=>already>=0?select(already):add(a);grid.append(b)
 }
 const other=document.createElement('button');other.id='new';other.className='tile';
 other.innerHTML='<i>'+icon('plus')+'</i><span>Otro producto</span>';
 other.onclick=()=>add(newItem(11));grid.append(other);
}
$('closeZone').onclick=()=>{focusZone=null;draw();panel()};
$('own').onclick=()=>$('directPhoto').click();
$('directPhoto').onchange=async e=>{
 const input=e.target,file=input.files[0];if(!file)return;
 const a=newItem(11),v=view;input.value='';
 try{const address=URL.createObjectURL(file),picture=img(address);
 try{await picture.decode()}finally{URL.revokeObjectURL(address)}
 const c=document.createElement('canvas'),s=Math.min(1,520/Math.max(picture.width,picture.height));
 c.width=picture.width*s;c.height=picture.height*s;
 c.getContext('2d').drawImage(picture,0,0,c.width,c.height);a.photo=c.toDataURL('image/webp',.85);
 if(a.photo.length>790000)a.photo=c.toDataURL('image/jpeg',.8);
 if(mode==='catalog'&&view===v)add(a)
 }catch{toast('No pude abrir la foto. Prueba con un JPG o PNG.')}
};
$('collapse').onclick=()=>{setExpanded(false);if(mode==='list')select(-1);else if($('extras')){$('extras').open=false;$('panel').scrollTop=0}};
function sizeCard(a){
 const z=zoneOf(a),[name,v,w,h,k]=zones[z],extra=k==='depth'?'d':'h';
 const lines=metrics(a,z),fails=lines.find(([n])=>n===false),pending=lines.some(([n])=>n===null);
 const estimate=k!=='room'&&!a[extra]&&!['line','step','depth'].includes(k)&&a.t!==11;
 const assumed=estimate?Math.round(size(a)[1]/scales[v]*10)/10:null;
 const predicted=estimate?metrics({...a,h:assumed},z):lines;
 const test=predicted.every(([x])=>x===true);
 let title=fails?(k==='line'?'Se queda corto':'No cabe'):estimate?(test?'Parece que cabe':'Parece demasiado alto'):pending?(k==='depth'?'Falta el fondo':'Falta el alto'):k==='line'?'Cubre el tramo':z===9?'Cabe en la base':z===12?'Dentro del contorno':'Cabe por medidas';
 let message=fails?fails[1]:estimate?'Alto estimado de '+fmt(assumed)+' cm. Confirma la medida.':pending?'Añade la medida del producto.':k==='line'?lines[0][1]:z===12?'Mide también el interior libre.':z===9?'Comprueba el alto entre baldas.':k==='step'?'Deja libre el paso.':'Sin contar giro, soportes ni otras piezas.';
 if(k==='room'){title=fails?'Demasiado alto':'Confirma el espacio';message='Comprueba ancho, fondo y paso libre en la caseta.'}
 if(a.t>=12&&a.t<=20&&!fails&&!a.h&&k!=='room'&&k!=='depth'){title='Tamaño orientativo';message='Introduce las medidas reales del producto.'}
 if(machine(a.t)&&[0,6].includes(z)&&!fails){title='Falta medir la barra';message='Fondo de la pieza · '+(a.d?fmt(a.d)+' cm':'pendiente')+'. Deja espacio para trabajar.'}
 const result=$('verdict'),available=w,used=k==='step'?a.h:a.w;
 result.className=fails?'bad':pending?'ask':'ok';
 result.innerHTML='<span class="signal">'+(fails?'×':pending?'?':'✓')+'</span><span class="reading"><strong>'+title+'</strong><span>'+name+' · '+fmt(w)+(h?' × '+fmt(h):'')+' cm</span><small>'+message+'</small></span>';
 if(!fails&&!pending&&k!=='room'&&k!=='step'&&k!=='line'&&z!==12){
 const free=fmt(Math.round((w-used)*100)/100);
 result.querySelector('small').textContent=(w===used?'Ancho justo.':'Sobran '+free+' cm de ancho.')+(z===9?' Revisa el alto.':a.r?' Sin contar el giro.':'');
 }
 if(used&&k!=='room'&&k!=='step'){
 const meter=document.createElement('div');meter.className='meter';
 meter.innerHTML='<i style="width:'+Math.min(100,used/available*100)+'%"></i>';result.querySelector('.reading').append(meter)
 }
}
function quickInfo(){
 const a=trial||active();uiState();showPins();
 if(a)sizeCard(a);
}


function trialInputs(){
 const z=zoneOf(trial),kind=zones[z][4],two=kind==='depth'?'d':'h';
 const input=(key,label)=>'<label>'+label+' (cm)<input data-dim="'+key+'" inputmode="decimal" placeholder="¿Cuánto mide?" value="'+(trial[key]??'')+'"></label>';
 $('trialSizes').innerHTML=input('w',kind==='line'?'Largo':'Ancho')+(kind==='line'?'':input(two,two==='d'?'Fondo':'Alto'));
 const fields=[...$('trialSizes').querySelectorAll('input')];
 $('placeHere').disabled=false;
 fields.forEach(f=>f.oninput=()=>{
 if(!trial)return;
 let raw=f.value.trim().replace(',','.'),key=f.dataset.dim,ok=raw===''?key!=='w':+raw>=.1&&+raw<=5000;
 f.setCustomValidity(ok?'':'Escribe una medida entre 0,1 y 5.000 cm');
 $('placeHere').disabled=fields.some(i=>!i.validity.valid);
 if(!ok){f.reportValidity();return}
 trial[key]=raw===''?null:Math.round(+raw*100)/100;
 spot(trial,z);draw()
 })
}

function switchView(v){focusZone=null;
 resetZoom();setExpanded(false);
 const a=active();
 if(!a){trial=null;view=v;idx=-1;mode='catalog';draw();panel();return}
 const previous=trial;view=v;trial=null;
 if(viewOf(a)!==v){
 trial={...(previous||a),v,z:undefined,y:493};
 if(v===0&&[1,2].includes(a.t))trial.z=5;
 spot(trial,zoneOf(trial));trialInputs()
 }
 draw()
}
$('placeHere').onclick=()=>{
 if(!trial||!active()||$('placeHere').disabled)return;
 record();Object.assign(active(),trial);trial=null;refresh()
};
$('returnView').onclick=()=>{if(active())switchView(viewOf(active()))};
$('browse').onclick=()=>{trial=null;select(-1)};
$('quickDone').onclick=()=>select(-1);
$('quickFit').onclick=()=>{if(active())compare(zoneOf(active()))};
$('verdict').onclick=()=>{if(!trial&&active())compare(zoneOf(active()))};
$('more').onclick=()=>{
 modal('Mi caseta','<button class="wide line" id="showBoards">Carta y carteles</button><button id="allSizes" class="wide line">Todas las medidas</button><button id="myBudget" class="wide line">Presupuesto</button><button id="myFiles" class="wide line">Mis diseños</button><button id="sendIt" class="wide primary">Compartir o descargar</button>');
 $('showBoards').onclick=()=>{closeModal();tab='posters';showSection('menu')};
 for(const [b,id] of [['allSizes','guide'],['myBudget','budget'],['myFiles','designs'],['sendIt','share']])$(b).onclick=()=>{closeModal();$(id).click()}
};
function decoratePanel(a){
 let p=$('panel'),box=document.createElement('details');
 box.id='extras';box.innerHTML='<summary>Foto, tienda y más</summary>';
 const half=p.querySelector('.half'),name=$('name').parentElement,price=$('price').parentElement,controls=p.querySelector('.separator'),angle=$('angle').parentElement;
 let quick=document.createElement('div');quick.id='simpleEdit';quick.innerHTML='<div class="simpleTitle"><img class="prev" alt=""><b></b><button class="primary" id="finished">Listo</button></div>';
 quick.querySelector('img').src=a.photo||previews[a.t];quick.querySelector('b').textContent=a.n;
 let row=p.firstElementChild,old=row.nextElementSibling;
 const z=zoneOf(a),kind=zones[z][4],isDepth=kind==='depth',k=isDepth?'d':'h';
 const extra=document.createElement('label');
 extra.innerHTML=(isDepth?'Fondo':'Alto')+' (cm)<input id="second" type="text" inputmode="decimal" placeholder="¿Cuánto mide?" value="'+(a[k]??'')+'">';
 const second=extra.querySelector('input');
 let changed=false;
 second.oninput=()=>{
 let n=second.value.trim().replace(',','.');
 if(n!==''&&(!(Number(n)>=.1)||+n>5000)){second.setCustomValidity('Indica una medida entre 0,1 y 5.000 cm');second.reportValidity();return}
 second.setCustomValidity('');if(!changed){record();changed=true}a[k]=n===''?null:Math.round(+n*100)/100;
 $('fit').innerHTML=comparison(a,z);draw();save()
 };
 second.onchange=()=>{changed=false;if(!second.validity.valid){second.setCustomValidity('');second.value=a[k]??''}};
 if(kind==='line')$('cm').parentElement.firstChild.textContent='Largo (cm)';
 if(!a.h&&a.t!==11&&!isDepth&&kind!=='line')second.placeholder='≈ '+fmt(Math.round(size(a)[1]/scales[view]))+' cm';
 const fitButton=$('fitButton');fitButton.textContent='Elegir otra zona o medida';
 const fit=$('fit');fit.remove();fitButton.remove();half.remove();price.remove();
 if(kind!=='line')half.append(extra);else half.classList.add('single');
 old.remove();row.remove();controls.remove();
 box.append(old,name);
 if($('style'))box.append($('style').parentElement);
 box.append(price);
 while(p.firstChild)box.append(p.firstChild);
 quick.append(half);
 if(machine(a.t)){
   const spec=document.createElement('p'),dims=specs[a.t];spec.className='machineFacts';
   spec.textContent=(a.t===27?'La Marzocco Linea Micra':'Molino Ceado Leon 800')+' · '+fmt(dims[0])+' cm de ancho, '+fmt(dims[1])+' de alto y '+fmt(dims[2])+' de fondo según ficha.';
   quick.append(spec)
 }
 const act=document.createElement('div');act.className='quickActions';act.append($('remove')||controls.firstElementChild,row.lastElementChild);
 p.append(quick,act,box,fitButton);
 box.append(fit);
 act.insertBefore(fitButton,act.lastChild);fitButton.textContent='Cambiar zona';fitButton.className='line';
 if(a.t===11&&!a.photo){
 let imageButton=document.createElement('button');imageButton.id='snap';imageButton.textContent='Poner una foto del producto';imageButton.onclick=()=>$('pick').click();quick.append(imageButton);
 let pick=document.createElement('div');pick.className='chooser';
 pick.innerHTML='<small>¿A qué se parece?</small><div>'+types.map(([name],i)=>'<button data-look="'+i+'" aria-label="'+name+'"><img alt="" src="'+previews[i]+'">'+name+'</button>').join('')+'</div>';
 quick.after(pick);
 pick.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('style').value=b.dataset.look;$('style').dispatchEvent(new Event('change'))})
 }
 $('finished').onclick=()=>select(-1);
 if(a.t===10||(a.t>=21&&a.t<=25)){
 let b=document.createElement('button');b.id='seePoster';b.className='wide line';b.textContent='Ver e imprimir cartel';b.onclick=()=>openSheet(a.t===10?6:a.t-20);quick.append(b)
 }
 if(a.t===7||a.t===10)quick.append($('caption').parentElement);
 box.ontoggle=()=>{if(!box.isConnected)return;setExpanded(box.open);p.scrollTop=0};
 $('name').addEventListener('input',()=>quick.querySelector('b').textContent=a.n||'Producto')
}


function tabs(){quickInfo();refreshViews();
 document.querySelectorAll('#views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===view));
 $('board').setAttribute('aria-label',views[view]+'. Selecciona una pieza para moverla. También puedes abrirla en la lista.');
 if($('dimensions').dataset.v!==String(view)){
 $('dimensions').dataset.v=view;
 $('dimensions').innerHTML=facts[view].map(([n,s,k])=>'<button data-zone="'+k+'"><span>'+n+'</span><b>'+s+' cm</b></button>').join('');
 $('dimensions').querySelectorAll('button').forEach(b=>b.onclick=()=>compare(+b.dataset.zone))
 }
}
// Referencias en planta. Las piezas originales se conservan en su vista.
function planItems(){
 return items().flatMap((a,j)=>{
 const v=viewOf(a);
 if(a.t<12||a.t>20||v===3||j===idx)return [];
 let x=clamp(768+(a.x-768)*scales[3]/scales[v],486,1050),y=615;
 if(v===2){x=a.t>=18?685+(a.t-18)*116:clamp(x,481,1040);y=a.t>=18?311:427}
 if(v===1){x=1042;y=clamp(318+(a.x-443)*.38,335,542)}
 return [{a,j,x,y}];
 })
}
function drawPlan(g){
 const refs=planItems();
 if(!refs.length)return;
 g.save();g.fillStyle='#fffaee';g.fillRect(426,242,680,113);
 g.fillStyle='#dec5a1';g.fillRect(430,552,678,141);g.fillRect(622,250,366,125);
 for(const {a,x,y} of refs){
 const [w,h]=size(a),factor=Math.min(123/w,104/h);
 g.save();g.translate(x,y);paint(g,a,w*factor,h*factor);g.restore()
 }
 g.restore()
}

function frame(g,v){
 if(v===0){g.drawImage(bg,0,0,W,H);return}
 const pine='#24493b',wood='#845132',edge='#643b25';
 function rect(x,y,w,h,fill,stroke){g.fillStyle=fill;g.fillRect(x,y,w,h);if(stroke){g.strokeStyle=stroke;g.lineWidth=4;g.strokeRect(x,y,w,h)}}
 function timber(x,y,w,h){
 rect(x,y,w,h,'#cc9965',wood);
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 for(let j=0;j<h;j+=258)g.drawImage(bg,334,669,868,262,x,y+j,w,258);
 const shade=g.createLinearGradient(x,y,x,y+h);shade.addColorStop(0,'#2d1209aa');shade.addColorStop(.38,'#f9c17321');shade.addColorStop(1,'#48210545');rect(x,y,w,h,shade);g.restore()
 }
 function label(x,y,s,c=pine){g.font='600 40px Archivo';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)}
 const wash=g.createLinearGradient(0,0,0,H);wash.addColorStop(0,'#eee4d0');wash.addColorStop(1,'#d7c6ab');rect(0,0,W,H,wash);
 if(v!==3){g.save();g.fillStyle='#45241039';g.shadowColor='#50290b66';g.shadowBlur=42;g.beginPath();g.ellipse(768,v===1?909:866,v===1?427:584,27,0,0,2*Math.PI);g.fill();g.restore()}
 if(v===1){
 timber(388,105,760,798);rect(356,73,824,36,edge);rect(380,105,18,798,wood);rect(1138,105,18,798,wood);
 rect(443,112,650,445,'#593d2e',edge);g.drawImage(bg,364,366,808,262,443,112,650,445);rect(443,114,650,32,'#443126');rect(418,553,700,25,'#b67745',edge);
 }else if(v===2){
 timber(230,85,1073,777);rect(217,70,1099,30,edge);rect(216,85,22,777,wood);rect(1292,85,22,777,wood);
 for(let y of [325,525,725]){g.save();g.shadowColor='#321e0cba';g.shadowBlur=24;g.shadowOffsetY=18;rect(335,y,359,23,edge);g.restore();rect(331,y-7,367,9,'#ffd289');rect(351,y+20,12,35,edge);rect(663,y+20,12,35,edge)}
 rect(973,226,259,636,'#986035',edge);timber(994,246,217,594);rect(990,246,12,594,wood);rect(1203,246,12,594,wood);rect(1000,514,50,12,'#42342b');
 rect(945,864,315,133,'#a69b84','#675e50');label(510,178,'Estantes','#fff6db');label(1100,174,'Acceso','#fff6db')
 }else{
 const u=scales[3],w=290*u,h=200*u,l=(W-w)/2,e=113*u;
 timber(l-e,260,e,420);timber(l+w,260,e,420);
 rect(l,218,w,h,'#fffaf0',pine);rect(l,218,w,17,pine);rect(l,218,14,h,pine);rect(l+w-14,218,14,h,pine);rect(l,218+h-20,w,20,wood);
 label(768,158,'Trasera');label(768,854,'Frente');label(768,305,'Exterior · 5,80 m²')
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
 h(335,268,359,'97 cm');vert(128,85,777,'210 cm');vert(1364,226,636,'172 cm');h(973,788,259,'70 cm');vert(1364,864,133,'36 cm');g.save();g.textAlign='center';g.fillStyle='#fff6db';g.font='700 41px Archivo';g.fillText('Fondo 20 cm',515,826);g.restore()
 }else{
 h(403,956,730,'290 cm');vert(1476,218,504,'200 cm');h(118,732,285,'113 cm');h(1133,732,285,'113 cm')
 }}
function metrics(a,z){
 let [,v,wide,other,kind]=zones[z],w=a.w,h=a.h,d=a.d;
 const delta=(limit,value)=>Math.round((limit-value)*100)/100;
 function check(label,lim,val){if(!val)return [null,label+' pendiente'];let x=delta(lim,val);return [x>=0,label+' · '+(x===0?'justo, sin margen':x>0?'sobran '+fmt(x)+' cm':'excede en '+fmt(-x)+' cm')]}
 if(kind==='line'){let n=delta(w,wide);return [[n>=0,n===0?'Longitud justa, sin holgura':n<0?'Faltan '+fmt(-n)+' cm para cubrir el tramo':'Sobran '+fmt(n)+' cm de longitud']]}
 if(kind==='room')return [check('Alto',210,h),[null,'Comprueba el espacio útil en el suelo']];if(kind==='step')return [check('Alto',wide,h)];
 let result=[check('Ancho',wide,w)];
 if(kind==='roof'&&w<=wide){other=65*(1-w/290);result.push(check('Alto con la pieza centrada ('+fmt(other)+' cm)',other,h))}
 else result.push(kind==='depth'?check('Fondo',other,d):check('Alto',other,h));
 if(machine(a.t)&&[0,6].includes(z))result.push([null,'Mide la barra · fondo de la pieza '+(d?fmt(d)+' cm':'pendiente')]);
 return result
}
function comparison(a,z){
 const [,v,w,h,k]=zones[z],lines=metrics(a,z),warning=lines.some(l=>l[0]===false),pending=lines.some(l=>l[0]==null);
 let msg=z===11?'La ficha indica 36 cm para el escalón. Comprueba en la caseta su orientación y deja libre el acceso.':z===14?'Perímetro del cuerpo de la caseta sin salientes. Deja margen para las esquinas.':k==='line'?'Para luces o guirnaldas, añade margen para la caída y la fijación.':k==='roof'?'Rectángulo centrado, con la base apoyada en la del triángulo.':z===12?'El tamaño exterior no indica el espacio interior libre.':z===9?'Mide también la separación entre baldas y comprueba la carga.':z===2?'La cota de 91,3 cm mide la altura de la barra. Comprueba la superficie útil.':'Medidas sin giro, herrajes ni otros objetos.';
 if(a.w*scales[v]>W||(v===3?a.d:a.h)*scales[v]>H)msg+=' El dibujo se recorta al superar la vista.';
 return '<div class="checkResult '+(warning?'warn':pending?'pending':'')+'"><strong>'+summaryFit(a,z).label+' · '+zones[z][0]+' · '+fmt(w)+(h?' × '+fmt(h):'')+' cm</strong>'+lines.map(l=>'<span>'+l[1]+'</span>').join('')+'<small>'+msg+'</small></div>'
}
function options(z){return zones.map(([n,v,w,h],j)=>'<option value="'+j+'" '+(j===z?'selected':'')+'>'+views[v]+' · '+n+' ('+fmt(w)+(h?' × '+fmt(h):'')+' cm)</option>').join('')}
function changeZone(a,z){focusZone=null;measures=false;let prev=zoneOf(a);resetZoom();
 if(viewOf(a)!==zones[z][1]){a.v=zones[z][1];a.x=768;a.y=493}
 if(!items().includes(a)||prev!==z)spot(a,z);
 a.z=z;view=viewOf(a)
}
function compare(z,fresh=false){
 let a=fresh?null:active();
 modal(a?'Comparar '+a.n:'Comprobar un producto',
 '<p class="sub">Elige dónde lo pondrías y copia las medidas de la tienda.</p><label>Zona<select id="zone">'+options(z)+'</select></label><div class="row"><label>Unidad<select id="unit"><option value="1">cm</option><option value="100">m</option><option value="0.1">mm</option></select></label><label>Ancho / largo<input inputmode="decimal" id="cw" placeholder="0"></label><label>Alto<input inputmode="decimal" id="ch" placeholder="—"></label><label>Fondo<input inputmode="decimal" id="cd" placeholder="—"></label></div><div id="match" aria-live="polite"></div><details id="shopInfo"><summary>Nombre, enlace y precio (opcional)</summary><label>Producto<input maxlength="70" id="cn" placeholder="Ej. Guirnalda de eucalipto" value="'+esc(a?.n)+'"></label><label>Enlace de cualquier tienda<input type="url" maxlength="1600" id="cu" placeholder="https://…" value="'+esc(a?.u)+'"></label><label>Precio (€)<input inputmode="decimal" type="number" step=".01" min="0" max="100000" id="cp" placeholder="Pendiente" value="'+(a?.p??'')+'"></label></details><p class="sub" id="error"></p><button class="primary wide" id="place">'+(a?'Aplicar y ver en su zona':'Añadir al diseño')+'</button>');
 if(a){let b=document.createElement('button');b.className='line wide';b.id='newCheck';b.textContent='Comparar otro producto sin cambiar este';b.onclick=()=>compare(+$('zone').value,true);$('form').append(b)}
 let unit=1,keys=['w','h','d'],read=k=>$('c'+k).value.trim(),parse=k=>read(k)===''?null:Math.round(Number(read(k).replace(',','.'))*unit*100)/100;
 for(let k of keys)$('c'+k).value=a?.[k]??'';
 function update(){let m={w:parse('w'),h:parse('h'),d:parse('d')};let invalid=keys.some(k=>m[k]!=null&&(!(m[k]>=.1)||m[k]>5000));$('match').innerHTML=invalid?'<p>Usa números entre 0,1 y 5.000 cm.</p>':(m.w||(+$('zone').value===11&&m.h))?comparison(m,+$('zone').value):'<p>Introduce el ancho o largo para comparar. Para el escalón usa el alto.</p>';
 $('place').disabled=invalid||!m.w;$('place').title=m.w?'':'Para colocarlo indica también el ancho';return m}
 $('unit').onchange=()=>{let prev=unit;unit=+$('unit').value;for(let k of keys)if(read(k))$('c'+k).value=Number((Number(read(k).replace(',','.'))*prev/unit).toFixed(5));update()};
 $('zone').onchange=update;for(let k of keys)$('c'+k).oninput=update;update();
 $('place').onclick=()=>{let data=update();if($('place').disabled)return;if(!$('cp').validity.valid){$('shopInfo').open=true;$('cp').reportValidity();return};if($('cu').value&&!url($('cu').value)){$('shopInfo').open=true;$('error').textContent='Usa un enlace completo con https://';return}
 if(!a&&items().length>=80){$('error').textContent='Ya hay 80 piezas en el diseño.';return}
 let it=a||piece(11);record();Object.assign(it,data,{n:$('cn').value.trim()||'Producto',u:url($('cu').value),p:$('cp').value===''?null:+$('cp').value});changeZone(it,+$('zone').value);
 if(!a){items().push(it);idx=items().length-1}trial=null;mode='edit';closeModal();refresh();select(idx)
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

const photos=new Map(),previews=[],key='ryg.caseta.lu.v1';
function piece(t,x=768,y=493,w=types[t][1],r=0){return {t,x,y,w,r,...(machine(t)?{h:specs[t][1],d:specs[t][2]}:{}),n:types[t][0],p:types[t][4]??null,u:types[t][5]||'',txt:t===10?'Raíz y Grano':'',photo:''}}
function initial(){return [piece(0,766,316),piece(9,770,338),piece(1,768,192,50),piece(2,439,400,28,-10),piece(2,1092,400,28,10),piece(4,336,318,33),piece(4,1199,318,33),piece(3,405,558,36),piece(6,512,589,33),piece(5,1110,574,23),piece(10,768,790,119)].map(a=>{if(a.t===1)a.z=5;if(a.t===10)a.z=2;return a})}
let project={items:sketch(),limit:null,...planFields({})},idx=-1,mode='catalog',past=[],future=[],measures=false,drag,timer;
const clone=x=>JSON.parse(JSON.stringify(x)),items=()=>project.items,active=()=>items()[idx];
function toast(s){clearTimeout(timer);$('notice').hidden=false;$('notice').textContent=s;timer=setTimeout(()=>$('notice').hidden=true,3600)}
function url(u){try{let v=new URL(u);if(v.protocol==='https:'&&!v.username&&!v.password&&v.href.length<=1600)return v.href}catch{}return ''}
function clean(raw){
 if(!Array.isArray(raw?.items)||raw.items.length>80)throw Error();
 return {...planFields(raw),limit:raw.limit==null?null:clamp(raw.limit,0,1e6),items:raw.items.map(a=>{
 let t=Number.isInteger(a.t)&&types[a.t]?a.t:11,v=Number.isInteger(a.v)&&views[a.v]?a.v:0,z=Number.isInteger(a.z)&&zones[a.z]?.[1]===v?a.z:undefined;
 return {t,v,z,h:a.h?clamp(a.h,.1,5000):null,d:a.d?clamp(a.d,.1,5000):null,x:clamp(a.x,0,W),y:clamp(a.y,0,H),r:clamp(a.r,-180,180),w:clamp(a.w,.1,5000),n:String(a.n||types[t][0]).slice(0,70),p:a.p==null?null:clamp(a.p,0,1e5),u:url(a.u),txt:String(a.txt||'').slice(0,32),photo:typeof a.photo==='string'&&a.photo.length<800000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a.photo)?a.photo:''}
 })}}
function save(){try{localStorage.setItem(key,JSON.stringify(project));$('save').textContent=phoneMode.matches?'Guardado en este móvil':'Guardado en este dispositivo'}catch{$('save').textContent='Sin guardar · descarga el diseño'}}
function record(prev=clone(project)){past.push(prev);if(past.length>30)past.shift();future=[]}
function refresh(){save();if(previews.length)previews[25]=preview(25);draw();cost();panel()}
function select(i){focusZone=null;measures=false;trial=null;if(i>=0&&items()[i]&&viewOf(items()[i])!==view)resetZoom();setExpanded(false);idx=i;if(active())view=viewOf(active());mode=i<0?'catalog':'edit';draw();panel()}
function moveHistory(a,b){if(!a.length)return;focusZone=null;measures=false;resetZoom();trial=null;setExpanded(false);b.push(project);project=a.pop();idx=-1;if(!['list','menu'].includes(mode))mode='catalog';refresh()}
function photo(a){if(!a.photo)return;if(!photos.has(a.photo)){const i=img(a.photo);i.onload=()=>{draw();if(mode==='list')panel()};photos.set(a.photo,i)}return photos.get(a.photo)}
function size(a){let v=viewOf(a),u=scales[v],w=a.w*u,i=photo(a),c=types[a.t][2];
 if(v===3)return [w,a.d?a.d*u:54];
 return [w,a.h?a.h*u:w*(i?.naturalWidth?clamp(i.naturalHeight/i.naturalWidth,.1,3):(a.t===0||a.t===26)?.116:c?c[3]/c[2]:a.t===9?.075:a.t===10?.32:.74)]}
function paint(g,a,w,h){
 let t=a.t,i=photo(a),src=types[t][2];g.save();g.translate(-w/2,-h/2);
 if(i?.naturalWidth)g.drawImage(i,0,0,w,h);
 else if(machine(t))g.drawImage(t===27?micra:leon,0,0,w,h);
 else if(t>=12&&t<=20)g.drawImage(kit,...src,0,0,w,h);
 else if(t>=21&&t<=25)boardArt(g,t,w,h);
 else if(t===0||t===26){for(let j=0;j<3;j++)g.drawImage(sheet,...src,j*w*.31,0,w*.38,h)}
 else if(src)g.drawImage(sheet,...src,0,0,w,h);
 else if(t===9){g.lineWidth=2;g.strokeStyle='#403a23';g.beginPath();for(let j=0;j<=40;j++){let x=j*w/40,y=h*(.12+.55*Math.abs(Math.sin(j*Math.PI/20)));g.lineTo(x,y)}g.stroke();for(let j=0;j<40;j++){let x=(j+.5)*w/40,y=h*(.12+.55*Math.abs(Math.sin((j+.5)*Math.PI/20)))+4;g.fillStyle='#ffdc78';g.shadowBlur=14;g.shadowColor='#ffad30';g.beginPath();g.arc(x,y,Math.max(1,w/165),0,Math.PI*2);g.fill();g.fillStyle='#fffee3';g.fillRect(x-2,y-2,4,4)}}
 else{g.fillStyle=t===10?'#173d30':'#b98d56';g.fillRect(0,0,w,h);g.lineWidth=w*.004;g.strokeStyle='#d5bc8a';g.strokeRect(w*.016,w*.016,w*.968,h-w*.032);if(t===10&&emblem.naturalWidth)g.drawImage(emblem,w*.07,h*.18,h*.43,h*.64)}
 if((a.txt||t===11&&!a.photo)&&!i){g.font='700 '+Math.min(h*.66,w*(t===7?.108:.106))+'px Playfair, Georgia';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff5df';g.fillText(a.txt||a.n,w*(t===10?.582:.5),h*.49,w*(t===10?.68:.8))}
 g.restore()
}
function showSpace(g,a){
 const z=zoneOf(a),rects={0:[350,337,836,298],1:[298,291,940,662],2:[298,637,940,316],6:[443,112,650,445],7:[388,105,760,798],10:[973,226,259,636],12:[403,218,730,504]};
 const paths={3:[[298,291],[768,74]],4:[[298,291],[768,74],[1238,291]],5:[[298,291],[768,74],[1238,291],[298,291]],8:[[388,105],[1148,105]],9:[[335,325],[694,325]],13:[[118,680],[403,680]],15:[[298,318],[1238,318]],16:[[350,337],[1186,337]],17:[[443,112],[1093,112]]};
 if(z===9){let contact=a.y+size(a)[1]/2,y=[325,525,725].sort((a,b)=>Math.abs(a-contact)-Math.abs(b-contact))[0];paths[9]=[[335,y],[694,y]]}
 g.save();g.beginPath();
 if(rects[z])g.rect(...rects[z]);
 else if(paths[z])paths[z].forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));
 else {g.restore();return}
 g.lineJoin='round';g.lineCap='round';g.lineWidth=11;g.strokeStyle='#25160965';g.stroke();
 g.lineWidth=6;g.strokeStyle='#fffcec';g.setLineDash([17,16]);g.stroke();
 if(rects[z]||z===5){g.fillStyle='#ffe9ae19';g.fill()}
 g.restore()
}

function draw(show=true){
 if(!bg.naturalWidth||!sheet.naturalWidth)return;frame(ctx,view);if(view===3)drawPlan(ctx);if(show&&!drag)tabs();
 if(show&&active())showSpace(ctx,trial||active());else if(show&&focusZone)showSpace(ctx,newItem(2));
 const order=items().map((_,i)=>i);
 if(show&&active()){order.splice(idx,1);order.push(idx)}
 order.forEach(j=>{let a=show&&trial&&j===idx?trial:items()[j];if(viewOf(a)!==view)return;let [w,h]=size(a);ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.r*Math.PI/180);ctx.shadowColor='#210f074a';ctx.shadowBlur=7;ctx.shadowOffsetY=5;if(view===3){
 ctx.save();ctx.fillStyle='#28573d99';ctx.fillRect(-w/2,-h/2,w,h);ctx.strokeStyle='#174632';ctx.lineWidth=4;if(!a.d)ctx.setLineDash([12,6]);ctx.strokeRect(-w/2,-h/2,w,h);ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.min(38,h*.64)+'px Archivo';ctx.fillText(a.d?a.n:'¿Fondo?',0,0,w*.95);ctx.restore()
 }else paint(ctx,a,w,h);if(j===idx&&show){ctx.shadowColor='transparent';ctx.strokeStyle='#fff8e9';ctx.lineWidth=5;ctx.strokeRect(-w/2-6,-h/2-6,w+12,h+12);ctx.setLineDash([12,9]);ctx.strokeStyle=summaryFit(a,zoneOf(a)).status==='bad'?'#af341b':'#1f513f';ctx.lineWidth=4;ctx.strokeRect(-w/2-6,-h/2-6,w+12,h+12)}ctx.restore()});
 if(measures&&show&&!drag&&!active())markings(ctx,view);
 $('undo').disabled=!past.length;$('redo').disabled=!future.length;
}
function preview(t){let c=document.createElement('canvas');c.width=260;c.height=210;let g=c.getContext('2d'),a=piece(t),[w,h]=size(a),f=Math.min(226/w,178/h);g.translate(130,105);if(t===9){g.fillStyle='#365443';g.fillRect(-130,-105,260,210)}paint(g,a,w*f,h*f);return c.toDataURL('image/webp',.84)}
// El zoom transforma la vista, nunca las medidas guardadas ni las descargas.
const phoneMode=matchMedia('(max-width:760px), (max-width:960px) and (max-height:520px)');
const stage=$('stage'), touches=new Map();
let zoomLevel=1,shiftX=0,shiftY=0,pinch=null,pan=null,renderFrame=0;
function setExpanded(open){
 open=!!open;
 document.body.classList.toggle('expanded',open);
 $('expand').setAttribute('aria-expanded',open);
 $('expand').setAttribute('aria-label',open?'Volver a la caseta':'Ampliar panel');
}
$('expand').onclick=()=>setExpanded(!document.body.classList.contains('expanded'));
$('files').onclick=()=>$('designs').click();
function applyZoom(z,x,y){
 zoomLevel=clamp(z,1,3);
 const delta=(stage.clientWidth-board.offsetWidth)/2;
 shiftX=zoomLevel===1?0:clamp(x,Math.min(0,stage.clientWidth-delta-board.offsetWidth*zoomLevel),Math.max(0,-delta));
 shiftY=clamp(y,stage.clientHeight*(1-zoomLevel),0);
 $('world').style.transform=zoomLevel>1?'translate('+shiftX+'px,'+shiftY+'px) scale('+zoomLevel+')':'';
 const on=zoomLevel>1;
 if(on!==($('zoom').getAttribute('aria-pressed')==='true')){
 $('zoom').innerHTML=icon(on?'shrink':'zoom');
 $('zoom').setAttribute('aria-pressed',on);
 $('zoom').setAttribute('aria-label',on?'Restablecer zoom':'Ampliar caseta');
 }
}
function resetZoom(){applyZoom(1,0,0)}
$('zoom').onclick=()=>{
 if(zoomLevel>1)return resetZoom();
 let a=trial||active(),x=a?a.x/W:.5,y=a?a.y/H:.5;
 const gap=(stage.clientWidth-board.offsetWidth)/2;
 applyZoom(2,stage.clientWidth*.5-gap-2*board.offsetWidth*x,stage.clientHeight*(.5-2*y));
 toast('Arrastra el fondo para moverte. Pellizca para ajustar el zoom.')
};
function point(e){return {x:e.clientX,y:e.clientY}}
function fingers(){
 const [a,b]=touches.values(),r=stage.getBoundingClientRect();
 return {x:(a.x+b.x)/2-r.left-(stage.clientWidth-board.offsetWidth)/2,y:(a.y+b.y)/2-r.top,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
}
function hit(x,y,touch){
 const pad=touch?Math.max(28,19*W/board.getBoundingClientRect().width):28;
 let nearest=-1,dist=Infinity;
 const order=items().map((_,j)=>j).reverse();
 if(active()){order.splice(order.indexOf(idx),1);order.unshift(idx)}
 for(let j of order){
 let a=items()[j];if(viewOf(a)!==view)continue;
 let [w,h]=size(a),r=-a.r*Math.PI/180,X=x-a.x,Y=y-a.y;
 let dx=Math.abs(X*Math.cos(r)-Y*Math.sin(r)),dy=Math.abs(X*Math.sin(r)+Y*Math.cos(r));
 if(dx<=w/2&&dy<=h/2)return j;
 if(dx<=Math.max(pad,w/2)&&dy<=Math.max(pad,h/2)&&Math.hypot(dx,dy)<dist){nearest=j;dist=Math.hypot(dx,dy)}
 }
 return nearest
}
function scheduleDraw(){
 if(!renderFrame)renderFrame=requestAnimationFrame(()=>{renderFrame=0;draw()})
}
function abandonDrag(){
 if(!drag)return;
 const a=drag.item;
 if(items().includes(a)){a.x=drag.oldX;a.y=drag.oldY}
 idx=drag.oldIndex;drag=null;draw()
}
board.onpointerdown=e=>{
 if(e.button!==0||touches.size>=2)return;
 board.setPointerCapture(e.pointerId);touches.set(e.pointerId,point(e));
 if(touches.size===2){
 abandonDrag();pan=null;
 const p=fingers();
 pinch={...p,level:zoomLevel,u:(p.x-shiftX)/zoomLevel,v:(p.y-shiftY)/zoomLevel};return
 }
 const [x,y]=pos(e),k=measures||trial||showcase?-1:hit(x,y,e.pointerType!=='mouse');
 if(k<0&&!showcase&&!trial&&!measures&&view===3){
 const ref=planItems().find(item=>Math.abs(item.x-x)<61&&Math.abs(item.y-y)<58);
 if(ref){touches.delete(e.pointerId);select(ref.j);return}
 }
 if(k<0){pan={...point(e),left:shiftX,top:shiftY,moved:false};return}
 const a=items()[k],oldIndex=idx;idx=k;
 drag={id:e.pointerId,item:a,oldIndex,oldX:a.x,oldY:a.y,x:x-a.x,y:y-a.y,start:point(e),moved:false};
 draw()
};
board.onpointermove=e=>{
 if(!touches.has(e.pointerId))return;touches.set(e.pointerId,point(e));
 if(pinch){
 if(touches.size!==2)return;
 const p=fingers(),z=clamp(pinch.level*p.d/pinch.d,1,3);
 applyZoom(z,p.x-pinch.u*z,p.y-pinch.v*z);return
 }
 if(pan){
 let dx=e.clientX-pan.x,dy=e.clientY-pan.y;
 if(Math.hypot(dx,dy)>4)pan.moved=true;
 if(zoomLevel>1)applyZoom(zoomLevel,pan.left+dx,pan.top+dy);return
 }
 if(!drag||drag.id!==e.pointerId||drag.item!==active())return;
 if(!drag.moved&&Math.hypot(e.clientX-drag.start.x,e.clientY-drag.start.y)<3)return;
 drag.moved=true;let [x,y]=pos(e);
 drag.item.x=Math.round(clamp(x-drag.x,0,W));drag.item.y=Math.round(clamp(y-drag.y,0,H));scheduleDraw()
};
function finishTouch(e){
 if(!touches.delete(e.pointerId))return;
 if(pinch){if(!touches.size){pinch=null;if(zoomLevel<1.035)resetZoom()}return}
 if(pan){let tap=!pan.moved;pan=null;if(tap&&!measures&&!showcase&&!trial&&e.type==='pointerup'){
 if(active()||focusZone){select(-1);return}
 const [x,y]=pos(e);
 focusZone=anchors[view].reduce((best,a)=>Math.hypot(a[1]-x,a[2]-y)<Math.hypot(best[1]-x,best[2]-y)?a:best);
 draw();panel()
 }return}
 if(!drag)return;
 if(e.type==='pointercancel'||drag.item!==active()){abandonDrag();return}
 let {oldX,oldY,item}=drag;drag=null;
 if(item.x!==oldX||item.y!==oldY){const before=clone(project);Object.assign(before.items[idx],{x:oldX,y:oldY});record(before);
 if(view===0&&[0,2,5].includes(zoneOf(item)))item.z=item.y<290?5:item.y>675?2:0;
 if(view===1&&[6,7].includes(zoneOf(item)))item.z=item.y>565?7:6;
 save()}
 select(idx)
}
board.onpointerup=board.onpointercancel=board.onlostpointercapture=finishTouch;
phoneMode.addEventListener('change',()=>{resetZoom()});
let lastWidth=innerWidth;
window.addEventListener('resize',()=>{if(innerWidth!==lastWidth){lastWidth=innerWidth;resetZoom()}});
function fitKeyboard(){
 const v=window.visualViewport;
 if(!v||!phoneMode.matches||v.scale>1.03){document.body.classList.remove('typing');return}
 const typing=innerHeight-v.height>110;
 document.body.classList.toggle('typing',typing);
 document.body.style.setProperty('--visible',v.height+'px');
 document.body.style.setProperty('--offset',v.offsetTop+'px');
}
window.visualViewport?.addEventListener('resize',fitKeyboard);
window.visualViewport?.addEventListener('scroll',fitKeyboard);
document.addEventListener('focusin',e=>{
 if(phoneMode.matches&&e.target.matches('input:not([type=range]),select')){
 let field=e.target;
 setTimeout(()=>{if(field===document.activeElement&&document.body.classList.contains('typing'))field.scrollIntoView({block:'center',behavior:'instant'})},340)
 }
});

function pos(e){let z=board.getBoundingClientRect();return [(e.clientX-z.left)*W/z.width,(e.clientY-z.top)*H/z.height]}
board.onkeydown=e=>{if(trial||!active())return;let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!dir)return;e.preventDefault();record();let a=active(),k=e.shiftKey?16:3;a.x=clamp(a.x+dir[0]*k,0,W);a.y=clamp(a.y+dir[1]*k,0,H);draw();save()};
function add(a){resetZoom();a.v??=view;if(a.z==null&&a.x===768&&a.y===493){if(!view&&[1,2].includes(a.t))a.z=5;spot(a,zoneOf(a))}if(items().length>=80)return toast('Máximo de 80 piezas por diseño');record();items().push(a);save();cost();select(items().length-1)}
function cost(){let n=items().filter(a=>a.p==null).length,v=items().reduce((s,a)=>s+(a.p||0),0),l=project.limit;$('sum').textContent=money(v);$('count').textContent=items().length;$('budget').textContent=l===null?'Fijar presupuesto':'Límite '+money(l);$('bar').hidden=l===null;$('bar').className=l!=null&&v>l?'over':'';$('bar').firstChild.style.width=Math.min(100,l?v/l*100:v?100:0)+'%';$('missing').textContent=[n?n+' sin precio':'',l!=null?(v>l?'Exceso ':'Quedan ')+money(Math.abs(l-v)):''].filter(Boolean).join(' · ')||'Sin portes'}
const link=(v,n)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(v)+'">'+esc(n)+icon('out')+'</a>';
function panel(){
 let p=$('panel');p.scrollTop=0;p.scrollLeft=0;p.dataset.mode=mode;p.setAttribute('aria-label',mode==='menu'?'Carta y carteles':mode==='list'?'Mi lista':'Productos y decoración');
 if(mode==='menu'){menuUI(p);return}
 if(mode==='list'&&listTab==='todo'){checklist(p);return}
 if(mode==='catalog'){catalogUI(p);return}
 if(mode==='list'){p.innerHTML='<h3>Piezas y costes</h3><p class="sub">Tamaños orientativos. Introduce las medidas y el coste real de cada pieza, o 0 € si ya la tienes. Revisa los lotes, el envío y la entrega antes del 19 de diciembre.</p>'+items().map((a,i)=>'<div class="item"><button data-i="'+i+'"><img class="prev" alt="" src="'+(a.photo||previews[a.t])+'"><span>'+esc(a.n)+'<small>'+views[viewOf(a)]+' · '+fmt(a.w)+(a.h?' × '+fmt(a.h):'')+' cm'+(a.d?' · fondo '+fmt(a.d)+' cm':'')+' · '+(a.u?esc(new URL(a.u).hostname):'Sin tienda')+'</small></span></button><b>'+(a.p==null?'Pendiente':money(a.p))+'</b>'+(a.u?link(a.u,'Ver'):'')+'</div>').join('')+'<button class="wide line" id="csv">'+icon('down')+'Descargar lista CSV</button>';p.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>select(+b.dataset.i));$('csv').onclick=csv;shoppingTop(p);return}
 let a=active(),t=types[a.t];p.innerHTML='<div class="row"><button id="back" class="flat">'+icon('back')+'Adornos</button><button class="flat" id="dup">'+icon('copy')+'Duplicar</button></div><div class="item"><img class="prev" src="'+(a.photo||previews[a.t])+'" alt=""><div class="editname"><b>'+t[0]+'</b><span><small>'+(a.u===t[5]?t[6]+' · precio orientativo':'Ajusta el tamaño y el producto')+'</small></span></div></div><label>Nombre<input id="name" maxlength="70" value="'+esc(a.n)+'"></label>'+(a.t===7||a.t===10?'<label>Texto visible<input id="caption" maxlength="32" value="'+esc(a.txt)+'"></label>':'')+'<div class="half"><label>Ancho (cm)<input id="cm" inputmode="decimal" type="number" min="0.1" max="5000" step=".01" value="'+a.w+'"></label><label>Precio unitario (€)<input inputmode="decimal" type="number" id="price" step="0.01" min="0" placeholder="Pendiente" value="'+(a.p??'')+'"></label></div><button id="fitButton" class="wide line">Comparar medidas</button><div id="fit"></div><label>Giro <output id="deg">'+a.r+'°</output><input id="angle" type="range" min="-180" max="180" value="'+a.r+'"></label><div class="row wrap"><button class="line" id="photo">Usar mi foto</button><button id="front" class="flat">Traer al frente</button></div><input hidden type="file" id="pick" accept="image/*"><label>Enlace del producto<input type="url" id="url" placeholder="https://…" maxlength="1600" value="'+esc(a.u)+'"></label><div id="shops"></div><small>El precio se introduce a mano. Comprueba las medidas y el uso en exterior.</small><div class="row separator"><button class="flat danger" id="remove">'+icon('bin')+'Quitar</button><button id="done" class="primary">Listo</button></div>';
 function shops(){let q=encodeURIComponent(a.n===t[0]?t[3]:a.n);$('shops').innerHTML=(a.u?link(a.u,'Abrir '+new URL(a.u).hostname):$('url').value?'<small>Usa un enlace completo con https://</small>':'')+'<div class="links">'+link('https://www.amazon.es/s?k='+q,'Amazon')+link('https://www.ikea.com/es/es/search/?q='+q,'IKEA')+link('https://www.leroymerlin.es/search?q='+q,'Leroy Merlin')+'</div>'}
 if(a.t===11&&!a.photo){
 let pick=document.createElement('label');pick.innerHTML='Usar como referencia visual<select id="style"><option value="">Foto propia o etiqueta</option>'+types.map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>';
 $('name').parentElement.after(pick);$('style').onchange=e=>{if(!e.target.value)return;record();a.t=+e.target.value;if(a.n==='Foto propia'||a.n==='Producto'||a.n==='Mi producto')a.n=types[a.t][0];refresh()}}
 const fit=()=>{$('fit').innerHTML=comparison(a,zoneOf(a))};fit();$('fitButton').onclick=()=>compare(zoneOf(a));
 shops();$('back').onclick=$('done').onclick=()=>select(-1);$('dup').onclick=()=>add({...a,x:clamp(a.x+70,0,W),y:clamp(a.y+32,0,H)});
 $('remove').onclick=()=>{record();items().splice(idx,1);setExpanded(false);idx=-1;mode='catalog';refresh()};
 $('front').onclick=()=>{record();items().push(...items().splice(idx,1));idx=items().length-1;refresh()};
 for(let [id,k] of [['name','n'],['price','p'],['angle','r'],['cm','w'],['url','u'],['caption','txt']]){
 let f=$(id);if(!f)continue;let changed=false;f.oninput=()=>{if(!changed){record();changed=true}let v=f.value;a[k]=k==='r'?+v:k==='w'?clamp(v,.1,5000):k==='p'?(v===''?null:Math.round(clamp(v,0,1e5)*100)/100):k==='u'?url(v):v;$('deg').textContent=a.r+'°';draw();save();cost();if(id==='cm')fit();if(id==='url'||id==='name')shops()};f.onchange=()=>{changed=false;if(k==='w'||k==='p')f.value=a[k]??''}}
 $('photo').onclick=()=>$('pick').click();$('pick').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let src=URL.createObjectURL(f),i=img(src);await i.decode();URL.revokeObjectURL(src);let c=document.createElement('canvas'),s=Math.min(1,520/Math.max(i.width,i.height));c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);let data=c.toDataURL('image/webp',.85);if(data.length>790000)data=c.toDataURL('image/jpeg',.8);if(!items().includes(a))return;record();a.photo=data;refresh()}catch{toast('Prueba con una foto JPG o PNG más pequeña.')}};decoratePanel(a);
}
function modal(title,html){$('title').textContent=title;$('form').innerHTML=html;if(!$('dialog').open)$('dialog').showModal();$('close').focus({preventScroll:true});$('dialog').scrollTop=0}
function closeModal(){$('dialog').close()}
$('close').onclick=closeModal;
$('catalog').onclick=()=>{showcase=false;document.body.classList.remove('showcase');resetZoom();select(-1)};$('list').onclick=$('total').onclick=()=>{focusZone=null;trial=null;measures=false;idx=-1;mode='list';setExpanded(false);draw();panel()};
$('undo').onclick=()=>moveHistory(past,future);$('redo').onclick=()=>moveHistory(future,past);
$('measure').onclick=()=>{setExpanded(false);resetZoom();idx=-1;trial=null;focusZone=null;mode='catalog';measures=true;draw();panel()};
document.querySelectorAll('#views button').forEach((b,i)=>b.onclick=()=>switchView(i));
$('guide').onclick=guide;
$('check').onclick=()=>compare(active()?zoneOf(active()):defaults[view]);
$('budget').onclick=()=>{modal('Presupuesto','<p>Fija un máximo para la decoración. Puedes dejarlo vacío si aún no lo tienes claro.</p><label>Importe en euros<input id="max" type="number" step=".01" min="0" max="1000000" value="'+(project.limit??'')+'"></label><button class="primary wide" id="ok">Guardar presupuesto</button>');$('ok').onclick=()=>{if(!$('max').reportValidity())return;record();project.limit=$('max').value===''?null:+$('max').value;closeModal();refresh()}};
function file(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function csv(){let rows=[['Adorno','Vista','Zona de referencia','Ancho o largo (cm)','Alto (cm)','Fondo (cm)','Precio (€)','Enlace'],...items().map(a=>[a.n,views[viewOf(a)],zones[zoneOf(a)][0],...[a.w,a.h,a.d].map(n=>n?String(n).replace('.',','):''),a.p==null?'Pendiente':a.p.toFixed(2).replace('.',','),a.u]),['Total conocido','','','','','',items().reduce((s,a)=>s+(a.p||0),0).toFixed(2).replace('.',','),'']];let t=rows.map(row=>row.map(v=>'"'+(/^[\s]*[=+@-]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');file('Compra-Pozuelo.csv',new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'}))}
const stamp=()=>new Date().toISOString().slice(0,16).replace(/:/g,'-');
function backup(){file('Caseta-'+stamp()+'.json',new Blob([JSON.stringify(project)],{type:'application/json'}))}
function incoming(p){modal('Abrir diseño','<p>Se abrirá una copia con '+p.items.length+' piezas en este navegador. Puedes descargar tu diseño actual antes de sustituirlo o recuperarlo con Deshacer.</p><button class="line wide" id="old">Descargar el actual</button><button class="primary wide" id="load">Abrir la copia</button>');$('old').onclick=backup;$('load').onclick=()=>{record();project={...planFields(project),...p};trial=null;focusZone=null;measures=false;resetZoom();setExpanded(false);view=p.items.length?viewOf(p.items[0]):0;idx=-1;mode='catalog';closeModal();refresh()}}
$('designs').onclick=()=>{modal('Mis diseños','<p>El diseño actual se guarda en este navegador. Descarga una copia para conservar una versión o abrirla en otro dispositivo.</p><button class="primary wide" id="backup">Guardar una copia</button><button class="line wide" id="import">Abrir archivo de diseño</button><input id="read" type="file" accept=".json,application/json" hidden><div class="separator"><button class="wide primary" id="sketch">Recuperar el montaje del cuaderno</button><button class="wide line" id="start">Recuperar estilo natural</button><button class="wide danger" id="clear">Vaciar la caseta</button></div>');$('backup').onclick=backup;$('import').onclick=()=>$('read').click();$('read').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>16000000)throw Error();incoming(clean(JSON.parse(await f.text())))}catch{modal('Archivo no válido','<p>Elige una copia .json del editor de menos de 16 MB.</p>')}};let before;try{before=localStorage.getItem('ryg.caseta.v1')}catch{}
 if(before){let old=document.createElement('button');old.id='previous';old.className='wide line';old.textContent='Abrir mi diseño anterior';old.onclick=()=>{try{incoming(clean(JSON.parse(before)))}catch{toast('No se pudo leer el diseño anterior.')}};$('start').before(old)}
 $('sketch').onclick=()=>incoming({items:sketch(),limit:project.limit});for(let id of ['start','clear'])$(id).onclick=()=>incoming({items:id==='start'?initial():[],limit:project.limit})};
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
window.onhashchange=()=>{getActivation();if(location.hash==='#canva')showCanva();else if(location.hash==='#carta')$('menu').click();else if(location.hash==='#carteles'){tab='posters';showSection('menu')}else if(location.hash==='#preparar')$('list').click();else shared()};
let tab='menu',listTab='todo';
function showSection(next){
 focusZone=null;trial=null;showcase=false;measures=false;idx=-1;mode=next;setExpanded(false);resetZoom();
 document.body.classList.remove('showcase');
 draw();panel()
}
$('menu').onclick=()=>{localDraft=false;tab='menu';showSection('menu')};
$('list').onclick=$('total').onclick=()=>{listTab='todo';showSection('list')};
function subNav(root,choices,key,callback){
 const strip=document.createElement('div');strip.className='subNav';
 for(const [id,n] of choices){
 const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',id===key);
 b.onclick=()=>{callback(id);panel();root.querySelector('.subNav [aria-pressed=true]')?.focus({preventScroll:true})};strip.append(b)
 }
 root.prepend(strip)
}
function shoppingTop(p){
 document.body.dataset.list=listTab;
 subNav(p,[['todo','Preparativos'],['items','Piezas y costes']],listTab,k=>listTab=k)
}
function checklist(p){
 p.innerHTML='<div class="packHead"><h2>Preparar la caseta</h2><b id="readyCount" aria-live="polite"></b></div><progress id="doneBar" max="'+taskCount+'"></progress><p class="sub">Marca lo que ya está listo. Se guarda en este dispositivo.</p><div id="packing"></div><button class="wide line" id="packingCSV">Descargar preparación</button>';
 let j=0;
 const drawCount=()=>{$('readyCount').textContent=project.ready.length+' de '+taskCount;$('doneBar').value=project.ready.length};
 for(const [section,names] of tasks){
 const group=document.createElement('section');group.innerHTML='<h3>'+section+'</h3>';
 for(const name of names){
 const id=j++,label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=project.ready.includes(id);check.dataset.task=id;
 label.append(check,document.createTextNode(name));group.append(label);
 check.onchange=()=>{record();project.ready=project.ready.filter(v=>v!==id);if(check.checked)project.ready.push(id);save();drawCount();draw()}
 }
 $('packing').append(group)
 }
 $('packingCSV').onclick=()=>{
 let n=0;const rows=tasks.flatMap(([section,names])=>names.map(name=>[section,name,project.ready.includes(n++)?'Listo':'Pendiente'].join(';')));
 file('Preparar-Pozuelo.csv',new Blob(['\ufeffGrupo;Elemento;Estado\r\n'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}))
 };
 drawCount();shoppingTop(p)
}
const canvaKey='ryg.caseta.canva.v1';
function canvaAddress(value){
 try{
   const u=new URL(value);
   if(u.origin==='https://www.canva.com'&&!u.username&&!u.password&&/^\/design\/[\w-]+(?:\/[\w-]+)?\/edit\/?$/.test(u.pathname))return u.origin+u.pathname
 }catch{}
 return ''
}
function savedCanva(){
 try{return canvaAddress(localStorage.getItem(canvaKey))}catch{return ''}
}
const canvaService='https://raiz-caseta-canva.vercel.app/api/canva';
async function connectCanva(){
 const b=$('canva');if(b.disabled)return;
 b.disabled=true;b.textContent='Abriendo Canva…';
 try{
   const response=await fetch(canvaService+'?status',{cache:'no-store',signal:AbortSignal.timeout(9000)});
   if(!response.ok)throw Error();
   const {ready}=await response.json();
   if(!ready){b.dataset.pending='true';
     modal('Canva pendiente de activación','<p>Raíz todavía tiene que activar la conexión. Podrás abrir la carta aquí con tu cuenta de Canva cuando esté lista.</p><button id="continueMenu" class="primary wide">Seguir editando la carta</button>');
     $('continueMenu').onclick=closeModal;return
   }
   delete b.dataset.pending;const data=await new Promise((resolve,reject)=>{
     const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(cartaPDF())
   });
   const form=document.createElement('form'),input=document.createElement('input');
   form.method='post';form.action=canvaService;input.type='hidden';input.name='pdf';input.value=data;
   if(activation){
     const key=document.createElement('input');key.type='hidden';key.name='invite';key.value=activation;form.append(key)
   }
   form.append(input);document.body.append(form);form.submit();form.remove();
 }catch(e){toast(e.message?.startsWith('Cambia el carácter')?e.message:'No se pudo conectar con Canva. Inténtalo otra vez.')}
 finally{b.innerHTML=b.dataset.pending?'Canva · Pendiente':'Editar en Canva '+icon('out');b.disabled=false}
}

async function canvaStatus(button){
 try{
   const r=await fetch(canvaService+'?status',{cache:'no-store',signal:AbortSignal.timeout(7000)});
   if(r.ok&&!(await r.json()).ready&&button.isConnected&&!button.disabled){
     button.dataset.pending='true';button.textContent='Canva · Pendiente'
   }
 }catch{}
}

const pencil='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16 16.8 3.2a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L8 20l-5 1zM14 6l4 4"/></svg>';
function dishes(list,extra=false){
 return '<div class="dishes">'+(extra?'<div class="menuRow priceHead" aria-hidden="true"><span></span><span>Base</span><span>Con sirope</span></div>':'')+list.map(i=>{
 const name=esc(productName(i)),can=priceRows[i][2];
 return '<button class="menuRow" aria-haspopup="dialog" id="dish'+i+'" data-dish="'+i+'" aria-label="Editar '+name+', '+rate(i)+(can?', con sirope '+rate(i,true):'')+'"><span>'+pencil+'<span>'+name+'</span></span><b>'+(i===14?'+ ':'')+rate(i)+'</b>'+(extra?'<b>'+(can?rate(i,true):'—')+'</b>':'')+'</button>'
 }).join('')+'</div>'
}
const liveService='https://raiz-caseta-canva.vercel.app/api/carta';
let latestMenu=null,fetchingMenu=false,lastChecked=0,localDraft=false;
const inMenu=()=>mode==='menu'&&tab==='menu'&&!activation;
function renderLiveMenu(p){
 const {image,version}=latestMenu;
 p.innerHTML='<div class="menuActions direct"><button class="primary" id="canva">Editar en Canva '+icon('out')+'</button><button class="line" id="printNow">Imprimir</button></div>'+
 '<div class="menuStatus" role="status" id="liveState"></div>'+
 '<button id="enlargeMenu" aria-label="Ampliar la carta de Pozuelo"></button>'+
 '<div class="liveFooter"><button class="line" id="liveZoom">Ampliar carta</button><button class="line" id="pdfSave">Guardar PDF</button></div>'+
 '<button class="flat localDraft" id="baseMenu">Ver borrador local</button>';
 $('enlargeMenu').append(image);
 $('canva').onclick=connectCanva;
 $('printNow').onclick=()=>{
   const page=document.createElement('canvas');
   page.width=image.naturalWidth;page.height=image.naturalHeight;page.getContext('2d').drawImage(image,0,0);
   $('printArea').replaceChildren(page);window.print()
 };
 $('pdfSave').onclick=async()=>{
   try{
     const response=await fetch(liveService+'?pdf='+version);
     if(!response.ok)throw Error();
     file('Carta-Pozuelo.pdf',await response.blob())
   }catch{toast('Vuelve a abrir la carta para descargar el PDF más reciente.')}
 };
 $('liveZoom').onclick=$('enlargeMenu').onclick=()=>{
   modal('Carta de Pozuelo','<div id="zoomPaper"></div>');
   $('zoomPaper').append(image.cloneNode())
 };
 $('baseMenu').onclick=()=>{localDraft=true;panel();$('toPublished').focus()};
 displayLiveState()
}
function displayLiveState(){
 if(!$('liveState')||!latestMenu)return;
 const time=new Date(latestMenu.updated*1000).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid'});
 const label=(latestMenu.stale?'Última versión disponible':'Actualizada en Canva')+' · '+time;
 if($('liveState').textContent!==label)$('liveState').textContent=label
}
async function loadPublishedMenu(){
 if(!inMenu()||localDraft||fetchingMenu||document.hidden||Date.now()-lastChecked<3000)return;
 fetchingMenu=true;lastChecked=Date.now();
 async function load(check){
   const response=await fetch(liveService+(check?'?check':''),{cache:'no-store',signal:AbortSignal.timeout(check?85000:12000)});
   if(!response.ok)throw Error();
   const info=await response.json();
   if(!info.live)return false;
   if(!/^[a-f0-9-]{36}$/.test(info.version))throw Error();
   if(latestMenu?.version===info.version){latestMenu.stale=info.stale;displayLiveState();return true}
   const r=await fetch(liveService+'?png='+info.version,{signal:AbortSignal.timeout(18000)});
   if(!r.ok)throw Error();
   const image=new Image();image.alt='Carta de Pozuelo de Raíz y Grano. Pulsa para ampliar. También disponible en PDF.';
   image.src=URL.createObjectURL(await r.blob());
   try{await image.decode()}catch(error){URL.revokeObjectURL(image.src);throw error}
   const previous=latestMenu;
   latestMenu={...info,image};
   if(inMenu()&&!localDraft){
     const y=$('panel').scrollTop,focus=document.activeElement?.id;
     panel();$('panel').scrollTop=y;
     if(focus)$(focus)?.focus({preventScroll:true})
   }
   if(previous)setTimeout(()=>URL.revokeObjectURL(previous.image.src),60000);
   return true
 }
 try{
   if(latestMenu||await load(false))await load(true)
 }catch{
   if(latestMenu){latestMenu.stale=true;displayLiveState()}
   else if(inMenu()&&$('menuTip'))$('menuTip').textContent='Borrador local · No se pudo comprobar la carta de Canva.'
 }finally{fetchingMenu=false}
}
setInterval(loadPublishedMenu,35000);
document.addEventListener('visibilitychange',loadPublishedMenu);
window.addEventListener('pageshow',loadPublishedMenu);


function menuUI(p){
 const address=savedCanva();
 if(tab==='posters')postersUI(p);
 else if(activation){
   p.innerHTML='<section id="activateMenu"><img alt="" src="/brand/emblema.png"><h2>Tu carta de Pozuelo</h2><p>Entra con tu cuenta de Canva para ver tu carta. Podrás revisarla antes de mostrarla en la web.</p><button class="primary wide" id="canva">Conectar mi carta '+icon('out')+'</button><p class="sub">Solo se publicará la primera página que confirmes.</p><button class="flat" id="leaveActivation">Salir sin publicar</button></section>';
   if(activation==='privada'){
     $('activateMenu').querySelector('h2').textContent='Vista previa privada';
     $('activateMenu').querySelector('p').textContent='Revisa tu carta de Canva sin publicarla.';
     $('activateMenu').querySelector('.sub').textContent='Esta vista no se publica.';
     $('canva').textContent='Ver mi carta en privado'
   }
   $('canva').onclick=connectCanva;$('leaveActivation').onclick=()=>{activation='';panel()}
 }
 else if(latestMenu&&!localDraft)renderLiveMenu(p);
 else{
 const action='<button class="primary" id="canva">Editar en Canva '+icon('out')+'</button>';
 p.innerHTML='<div class="menuActions direct">'+action+'<button class="line" id="printNow">Imprimir</button></div>'+
 (address?'<a class="flat canvaOptions" rel="noreferrer" href="'+esc(address)+'">Abrir mi diseño anterior</a>':'')+
 '<p id="menuTip">Toca un producto para cambiar su nombre o precio.</p>'+
 '<article id="paperMenu"><div class="menuHead"><img alt="" src="/brand/emblema-crema.png"><div><h2>Raíz y Grano</h2><strong>Specialty coffee</strong><p>Hecho con amor · Natural</p></div></div>'+
 '<div class="foodGrid"><section><h3>Café de especialidad</h3>'+dishes([0,5,1,2,3,4],true)+
 '<h3>Matcha y chai</h3>'+dishes([6,7,8,9,10,11],true)+'<p>Matcha natural, vainilla o chocolate.<br>Chai natural, vainilla o caramelo.</p></section>'+
 '<section><h3>Para acompañar</h3>'+dishes([12,13])+'<h3>Siropes</h3>'+dishes([14])+'<p>'+syrups.join(' · ')+'</p><h3>Leches y bebidas vegetales</h3><p>'+milks.join(' · ')+'</p></section></div></article>'+
 '<button class="wide line" id="prices">Editar todos los precios</button><button class="wide line" id="pdfSave">Guardar una copia en PDF</button>';
 $('pdfSave').onclick=()=>{try{file('Carta-Raiz-y-Grano.pdf',cartaPDF())}catch(e){toast(e.message)}};
 $('canva').onclick=connectCanva;canvaStatus($('canva'));$('prices').onclick=priceEditor;$('printNow').onclick=()=>printSheets([0]);
 p.querySelectorAll('[data-dish]').forEach(b=>b.onclick=()=>editDish(+b.dataset.dish))
 }
 if(tab==='menu'&&latestMenu&&localDraft){
   $('menuTip').textContent='Borrador de este dispositivo. Los cambios aquí no afectan a la carta publicada.';
   const back=document.createElement('button');back.id='toPublished';back.className='primary wide';back.textContent='Volver a la carta publicada';back.onclick=()=>{localDraft=false;panel();$('canva').focus()};p.prepend(back)
 }
 if(inMenu()&&!localDraft)loadPublishedMenu();
 subNav(p,[['menu','Carta'],['posters','Carteles']],tab,k=>tab=k)
}
function editDish(i){
 const isExtra=i===14,hasExtra=priceRows[i][2],panel=$('panel'),y=panel.scrollTop;
 modal(isExtra?'Editar suplemento':'Editar producto',
 '<form id="dishForm" novalidate><label>Nombre<input id="dishName" maxlength="36" required value="'+esc(productName(i))+'"></label>'+
 '<label for="dishPrice">'+(isExtra?'Suplemento':hasExtra?'Precio sin sirope':'Precio')+' en euros</label>'+
 '<div class="stepper"><button class="line" type="button" id="less" aria-label="Restar 50 céntimos">−</button><input id="dishPrice" inputmode="decimal" required aria-describedby="hintPrice" value="'+(basePrice(i)/100).toFixed(2).replace('.',',')+'"><button type="button" id="plus" class="line" aria-label="Sumar 50 céntimos">+</button></div>'+
 '<p id="hintPrice" aria-live="polite"></p><div id="problem" role="alert"></div><div class="row"><button id="cancelDish" class="line" type="button">Cancelar</button><button type="submit" class="primary" id="saveDish">Guardar</button></div></form>');
 const amount=$('dishPrice'),name=$('dishName');
 const cents=()=>/^\d{1,4}([.,]\d{1,2})?$/.test(amount.value.trim())?Math.round(Number(amount.value.trim().replace(',','.'))*100):NaN;
 function previewPrice(){
   const v=cents(),valid=v>=0&&v<=100000;
   $('less').disabled=!valid||v<=0;$('plus').disabled=!valid||v>=100000;
   $('hintPrice').textContent=!valid?'Ejemplo de precio válido, 3,50':isExtra?'Se sumarán '+cash(v)+' a cada bebida con sirope.':hasExtra?'Con sirope · '+cash(v+basePrice(14)):'Precio final · '+cash(v);
   $('problem').textContent=''
 }
 function step(delta){amount.value=(clamp(cents()+delta,0,100000)/100).toFixed(2).replace('.',',');previewPrice()}
 $('less').onclick=()=>step(-50);$('plus').onclick=()=>step(50);amount.oninput=previewPrice;name.oninput=previewPrice;amount.onfocus=()=>amount.select();previewPrice();
 $('cancelDish').onclick=closeModal;
 $('dishForm').onsubmit=e=>{
   e.preventDefault();const n=name.value.trim(),v=cents();
   if(!n||!(v>=0&&v<=100000)){$('problem').textContent=!n?'Escribe el nombre del producto.':'Escribe un precio entre 0 y 1000 € con hasta dos decimales.';(!n?name:amount).focus();return}
   if(n!==productName(i)||v!==basePrice(i)){
     record();project.names[i]=n;project.prices[i]=v;closeModal();refresh();panel.scrollTop=y;
     $('dish'+i).focus({preventScroll:true});toast($('save').textContent)
   }else closeModal()
 }
}

function showCanva(){
 $('menu').click();
 $('canva').focus();
}
function priceEditor(){
 modal('Precios de la carta','<p>Importes en euros. El suplemento se suma a las bebidas con sirope. Los cambios se guardan en este diseño.</p><div id="priceEdit">'+priceRows.map((_,i)=>'<label>'+esc(productName(i))+'<input id="p'+i+'" type="number" step=".01" min="0" max="1000" inputmode="decimal" required value="'+(basePrice(i)/100).toFixed(2)+'"></label>').join('')+'</div><button id="savePrices" class="wide primary">Guardar precios</button>');
 $('savePrices').onclick=()=>{const fields=priceRows.map((_,i)=>$('p'+i));if(!fields.every(f=>f.reportValidity()))return;record();project.prices=fields.map(f=>Math.round(Number(f.value)*100));closeModal();previews[25]=preview(25);refresh()}
}
const prints=['Carta completa','Dónde estamos','Bebidas','Quiénes somos','Hay café','Folleto de comida','Rótulo superior'];
function poster(i){
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1600;c.height=2263;
 const sx=c.width/800;g.scale(sx,sx);g.textAlign='left';
 const paper='#fff8e8',tan='#ecd6b6',mist='#d9dfc2';
 const block=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 function type(s,x,y,sz,col=ink,align='left',max=690,head=false){
 g.fillStyle=col;g.textAlign=align;
 g.font='700 '+sz+'px '+(head?'"Marker Felt",Playfair,Georgia':'Archivo,Arial');g.fillText(s,x,y,max)
 }
 function torn(y,h,col){
 g.fillStyle=col;g.beginPath();g.moveTo(-2,y);
 for(let x=0;x<=820;x+=12)g.lineTo(x,y+5*Math.sin(x*7)+3*Math.cos(23*x));
 g.lineTo(810,y+h);for(let x=810;x>=-8;x-=12)g.lineTo(x,y+h+4*Math.sin(x*2)+2*Math.cos(x*7));g.closePath();g.fill()
 }
 function sprig(x,y,angle){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(.7,.7);g.strokeStyle='#76885b';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(200,0);g.stroke();
 for(let j=0;j<7;j++)for(let sign of [1,-1]){g.fillStyle=j%2?'#748d5c':'#96a96c';g.beginPath();g.ellipse(32+j*23,sign*20,34,11,sign*.91,0,Math.PI*2);g.fill()}
 for(let j=0;j<3;j++){g.fillStyle='#be4c2b';g.beginPath();g.arc(84+j*12,j%2?-13:3,11,0,Math.PI*2);g.fill()}g.restore()
 }
 function product(t,x,y,w){if(t===12){g.drawImage(micra,x+w*.07,y+w*.35,w*.48,w*.56);g.drawImage(leon,x+w*.61,y,w*.31,w*.91);return}const bounds=types[t][2],h=w*bounds[3]/bounds[2];g.drawImage(kit,...bounds,x,y,w,h)}
 function badge(y){g.drawImage(emblem,58,y+14,78,109);type('Raíz y Grano',165,y+66,52,cream,'left',530,true);type('SPECIALTY COFFEE',166,y+108,24,cream);sprig(674,y+12,.92)}
 function amount(idx,y){type(productName(idx),57,y,28,ink,'left',382);type(rate(idx),idx<12?532:742,y,28,ink,'right',165);if(priceRows[idx][2])type(rate(idx,true),742,y,28,ink,'right',165);else if(idx<12)type('—',742,y,25,'#776951','right')}
 block(0,0,800,1132,paper);
 if(i===0||i===2){
 block(0,0,800,145,ink);badge(0);torn(140,67,tan);
 type('Café de especialidad',53,186,37,ink,'left',400,true);type('Base',532,184,22,ink,'right');type('Con sirope',742,184,22,ink,'right');
 [0,5,1,2,3,4].forEach((k,j)=>amount(k,251+j*38));
 torn(469,61,mist);type('Matcha y chai',53,511,36,ink,'left',420,true);type('Base',532,509,22,ink,'right');type('Con sirope',742,509,22,ink,'right');
 [6,7,8,9,10,11].forEach((k,j)=>amount(k,570+j*38));
 type('Matcha natural, vainilla o chocolate',57,806,24);type('Chai natural, vainilla o caramelo',57,837,24);
 torn(854,100,tan);type(productName(14)+'  + '+rate(14),56,894,29,clay);type(syrups.join(' · '),56,934,23,ink,'left',690);
 if(i===0){type('Leches y bebidas vegetales',55,986,24,ink);type(milks.join(' · '),55,1016,23,ink,'left',690);amount(12,1061);amount(13,1102)}
 else{type('Leches y bebidas vegetales',55,1025,36,ink,'left',680,true);type(milks.join(' · '),55,1082,30,ink,'left',690)}
 }else if(i===1||i===3){
 block(0,0,800,1132,ink);badge(10);torn(198,760,paper);
 type(i===1?'Dónde estamos':'Quiénes somos',400,324,80,ink,'center',700,true);
 if(i===1){
 product(15,240,371,315);type('UFV',400,795,106,clay,'center',640,true);type('Universidad Francisco de Vitoria',400,851,36,ink,'center');type('Todo el año',400,917,47,ink,'center',640,true)
 }else{
 product(12,176,372,448);type('Café de especialidad',400,866,54,clay,'center',700,true);type('Hecho con amor · Natural',400,922,37,ink,'center')
 }
 sprig(38,1083,-.56);type('RAÍZ Y GRANO',400,1066,37,cream,'center');sprig(760,1083,3.7)
 }else if(i===4){
 block(0,0,800,1132,ink);badge(10);type('HAY',400,393,202,cream,'center',660,true);type('CAFÉ',400,658,236,cream,'center',700,true);product(12,208,712,384)
 }else if(i===5){
 for(let side=0;side<2;side++){
 g.save();if(side){g.translate(800,1132);g.rotate(Math.PI)}
 block(0,0,800,144,ink);badge(1);torn(140,84,tan);type('Para acompañar',400,198,49,ink,'center',670,true);
 product(13,120,245,197);product(14,467,246,233);
 [12,13].forEach((k,j)=>{type(productName(k),215+j*370,457,34,ink,'center',348);type(rate(k),215+j*370,526,51,clay,'center',320,true)});
 g.restore()
 }g.setLineDash([6,9]);g.strokeStyle='#74624e';g.beginPath();g.moveTo(0,566);g.lineTo(800,566);g.stroke()
 }else{
 block(0,0,800,1132,ink);g.drawImage(emblem,291,233,218,302);type('Raíz y Grano',400,718,110,cream,'center',726,true);type('SPECIALTY COFFEE',400,806,38,cream,'center');sprig(330,910,0)
 }
 return c
}
function postersUI(p){
 p.innerHTML='<div class="menuActions"><button id="printAll" class="primary">Imprimir todos</button></div><p class="sub">Toca un cartel para verlo en grande. El folleto se dobla por la línea central.</p><div id="prints"></div>';
 $('printAll').onclick=()=>printSheets([1,2,3,4,5,6]);
 for(const [i,title] of prints.entries()){
 const b=document.createElement('button');b.dataset.print=i;
 const c=poster(i),small=document.createElement('canvas');small.width=360;small.height=509;small.getContext('2d').drawImage(c,0,0,360,509);c.width=0;c.height=0;
 b.append(small,document.createTextNode(title));$('prints').append(b);b.onclick=()=>openSheet(i)
 }
}
function openSheet(i){
 modal(prints[i],'<div id="largeSheet"></div><div class="menuActions"><button id="downloadSheet" class="line">Descargar imagen</button><button id="printOne" class="primary">Imprimir</button></div>');
 const c=poster(i);$('largeSheet').append(c);$('printOne').onclick=()=>printSheets([i]);$('downloadSheet').onclick=()=>c.toBlob(blob=>{if(blob)file(prints[i]+'.png',blob);else toast('No se pudo descargar la imagen.')})
}
function printSheets(ids){
 if($('dialog').open)closeModal();
 const out=$('printArea');out.replaceChildren();
 for(const id of ids){const c=poster(id);out.append(c)}
 window.print()
}
window.addEventListener('afterprint',()=>{for(const canvas of $('printArea').children)canvas.width=0;$('printArea').replaceChildren()});


async function init(){
 try{let s=localStorage.getItem(key);if(s){project=adaptKit(clean(JSON.parse(s)));if(items().length)view=viewOf(items()[0])}}catch{}
 await Promise.all([micra.decode(),leon.decode(),kit.decode(),mark.decode(),bg.decode(),sheet.decode(),emblem.decode(),document.fonts.load('700 36px Playfair').catch(()=>{}),document.fonts.load('600 18px Archivo').catch(()=>{})]);
 previewViews();for(let i=0;i<types.length;i++)previews.push(preview(i));
 refresh();await shared();
 if(location.hash==='#canva')showCanva();else if(location.hash==='#carta')$('menu').click();if(location.hash==='#preparar')$('list').click();if(location.hash==='#carteles'){tab='posters';showSection('menu')}
}
init().catch(()=>{$('save').textContent='Error de carga';$('panel').innerHTML='<p>No se pudo abrir la caseta. Comprueba la conexión.</p><button class="line" id="reload">Volver a intentar</button>';$('reload').onclick=()=>location.reload()})


// Carta A4 con objetos de texto independientes para la importación en Canva.
function cartaPDF(){
 const w=595,h=842, pine='0.09 0.24 0.19', terra='0.57 0.22 0.11', paper='1 0.975 0.92', kraft='0.94 0.86 0.73', sage='0.87 0.90 0.81';
 const hex=n=>n.toString(16).padStart(2,'0');
 const encode=s=>Array.from(s.normalize('NFC'),ch=>{
   const n=ch.codePointAt(0), special='€_‚ƒ„…†‡ˆ‰Š‹Œ_Ž__‘’“”•–—˜™š›œ_žŸ'.indexOf(ch);
   if(n<256)return hex(n);
   if(special>=0)return hex(special+128);
   throw Error('Cambia el carácter «'+ch+'» para descargar la carta en PDF.');
 }).join('');
 const c=document.createElement('canvas'),g=c.getContext('2d');
 c.width=240;c.height=Math.round(240*emblem.naturalHeight/emblem.naturalWidth);
 g.fillStyle='#173d30';g.fillRect(0,0,c.width,c.height);g.drawImage(emblem,0,0,c.width,c.height);
 const logo=Array.from(atob(c.toDataURL('image/jpeg',.97).split(',')[1]),ch=>hex(ch.charCodeAt(0))).join('')+'>';
 const ops=[];
 function block(y,height,color,x=0,width=w){ops.push(color+' rg '+x+' '+(h-y-height)+' '+width+' '+height+' re f')}
 function txt(s,x,y,size,font=1,color=pine,max=510,right=false){
   g.font=(font===1?'':'bold ')+'100px '+(font===3?'"Times New Roman"':'Arial');
   const unit=g.measureText(s).width/100,pt=Math.min(size,max/Math.max(.01,unit));
   ops.push('BT /F'+font+' '+pt.toFixed(2)+' Tf '+color+' rg 1 0 0 1 '+(right?x-unit*pt:x).toFixed(2)+' '+(h-y)+' Tm <'+encode(s)+'> Tj ET')
 }
 block(0,h,paper);block(0,105,pine);
 ops.push('q 48 0 0 '+(48*c.height/c.width).toFixed(2)+' 38 '+(h-52-24*c.height/c.width).toFixed(2)+' cm /Logo Do Q');
 txt('Raíz y Grano',109,54,39,3,paper);txt('SPECIALTY COFFEE',111,79,12,2,paper);
 txt('Hecho con amor',557,51,17,3,paper,152,true);txt('NATURAL',557,76,11,2,kraft,152,true);
 const section=(name,y,col,drinks)=>{
   block(y,37,col);txt(name,37,y+25,21,3,terra,300);
   if(drinks){txt('Base',416,y+24,13,2,pine,89,true);txt('Con sirope',557,y+24,13,2,pine,112,true)}
 };
 function rows(ids,y,step){
   ids.forEach((i,j)=>{
     const pos=y+step*j;
     txt(productName(i),38,pos,16,2,pine,i<12?279:375);
     txt(rate(i),i<12?416:557,pos,16,2,pine,90,true);
     if(priceRows[i][2])txt(rate(i,true),557,pos,16,2,terra,106,true);
     if(j<ids.length-1)block(pos+7,.6,'0.83 0.80 0.71',38,519)
   })
 }
 section('Café de especialidad',105,kraft,true);rows([0,5,1,2,3,4],166,27);
 section('Matcha y chai',318,sage,true);rows([6,7,8,9,10,11],379,27);
 txt('Matcha natural, vainilla o chocolate',38,542,13,1);
 txt('Chai natural, vainilla o caramelo',38,560,13,1);
 block(574,114,kraft);
 txt(productName(14),38,598,18,3,terra,368);txt('+ '+rate(14),557,598,16,2,terra,127,true);
 txt(syrups.join('  ·  '),38,619,14);
 txt('Leches y bebidas vegetales',38,652,18,3,terra);txt(milks.join('  ·  '),38,673,14);
 section('Para acompañar',688,sage,false);rows([12,13],755,35);block(817,25,pine);
 const contents=ops.join('\n');
 const objects=['<< /Type /Catalog /Pages 2 0 R /Lang (es-ES) >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
 '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> /XObject << /Logo 7 0 R >> >> /Contents 8 0 R >>',
 ...['Helvetica','Helvetica-Bold','Times-Bold'].map(name=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+name+' /Encoding /WinAnsiEncoding >>'),
 '<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length '+logo.length+' >>'+'\nstream\n'+logo+'\nendstream',
 '<< /Length '+contents.length+' >>\nstream\n'+contents+'\nendstream'];
 let pdf='%PDF-1.4\n',table='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
 objects.forEach((s,i)=>{table+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+s+'\nendobj\n'});
 return new Blob([pdf+table+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n'],{type:'application/pdf'})
}
