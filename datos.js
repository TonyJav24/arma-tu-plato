// Reemplaza lo que antes hacía Claude: guardar datos y buscar alimentos.
{
const CATALOGO = /*CATALOGO*/[
["pechuga-de-pollo", "Pechuga de pollo", "Proteínas", 165, 31, 0, 3.6, 120, "1 filete", "a"],
["muslo-de-pollo-sin-piel", "Muslo de pollo sin piel", "Proteínas", 180, 25, 0, 8, 100, "1 muslo", "a"],
["carne-de-res-magra", "Carne de res magra", "Proteínas", 190, 29, 0, 8, 100, "1 filete", "a"],
["carne-molida-90-magra", "Carne molida (90 % magra)", "Proteínas", 217, 26, 0, 12, 100, "", "a"],
["lomo-de-cerdo", "Lomo de cerdo", "Proteínas", 175, 28, 0, 6, 100, "1 filete", "a"],
["atun-en-agua", "Atún en agua", "Proteínas", 115, 26, 0, 1, 120, "1 lata escurrida", "a"],
["tilapia", "Tilapia", "Proteínas", 128, 26, 0, 3, 120, "1 filete", "a"],
["camaron", "Camarón", "Proteínas", 100, 24, 0, 0.3, 100, "", "a"],
["huevo-entero", "Huevo entero", "Proteínas", 143, 13, 1, 10, 100, "2 huevos", "d"],
["claras-de-huevo", "Claras de huevo", "Proteínas", 52, 11, 1, 0.2, 100, "3 claras", "d"],
["sardina-en-aceite-escurrida", "Sardina en aceite, escurrida", "Proteínas", 208, 25, 0, 11, 90, "1 lata escurrida", "a"],
["yogur-griego-natural-entero", "Yogur griego natural entero", "Lácteos", 97, 9, 4, 5, 170, "1 vaso", "d"],
["queso-mozzarella", "Queso mozzarella", "Lácteos", 300, 22, 2, 22, 30, "1 tajada", "d"],
["queso-fresco", "Queso fresco", "Lácteos", 260, 18, 3, 20, 40, "1 tajada", "d"],
["leche-semidescremada", "Leche semidescremada", "Lácteos", 50, 3.3, 4.8, 2, 250, "1 vaso", "d"],
["leche-de-almendras-sin-azucar", "Leche de almendras sin azúcar", "Lácteos", 15, 0.6, 0.6, 1.2, 250, "1 vaso", "d"],
["avena-en-seco", "Avena (en seco)", "Carbohidratos", 389, 17, 66, 7, 40, "½ taza", "d"],
["arroz-blanco", "Arroz blanco", "Carbohidratos", 130, 2.7, 28, 0.3, 160, "1 taza", "a"],
["fideos", "Fideos", "Carbohidratos", 158, 6, 31, 1, 140, "1 taza", "a"],
["pan-blanco", "Pan blanco", "Carbohidratos", 265, 9, 49, 3, 50, "1 pan", "d"],
["verde-cocinado", "Verde cocinado", "Carbohidratos", 120, 1, 31, 0.2, 150, "1 mediano", "da"],
["platano-maduro-cocinado", "Plátano maduro cocinado", "Carbohidratos", 130, 1, 33, 0.2, 150, "1 mediano", "da"],
["papa-cocinada", "Papa cocinada", "Carbohidratos", 87, 2, 20, 0.1, 110, "1 mediana", "a"],
["yuca-cocinada", "Yuca cocinada", "Carbohidratos", 160, 1.4, 38, 0.3, 120, "1 trozo", "a"],
["maiz-dulce", "Maíz dulce", "Carbohidratos", 96, 3.4, 21, 1.5, 100, "1 choclo", "a"],
["lenteja", "Lenteja", "Menestras", 116, 9, 20, 0.4, 200, "1 taza", "a"],
["frejol", "Fréjol", "Menestras", 127, 9, 23, 0.5, 180, "1 taza", "a"],
["garbanzo", "Garbanzo", "Menestras", 164, 9, 27, 2.6, 165, "1 taza", "a"],
["arveja", "Arveja", "Menestras", 84, 5, 16, 0.2, 160, "1 taza", "a"],
["habas", "Habas", "Menestras", 110, 8, 20, 0.4, 170, "1 taza", "a"],
["chochos", "Chochos", "Menestras", 120, 16, 10, 3, 100, "", "a"],
["mandarina", "Mandarina", "Frutas", 53, 0.8, 13, 0.3, 90, "1 mandarina", "d"],
["papaya", "Papaya", "Frutas", 43, 0.5, 11, 0.3, 145, "1 taza", "d"],
["guineo", "Guineo", "Frutas", 89, 1, 23, 0.3, 120, "1 guineo", "d"],
["manzana", "Manzana", "Frutas", 52, 0.3, 14, 0.2, 180, "1 manzana", "d"],
["naranja", "Naranja", "Frutas", 47, 0.9, 12, 0.1, 130, "1 naranja", "d"],
["frutilla", "Frutilla", "Frutas", 32, 0.7, 8, 0.3, 150, "1 taza", "d"],
["lechuga", "Lechuga", "Verduras", 15, 1.4, 3, 0.2, 50, "1 taza", "a"],
["pimiento", "Pimiento", "Verduras", 31, 1, 6, 0.3, 80, "½ pimiento", "a"],
["zanahoria", "Zanahoria", "Verduras", 41, 0.9, 10, 0.2, 60, "1 mediana", "a"],
["tomate", "Tomate", "Verduras", 18, 0.9, 4, 0.2, 120, "1 mediano", "a"],
["cebolla", "Cebolla", "Verduras", 40, 1.1, 9, 0.1, 50, "½ cebolla", "a"],
["brocoli", "Brócoli", "Verduras", 35, 2.4, 7, 0.4, 100, "1 taza", "a"],
["espinaca", "Espinaca", "Verduras", 23, 2.9, 3.6, 0.4, 50, "", "a"],
["aguacate", "Aguacate", "Grasas", 160, 2, 9, 15, 50, "¼ de aguacate", "da"],
["mantequilla", "Mantequilla", "Grasas", 717, 0.9, 0.1, 81, 10, "2 cucharaditas", "d"],
["almendras", "Almendras", "Grasas", 579, 21, 22, 50, 30, "1 puñado", "d"],
["nueces", "Nueces", "Grasas", 654, 15, 14, 65, 30, "1 puñado", "d"],
["aceite-de-oliva", "Aceite de oliva", "Grasas", 884, 0, 0, 100, 10, "2 cucharaditas", "a"],
["mani", "Maní", "Grasas", 585, 24, 21, 50, 30, "1 puñado", "d"],
["semillas-de-chia", "Semillas de chía", "Grasas", 486, 17, 42, 31, 12, "1 cucharada", "d"],
["pollo-entero-con-piel", "Pollo entero con piel", "Proteínas", 239, 27, 0, 14, 120, "1 presa", "a", 1],
["pechuga-de-pavo", "Pechuga de pavo", "Proteínas", 147, 30, 0, 2, 100, "", "a"],
["trucha", "Trucha", "Proteínas", 150, 23, 0, 6, 120, "1 filete", "a"],
["salmon", "Salmón", "Proteínas", 206, 22, 0, 12, 120, "1 filete", "a"],
["calamar-en-crudo", "Calamar (en crudo)", "Proteínas", 92, 16, 3, 1.4, 100, "", "a", 1],
["higado-de-res", "Hígado de res", "Proteínas", 191, 29, 5, 5, 100, "1 filete", "a", 1],
["atun-en-aceite-escurrido", "Atún en aceite, escurrido", "Proteínas", 198, 29, 0, 8, 120, "1 lata escurrida", "a"],
["tofu-firme", "Tofu firme", "Proteínas", 144, 17, 3, 9, 100, "", "a", 1],
["proteina-en-polvo-whey", "Proteína en polvo (whey)", "Proteínas", 390, 78, 8, 6, 30, "1 medida", "d", 1],
["leche-entera", "Leche entera", "Lácteos", 61, 3.2, 4.8, 3.3, 250, "1 vaso", "d"],
["yogur-natural", "Yogur natural", "Lácteos", 61, 3.5, 4.7, 3.3, 200, "1 vaso", "d"],
["yogur-de-fruta", "Yogur de fruta", "Lácteos", 99, 4, 19, 1.1, 200, "1 vaso", "d", 1],
["queso-crema", "Queso crema", "Lácteos", 350, 6, 6, 34, 30, "2 cucharadas", "d", 1],
["arroz-integral", "Arroz integral", "Carbohidratos", 123, 2.7, 26, 1, 160, "1 taza", "a"],
["quinua", "Quinua", "Carbohidratos", 120, 4.4, 21, 1.9, 185, "1 taza", "a"],
["camote-cocinado", "Camote cocinado", "Carbohidratos", 90, 2, 21, 0.2, 130, "1 mediano", "a"],
["pan-integral", "Pan integral", "Carbohidratos", 247, 13, 41, 3.4, 30, "1 rebanada", "d"],
["tortilla-de-trigo", "Tortilla de trigo", "Carbohidratos", 310, 8, 50, 8, 40, "1 tortilla", "d", 1],
["tortilla-de-maiz", "Tortilla de maíz", "Carbohidratos", 218, 6, 45, 3, 30, "1 tortilla", "d", 1],
["galletas-de-sal", "Galletas de sal", "Carbohidratos", 420, 9, 74, 10, 30, "1 paquete", "d", 1],
["hojuelas-de-maiz-cereal", "Hojuelas de maíz (cereal)", "Carbohidratos", 357, 7.5, 84, 0.4, 30, "1 taza", "d", 1],
["granola", "Granola", "Carbohidratos", 489, 14, 54, 24, 40, "⅓ de taza", "d", 1],
["canguil-sin-aceite", "Canguil sin aceite", "Carbohidratos", 387, 13, 78, 4.5, 10, "1 taza", "d", 1],
["pina", "Piña", "Frutas", 50, 0.5, 13, 0.1, 165, "1 taza", "d"],
["sandia", "Sandía", "Frutas", 30, 0.6, 8, 0.2, 150, "1 taza", "d"],
["melon", "Melón", "Frutas", 34, 0.8, 8, 0.2, 160, "1 taza", "d"],
["mango", "Mango", "Frutas", 60, 0.8, 15, 0.4, 165, "1 taza", "d"],
["uvas", "Uvas", "Frutas", 69, 0.7, 18, 0.2, 150, "1 taza", "d"],
["pera", "Pera", "Frutas", 57, 0.4, 15, 0.1, 175, "1 pera", "d"],
["kiwi", "Kiwi", "Frutas", 61, 1.1, 15, 0.5, 75, "1 kiwi", "d"],
["maracuya", "Maracuyá", "Frutas", 97, 2.2, 23, 0.7, 50, "", "d"],
["mora", "Mora", "Frutas", 43, 1.4, 10, 0.5, 140, "1 taza", "d"],
["durazno", "Durazno", "Frutas", 39, 0.9, 10, 0.3, 150, "1 durazno", "d"],
["guayaba", "Guayaba", "Frutas", 68, 2.6, 14, 1, 100, "", "d"],
["arandanos", "Arándanos", "Frutas", 57, 0.7, 14, 0.3, 75, "½ taza", "d"],
["coliflor", "Coliflor", "Verduras", 23, 1.8, 4, 0.5, 100, "1 taza", "a"],
["vainita", "Vainita", "Verduras", 35, 1.9, 8, 0.3, 100, "1 taza", "a"],
["remolacha", "Remolacha", "Verduras", 44, 1.7, 10, 0.2, 80, "1 mediana", "a"],
["col", "Col", "Verduras", 23, 1.3, 5.5, 0.1, 75, "1 taza", "a"],
["champinones", "Champiñones", "Verduras", 22, 3, 3, 0.3, 70, "1 taza", "a"],
["zapallo-cocinado", "Zapallo cocinado", "Verduras", 20, 0.7, 5, 0.1, 120, "", "a"],
["rabano", "Rábano", "Verduras", 16, 0.7, 3.4, 0.1, 50, "", "a"],
["apio", "Apio", "Verduras", 14, 0.7, 3, 0.2, 50, "1 rama", "a"],
["pepino", "Pepino", "Verduras", 15, 0.7, 3.6, 0.1, 100, "1 taza", "a"],
["aceite-vegetal", "Aceite vegetal", "Grasas", 884, 0, 0, 100, 10, "2 cucharaditas", "a", 1],
["crema-de-mani", "Crema de maní", "Grasas", 598, 22, 22, 51, 16, "1 cucharada", "d"],
["margarina", "Margarina", "Grasas", 717, 0.2, 0.7, 81, 10, "2 cucharaditas", "d", 1],
["coco-fresco", "Coco fresco", "Grasas", 354, 3.3, 15, 33, 40, "1 trozo", "d", 1],
["mayonesa", "Mayonesa", "Grasas", 680, 1, 0.6, 75, 15, "1 cucharada", "a", 1],
["jamon-de-cerdo", "Jamón de cerdo", "Preparados", 145, 21, 1.5, 6, 30, "1 tajada", "d", 1],
["salchicha", "Salchicha", "Preparados", 300, 11, 3, 27, 50, "1 salchicha", "a", 1],
["chorizo", "Chorizo", "Preparados", 455, 24, 2, 38, 50, "", "a", 1],
["papas-fritas", "Papas fritas", "Preparados", 312, 3.4, 41, 15, 120, "1 porción", "a", 1],
["pizza-de-queso", "Pizza de queso", "Preparados", 266, 11, 33, 10, 110, "1 pedazo", "a", 1],
["helado-de-vainilla", "Helado de vainilla", "Preparados", 207, 3.5, 24, 11, 65, "1 bola", "d", 1],
["chocolate-negro", "Chocolate negro", "Preparados", 598, 8, 46, 43, 20, "", "d", 1],
["chocolate-con-leche", "Chocolate con leche", "Preparados", 535, 8, 59, 30, 20, "", "d", 1],
["azucar", "Azúcar", "Preparados", 387, 0, 100, 0, 5, "1 cucharadita", "d", 1],
["panela", "Panela", "Preparados", 380, 0.5, 96, 0, 10, "", "d", 1],
["miel", "Miel", "Preparados", 304, 0.3, 82, 0, 20, "1 cucharada", "d", 1],
["mermelada", "Mermelada", "Preparados", 278, 0.4, 69, 0.1, 20, "1 cucharada", "d", 1],
["salsa-de-tomate", "Salsa de tomate", "Preparados", 101, 1, 27, 0.1, 15, "1 cucharada", "a", 1],
["gaseosa-de-cola", "Gaseosa de cola", "Preparados", 42, 0, 10.6, 0, 350, "1 vaso grande", "d", 1],
["jugo-de-naranja-natural", "Jugo de naranja natural", "Preparados", 45, 0.7, 10, 0.2, 250, "1 vaso", "d", 1]
];
const BASE = CATALOGO.map(([id,n,cat,kcal,p,c,g,por,porn,t,no],o)=>({id,d:{n,cat,kcal,p,c,g,por,porn,t,o,...(no?{no:1}:{})}}));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){localStorage.setItem(k,v)}};
const snap=(id,d)=>({id,exists:!!d,data:()=>d});

/* Guardado en este celular */
function local(){
  const KEY="plato-datos",oyen=new Set();
  let m;const leer=()=>{try{m=new Map(JSON.parse(LS.get(KEY)||"[]"))}catch(e){m=new Map()}};leer();
  const avisar=()=>oyen.forEach(f=>f());
  const cambiar=fn=>{leer();fn();try{LS.set(KEY,JSON.stringify([...m]))}catch(e){throw {code:"lleno"}}avisar()};
  addEventListener("storage",e=>{if(e.key===KEY){leer();avisar()}});
  const col=(p,w=[])=>({where:(f,o,v)=>col(p,[...w,[f,v]]),onSnapshot(cb){
    const f=()=>cb({docs:[...m].filter(([k,d])=>k.startsWith(p+"/")&&!k.slice(p.length+1).includes("/")&&w.every(([a,v])=>d[a]>=v)).map(([k,d])=>snap(k.split("/").pop(),d)),metadata:{fromCache:false}});
    oyen.add(f);setTimeout(f);return()=>oyen.delete(f)}});
  return {collection:p=>col(p),doc:p=>({
    set:async d=>cambiar(()=>m.set(p,JSON.parse(JSON.stringify(d)))),
    update:async d=>cambiar(()=>m.set(p,{...m.get(p),...JSON.parse(JSON.stringify(d))})),
    delete:async()=>cambiar(()=>m.delete(p))})};
}

/* Guardado compartido en Firebase */
async function nube(cfg,codigo){
  const v="https://www.gstatic.com/firebasejs/10.12.0/";
  const [{initializeApp},F]=await Promise.all([import(v+"firebase-app.js"),import(v+"firebase-firestore.js")]);
  const fs=F.initializeFirestore(initializeApp(cfg),{ignoreUndefinedProperties:true,localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});
  const raiz="familias/"+codigo+"/",mal=e=>{throw e?.code==="permission-denied"?{code:"invalid_argument"}:e};
  const col=(p,w=[])=>({where:(f,o,x)=>col(p,[...w,F.where(f,o,x)]),
    onSnapshot:(cb,err)=>F.onSnapshot(F.query(F.collection(fs,raiz+p),...w),{includeMetadataChanges:true},s=>cb({docs:s.docs.map(d=>snap(d.id,d.data())),metadata:{fromCache:s.metadata.fromCache}}),e=>{console.warn(e);err?.(e)})});
  return {collection:p=>col(p),doc:p=>{const r=F.doc(fs,raiz+p);return {set:d=>F.setDoc(r,d).catch(mal),update:d=>F.updateDoc(r,d).catch(mal),delete:()=>F.deleteDoc(r).catch(mal)}}};
}

/* Los alimentos del catálogo vienen con la app; en la base solo se guardan los cambios */
function conCatalogo(db){
  const base=new Map(BASE.map(b=>[b.id,b.d]));
  return {doc(p){const d=db.doc(p),id=p.startsWith("foods/")&&p.slice(6);return id&&base.has(id)?{...d,delete:()=>d.set({borrado:true})}:d},
    collection(p){const c=db.collection(p);return p!=="foods"?c:{onSnapshot:(cb,err)=>c.onSnapshot(s=>{
      const m=new Map(base);s.docs.forEach(d=>m.set(d.id,d.data()));
      cb({docs:[...m].filter(([,d])=>!d.borrado).map(([id,d])=>snap(id,d)),metadata:s.metadata})},err)}}};
}

const cfg=window.FIREBASE,enlace=decodeURIComponent(location.hash.slice(1)).match(/^familia-([\w-]{16,})$/)?.[1];
if(enlace)try{LS.set("plato-codigo",enlace)}catch(e){}
const codigo=enlace||LS.get("plato-codigo");
const FAM=window.FAMILIA={compartida:!!(cfg&&codigo),faltaCodigo:!!(cfg&&!codigo),
  enlace:()=>location.origin+location.pathname+"#familia-"+codigo,
  entrar(t){const c=String(t).trim().replace(/^.*#?familia-/,"");if(!/^[\w-]{16,}$/.test(c))return false;try{LS.set("plato-codigo",c)}catch(e){}location.hash="familia-"+c;location.reload();return true},
  salir(){try{localStorage.removeItem("plato-codigo")}catch(e){}history.replaceState(null,"",location.pathname);location.reload()}};
let abierta;
const abrir=()=>abierta??=(async()=>cfg?(codigo?conCatalogo(await nube(cfg,codigo)):null):conCatalogo(local()))().catch(e=>{console.warn(e);return null});

/* Búsqueda en Open Food Facts: por nombre o por código de barras */
const N=v=>{const n=Number(v);return Number.isFinite(n)&&n>=0?n:null};
function convertir(x){
  const u=x?.nutriments||{},kcal=N(u["energy-kcal_100g"]),p=N(u.proteins_100g),c=N(u.carbohydrates_100g),g=N(u.fat_100g);
  const marca=String(Array.isArray(x?.brands)?x.brands[0]||"":x?.brands||"").split(",")[0].replace(/^\w\w:/,"").trim();
  const n=String(x?.product_name_es||x?.product_name||"").trim();
  if(!n||[kcal,p,c,g].includes(null)||kcal>900||p+c+g>105||Math.abs(p*4+c*4+g*9-kcal)>Math.max(40,kcal*.35))return null;
  const por=N(x.serving_quantity);
  return {n:(marca&&!n.toLowerCase().includes(marca.toLowerCase())?n+" · "+marca[0].toUpperCase()+marca.slice(1):n).slice(0,80),cat:"Preparados",kcal,p,c,g,por:por>0&&por<=1000?por:100,porn:por>0&&por<=1000?"1 porción":"",ec:(x.countries_tags||[]).includes("en:ecuador"),src:/^\d+$/.test(x.code)?"https://world.openfoodfacts.org/product/"+x.code:""};
}
FAM.buscar=async(q,signal)=>{
  const campos="code,product_name,product_name_es,brands,nutriments,serving_quantity,countries_tags",barras=q.replace(/\s/g,"");
  const pedir=async u=>{const r=await fetch(u,{signal});if(r.status===404)return {};if(!r.ok)throw {code:r.status===429?"rate_limited":"red"};return r.json()};
  if(/^\d{8,14}$/.test(barras)){const r=convertir({...(await pedir(`https://world.openfoodfacts.org/api/v2/product/${barras}.json?fields=${campos}`)).product,code:barras});return r?[r]:[]}
  const llano=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),palabras=llano(q).split(/\s+/).filter(w=>w.length>2);
  const r=await pedir(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(q.replace(/[^\p{L}\p{N} ]/gu," ").trim())}&langs=es&page_size=60&fields=${campos}`),ya=new Set();
  return (r.hits||[]).map(convertir).filter(x=>x&&!ya.has(x.n.toLowerCase())&&ya.add(x.n.toLowerCase())).map(x=>({...x,ok:palabras.every(w=>llano(x.n).includes(w))})).sort((a,b)=>b.ok-a.ok||b.ec-a.ec).slice(0,6);
};

/* Si el celular cierra la pestaña un momento, el plato a medio armar no se pierde */
let foto;const K="plato-sesion";let datos;
try{const s=JSON.parse(sessionStorage.getItem(K)||"null");if(s&&Date.now()-s.t<18e5)datos=s.v}catch(e){}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&foto)try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),v:foto()}))}catch(e){}});
window.claude={use:async n=>n==="db"?abrir():n==="sample"?{}:null,hot:{snapshot:f=>foto=f,data:datos}};
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
