
/* ---------- Icônes ---------- */
const I = {
  bag:'<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
  sparkle:'<path d="M12 3c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6z"/><path d="M19 15c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5z"/>',
  home:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  basket:'<path d="M4 10h16l-2 10H6z"/><path d="M8 10l4-6 4 6"/><path d="M10 14v3M14 14v3"/>',
  baby:'<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/><path d="M10.5 8h.01M13.5 8h.01"/>',
  fork:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 3c-2.5 2-2.5 7 0 9v9"/>',
  car:'<path d="M4 16l2-6h12l2 6v3H4z"/><path d="M6 10l1.5-4h9L18 10"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="16" r="1.3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  tool:'<path d="M15 4a4 4 0 0 0-3.6 5.7L4 17a2 2 0 1 0 3 3l7.3-7.4A4 4 0 0 0 20 9l-2.5 2.5-3-3L17 6a4 4 0 0 0-2-2z"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  check:'<path d="M5 12l5 5L20 7"/>',
  badge:'<path d="M12 2l2.4 2.2 3.2-.4.9 3.1 2.9 1.5-1.2 3 1.2 3-2.9 1.5-.9 3.1-3.2-.4L12 22l-2.4-2.2-3.2.4-.9-3.1-2.9-1.5 1.2-3-1.2-3 2.9-1.5.9-3.1 3.2.4z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  up:'<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.3 20H7"/>',
  down:'<path d="M7 13V4H4v9zM7 13l4 8a2 2 0 0 0 2-2v-4h5.5a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 17.3 4H7"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  store:'<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v1a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 10z"/><path d="M5 12v8h14v-8"/><path d="M10 20v-4h4v4"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
const ic = (n, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[n]}</svg>`;

/* ---------- Données ---------- */
const CATS = [
  {slug:'shopping', name:'Shopping', icon:'bag', c:['#E4502F','#FF9A4D','#FFE27A']},
  {slug:'beaute', name:'Beauté', icon:'sparkle', c:['#8C4A7A','#D77FA1','#FFE2A8']},
  {slug:'maison', name:'Maison', icon:'home', c:['#2E8B57','#7CC49A','#FFC53D']},
  {slug:'high-tech', name:'High-Tech', icon:'phone', c:['#1D4E89','#4C8BD6','#9FE3DC']},
  {slug:'alimentation', name:'Alimentation', icon:'basket', c:['#A4561B','#E39A4B','#FFE08A']},
  {slug:'enfants', name:'Enfants', icon:'baby', c:['#3B7FB0','#8CC9E8','#FFD76A']},
  {slug:'restaurants', name:'Restaurants', icon:'fork', c:['#B5452A','#EB8456','#FFD56A']},
  {slug:'auto', name:'Automobile', icon:'car', c:['#334E58','#6F8C96','#FFC53D']},
  {slug:'loisirs', name:'Loisirs', icon:'sun', c:['#0B6E93','#1FB5C9','#FFD04F']},
  {slug:'services', name:'Services', icon:'tool', c:['#4B5D2E','#8FAE55','#FFE08A']}
];
const catBy = s => CATS.find(c=>c.slug===s);

let B = [
 ['zarahissi','Zarahissi Maore','shopping','Bijoux et accessoires faits pour sublimer toutes les tenues.','50 rue Nouvelle Briqueterie, 97600 Mamoudzou','+262 639 71 84 45','https://www.zarahissi.com','contact@zarahissi.com'],
 ['coffret-yangou','Coffret Yangou','shopping','Coffrets cadeaux composés en ligne et livrés à Mayotte.','21 rue Kamardine, 97600 Mamoudzou','+262 639 71 84 45','https://www.coffretyangou.com','coffretyangou@gmail.com'],
 ['my-affro','My Affro','beaute','Produits capillaires pour cheveux bouclés, frisés et crépus.','2 rue du Coton, 75010 Paris','','https://myaffro.com/','myaffro@gmail.com'],
 ['oishii','Oishii','alimentation','Épicerie fine et marchandises générales.','4 route du RSMA, Combani, 97680 Tsingoni','+262 639 05 16 16','https://oishii.yt/','contact@oishii.yt'],
 ['volutes-coffee-shop','Volutes Coffee Shop','alimentation','Un concept qui mêle vape, coffee-shop et salon de thé : cafés et thés rares.','7 immeuble Archipel, 97600 Mamoudzou','+262 639 05 39 05','https://les-volutes.shop/','contact@les-volutes.com'],
 ['encreco','Encr\'Eco','high-tech','Cartouches d\'encre et toners éco-responsables, en ligne depuis 2009.','Immeuble Archipel n°9, Kawéni, 97600 Mamoudzou','0269 63 73 99','https://encreco.yt/','contact@encreco.yt'],
 ['arome-d-orient','Arôme d\'Orient','beaute','Parfums orientaux en ligne à Mayotte.','8 chemin Moizari, Mzé Boina, 97640 Sada','+262 639 27 34 30','https://aromedorient.yt/','contact@aromedorient.yt'],
 ['bweni','Bweni','shopping','Tissus traditionnels, bodys et bijoux.','Nantes, France','+33 7 56 98 32 81','https://bweni.com/','contact@bweni.com'],
 ['univers-ktech','Univers K\'Tech','maison','Magasin spécialisé en appareils électroménagers.','24 rue du Commerce, 97600 Mamoudzou','+262 639 19 33 62','https://universktech.com/','univers.ktech@gmail.com'],
 ['meubles110','Meubles110','maison','Meubles et décoration : chambre, salon, salle à manger, vaisselle, linge de maison.','Rue de la Grande Traversée, immeuble Archipel, Kawéni, 97600 Mamoudzou','0269 60 18 80','https://meubles110.yt/','decorama110@gmail.com'],
 ['cazdeco','Cazdeco','maison','Meubles, objets mobiliers et tout pour l\'ameublement.','1 impasse Maharaja, Kawéni','+262 639 57 78 37','https://www.cazdeco.fr/','cazdeco976@gmail.com'],
 ['mayanadistrib','Mayanadistrib','shopping','Multimédia, informatique, électroménager, mobilier, bricolage, mode et sport.','15 ruelle Mjimpia, 97650 Mtsangamouji','+262 639 28 09 89','https://mayanadistrib.yt/','contact@mayanadistrib.com'],
 ['zazaland','Zazaland','enfants','Jeux, jouets et accessoires pour enfants.','25 rue du Commerce, 97600 Mamoudzou','+262 639 29 32 35','https://zazaland.fr/','zazaland.yt@gmail.com'],
 ['mhd','MHD','maison','Meubles, décoration et articles divers pour la maison.','13 rue du Commerce, 97600 Mamoudzou','+262 269 66 48 90','https://mhd.yt/','contact@mhd.yt'],
 ['mayphone','Mayphone','high-tech','Smartphones, tablettes, accessoires et service de réparation.','35 rue du Stade, quartier Koumbini, 97640 Sada','+262 692 76 55 15','https://www.mayphone.yt/','contact@mayphone.yt'],
 ['infusions2mayotte','Infusions2Mayotte','alimentation','Infusions aux saveurs de Mayotte : le dité mahoré.','06000 Nice','','https://www.infusions2mayotte.com/','infusions2mayotte@gmail.com'],
 ['maji-mewou','Maji Mewou','maison','Solutions de filtration d\'eau pour la maison.','2 impasse Sandati Assani Madi, 97640 Sada','+262 639 25 11 73','https://www.majimewou.com/','contact@majimewou.com'],
 ['samcom','Samcom','shopping','Multimédia, mobilier, électroménager, informatique, puériculture et bien plus.','Route nationale, quartier Lambic, 97600 Koungou','+262 269 63 21 41','https://samcom.yt/','contact@samhightech.fr'],
 ['doukamay','Doukamay','shopping','Marketplace : produits high-tech et articles divers.','43 rue Zévougnou, 97650 Mtsangamouji','+262 639 94 07 07','https://doukamay.com/','contact@doukamay.com'],
 ['cjumo','Cjumo','alimentation','E-commerce à prix discount à Mayotte.','3 rue de la Mosquée, Hapandzo, 97670 Ouangani','+262 639 60 09 60','https://www.cjumo.yt/','issoufia5@gmail.com'],
 ['maore-discount','Maore Discount','shopping','E-commerce à prix discount à Mayotte.','Lot 5 ZI NEL, Kawéni, 97600 Mamoudzou','+262 269 66 70 36','https://www.maorediscount.yt/','contact@maorediscount.com'],
 ['bebe-wangou','Bébé Wangou','enfants','Produits et accessoires pour bébés et enfants.','2 rue du Stade de foot, 97680 Tsingoni','+262 269 62 14 41','https://www.bebewangou.com/','contact@bebewangou.com'],
 ['meubles-et-deco','Meubles et Déco','maison','Meubles, décoration et articles divers pour la maison.','Impasse derrière les pompiers, Kawéni, 97600 Mamoudzou','+262 269 64 50 59','https://meublesetdeco.net/','responsablemd@meublesetdeco.fr'],
 ['mzuri-sana','Mzuri Sana','shopping','Bijoux et montres artisanaux inspirés de Mayotte.','Centre commercial Baobab, Cavani, 97600 Mamoudzou','+262 639 94 68 56','https://mzurisana.fr/','serviceclient@mzurisana.fr'],
 ['maison-surbon','Maison Surbon','shopping','Vêtements et accessoires.','500 rue de l\'École primaire, Gnambotiti, 97605 Passamainty','+262 639 28 97 38','https://maisonsurbon.com/','contact@maisonsurbon.com'],
 ['caribou-bebe','Caribou Bébé','enfants','Magasin spécialisé en puériculture à Mamoudzou.','2 immeuble Amine Djouma, RN1, 97600 Mamoudzou','+262 269 60 26 19','https://boutique.cariboubebe.com/','cariboubebem@gmail.com'],
 ['mayplaytech','Mayplaytech','high-tech','Ordinateurs, périphériques et logiciels.','26 impasse des Avocats, 97600 Mamoudzou','+262 692 46 95 95','https://mayplaytech.yt/','contact@mayplaytech.yt'],
 ['samani','Samani','maison','Mobilier, luminaires et objets de décoration.','Zone commerciale Les Vitrines, M\'gombani, RN2, 97600 Mamoudzou','+262 269 66 91 78','https://samani.yt/','contact@samani.yt'],
 ['jeleo-boutique','Jeleo Boutique','shopping','Lingerie, vêtements, chaussures, bijoux, maroquinerie, déco et cuisine.','125 avenue Saïd Vitta, lot 11, 97620 Chirongui','+262 639 72 72 26','https://jeleoboutique.fr/','contact@jeleoboutique.fr'],
 ['lovely-mayotte','Lovely Mayotte','shopping','Tee-shirts éthiques et éco-responsables.','France','','https://lovelymayotte.yt/fr/','digital@kannel.io'],
 ['la-mahoraise','La Mahoraise','shopping','Vêtements traditionnels et accessoires mahorais.','178 rue PPF, 97650 Bandraboua','+262 639 69 45 11','https://www.lamahoraise.yt/','contact.lamahoraise@gmail.com'],
 ['sunday-officiel','Sunday Officiel','shopping','Lingerie, sportswear, homewear, maillots de bain et bijoux.','Rue du Cinéma (à côté du Nabab), 97600 Mamoudzou','+262 639 39 09 62','https://www.sundayofficiel.com/','sundayofficiel@gmail.com'],
 ['perles-haliades','Perles Haliades','shopping','Fiche en cours de complétion.','','','https://perles-haliades.com/',''],
 ['noor-festivities','Noor Festivities','loisirs','Fiche en cours de complétion.','','','https://noorfestivities.com/','']
].map(([slug,name,cat,desc,addr,phone,web,email])=>({slug,name,cat,desc,addr,phone,web,email}));
const bizBy = s => B.find(b=>b.slug===s) || {slug:s,name:'Entreprise',cat:'shopping',desc:'',addr:'',phone:'',web:'',email:'',commune:'',hours:'',logo:'',pos:null,sale:'',owners:[]};

/* ---------- Communes ---------- */
const MAP_SRC='https://static.wixstatic.com/media/321566_8478a6cb009347da934a058634243290~mv2.webp';
const COMMUNES=[{"slug": "mtsamboro", "name": "Mtsamboro", "polys": [[[150, 270], [200, 210], [270, 170], [300, 120], [350, 90], [355, 130], [315, 170], [290, 245], [315, 330], [185, 315]], [[35, 60], [70, 35], [120, 75], [95, 100], [60, 120], [30, 75]]]}, {"slug": "acoua", "name": "Acoua", "polys": [[[105, 355], [145, 275], [185, 315], [315, 330], [310, 395], [210, 410], [120, 450], [115, 430]]]}, {"slug": "bandraboua", "name": "Bandraboua", "polys": [[[290, 245], [315, 170], [380, 215], [420, 300], [490, 375], [535, 495], [420, 470], [335, 420], [310, 395], [315, 330]]]}, {"slug": "mtsangamouji", "name": "M'Tsangamouji", "polys": [[[120, 450], [210, 410], [310, 395], [335, 420], [420, 470], [335, 545], [300, 535], [200, 500], [150, 480]]]}, {"slug": "koungou", "name": "Koungou", "polys": [[[490, 375], [560, 345], [600, 390], [700, 400], [790, 440], [825, 475], [690, 515], [535, 495]]]}, {"slug": "tsingoni", "name": "Tsingoni", "polys": [[[335, 545], [420, 470], [535, 495], [595, 505], [580, 560], [520, 660], [450, 685], [330, 640], [305, 590]]]}, {"slug": "mamoudzou", "name": "Mamoudzou", "polys": [[[595, 505], [690, 515], [825, 475], [835, 580], [760, 650], [680, 730], [530, 720], [520, 660], [580, 560]]]}, {"slug": "dzaoudzi", "name": "Dzaoudzi", "polys": [[[885, 575], [935, 560], [1000, 495], [1055, 580], [1045, 590], [950, 620], [905, 600]]]}, {"slug": "pamandzi", "name": "Pamandzi", "polys": [[[950, 620], [1045, 590], [1050, 650], [1020, 710], [990, 690], [960, 665]]]}, {"slug": "chiconi", "name": "Chiconi", "polys": [[[330, 655], [410, 675], [420, 795], [380, 800], [330, 775], [335, 700]]]}, {"slug": "ouangani", "name": "Ouangani", "polys": [[[410, 675], [520, 660], [530, 720], [480, 760], [500, 790], [520, 915], [465, 905], [410, 800]]]}, {"slug": "dembeni", "name": "Dembéni", "polys": [[[530, 720], [680, 730], [665, 790], [690, 870], [770, 910], [665, 960], [620, 965], [560, 945], [520, 915], [500, 790], [480, 760]]]}, {"slug": "sada", "name": "Sada", "polys": [[[300, 840], [330, 820], [380, 800], [410, 800], [465, 905], [445, 965], [420, 945], [360, 890], [310, 860]]]}, {"slug": "chirongui", "name": "Chirongui", "polys": [[[465, 905], [520, 915], [560, 945], [570, 1055], [545, 1150], [530, 1235], [485, 1260], [400, 1150], [440, 1140], [495, 1090], [445, 960]]]}, {"slug": "bandrele", "name": "Bandrélé", "polys": [[[560, 945], [620, 965], [665, 960], [770, 910], [740, 1000], [690, 1020], [720, 1095], [635, 1110], [625, 1155], [655, 1240], [710, 1295], [680, 1320], [600, 1370], [530, 1330], [485, 1260], [530, 1235], [545, 1150], [570, 1055]]]}, {"slug": "boueni", "name": "Bouéni", "polys": [[[220, 1015], [310, 1005], [340, 1070], [420, 1120], [400, 1150], [370, 1180], [270, 1240], [245, 1245], [330, 1195], [310, 1130], [270, 1110], [250, 1060]]]}, {"slug": "kani-keli", "name": "Kani-Kéli", "polys": [[[270, 1240], [370, 1180], [400, 1150], [485, 1260], [530, 1330], [530, 1390], [470, 1395], [440, 1350], [360, 1330], [345, 1260]]]}];
const comBy=s=>COMMUNES.find(c=>c.slug===s);
const COMMUNE_OF={zarahissi:'mamoudzou','coffret-yangou':'mamoudzou',oishii:'tsingoni','volutes-coffee-shop':'mamoudzou',encreco:'mamoudzou','arome-d-orient':'sada','univers-ktech':'mamoudzou',meubles110:'mamoudzou',cazdeco:'mamoudzou',mayanadistrib:'mtsangamouji',zazaland:'mamoudzou',mhd:'mamoudzou',mayphone:'sada','maji-mewou':'sada',samcom:'koungou',doukamay:'mtsangamouji',cjumo:'ouangani','maore-discount':'mamoudzou','bebe-wangou':'tsingoni','meubles-et-deco':'mamoudzou','mzuri-sana':'mamoudzou','maison-surbon':'mamoudzou','caribou-bebe':'mamoudzou',mayplaytech:'mamoudzou',samani:'mamoudzou','jeleo-boutique':'chirongui','la-mahoraise':'bandraboua','sunday-officiel':'mamoudzou'};
B.forEach(b=>b.commune=COMMUNE_OF[b.slug]||'');


const TODAY = new Date(); TODAY.setHours(0,0,0,0);
const inDays = n => { const d = new Date(TODAY); d.setDate(d.getDate()+n); return d; };

/* ---------- Connexion au CMS Wix ---------- */
const WIX_CLIENT_ID='5ead703b-03d1-45f5-8049-74802f2b86f2';
const API='https://www.wixapis.com';
// Adresses : vraies URL (/entreprises/x) sur bonszahe.com, adresses « #/… » sur la copie de secours Wix.
const PATHMODE=/(^|\.)bonszahe\.com$|^bonszahe\.pages\.dev$/.test(location.hostname);
const curH=()=>PATHMODE?'#'+(location.pathname||'/')+location.search:(location.hash||'#/');
const toUrl=h=>PATHMODE?h.slice(1):'/'+h;
const pageUrl=h=>location.origin+toUrl(h);
let routedH='';
if(PATHMODE&&location.hash.startsWith('#/')) history.replaceState(null,'',location.hash.slice(1));
// Application de connexion « site web » dédiée aux membres (l'application d'origine refuse les sessions membres : unauthorized_client).
const AUTH_CLIENT_ID='9690cc23-501a-485e-94f7-a5ba951cb9c8';
let authVisitorPromise=null;
function getAuthVisitorToken(){
  if(!authVisitorPromise){
    authVisitorPromise=fetch(API+'/oauth2/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:AUTH_CLIENT_ID,grantType:'anonymous'})})
      .then(r=>{ if(!r.ok) throw new Error('token '+r.status); return r.json(); }).then(j=>j.access_token);
    authVisitorPromise.catch(()=>{authVisitorPromise=null;});
  }
  return authVisitorPromise;
}
let baseCodes=[];
let bizId={};
let EVENTS=[];
let ARTICLES=[]; // Blog : collection Wix « Articles » (voir seo.js, articlesFrom)
let VOTES=[];
let MOROS=[];
let COMMENTS=[], LIKES=[], REPORTS=[], MODERATION={};
let DEMANDES=[], PARRAINAGES=[], RECOMPENSES=[], TEMPS=[];
// Exclusions et validations du classement : seules les lignes créées par le propriétaire du site comptent.
let EXCLUS={}, VALIDATIONS={};
let CATALOGUES=[];
let CONCOURS=[], CC_REPORTS=[];
let DEM_PRODUITS=[];
let PRODUITS=[], MAGASINS_PRIX=[], RELEVES=[], CONFIRMS=[], PRICE_HIDDEN={}, REGLEMENTES=[], SEARCHES=[];
let dataSource='snapshot';
let tokenPromise=null;
function getVisitorToken(){
  if(!tokenPromise){
    tokenPromise=(async()=>{
      try{ const t=JSON.parse(localStorage.getItem('bonszahe:token')||'null'); if(t&&t.exp>Date.now()+60000) return t.access; }catch(e){}
      const r=await fetch(API+'/oauth2/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:WIX_CLIENT_ID,grantType:'anonymous'})});
      if(!r.ok) throw new Error('token '+r.status);
      const j=await r.json();
      try{ localStorage.setItem('bonszahe:token',JSON.stringify({access:j.access_token,exp:Date.now()+(j.expires_in||14400)*1000})); }catch(e){}
      return j.access_token;
    })();
    tokenPromise.catch(()=>{tokenPromise=null;});
  }
  return tokenPromise;
}

/* ---------- Compte membre (connexion sécurisée Wix) ---------- */
const AUTH_KEY='bonszahe:member';
let AUTH=null; // {access, refresh, exp, member:{id,name,email}}
try{ AUTH=JSON.parse(localStorage.getItem(AUTH_KEY)||'null'); }catch(e){}
const saveAuth=()=>{ try{ AUTH?localStorage.setItem(AUTH_KEY,JSON.stringify(AUTH)):localStorage.removeItem(AUTH_KEY); }catch(e){} };
const me=()=>AUTH&&AUTH.member;
async function getToken(){
  if(!AUTH) return getVisitorToken();
  if(AUTH.exp>Date.now()+60000) return AUTH.access;
  const r=await fetch(API+'/oauth2/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:AUTH_CLIENT_ID,grantType:'refresh_token',refreshToken:AUTH.refresh})});
  if(!r.ok){ AUTH=null; saveAuth(); return getVisitorToken(); }
  const j=await r.json();
  AUTH.access=j.access_token; AUTH.exp=Date.now()+(j.expires_in||14400)*1000; if(j.refresh_token) AUTH.refresh=j.refresh_token; saveAuth();
  return AUTH.access;
}
async function call(method,path,body,tok){
  const auth=tok||await getToken();
  const r=await fetch(API+path,{method,headers:{'Content-Type':'application/json','Authorization':auth},body:body===undefined?undefined:JSON.stringify(body)});
  const txt=await r.text();
  let j={}; try{ j=txt?JSON.parse(txt):{}; }catch(e){}
  if(!r.ok){ const err=new Error(path+' '+r.status+' '+txt.slice(0,200)); err.status=r.status; err.data=j; throw err; }
  return j;
}
const wix=(path,body)=>call('POST',path,body);

const b64url=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const randomStr=()=>b64url(crypto.getRandomValues(new Uint8Array(32)));
// Transforme le sessionToken (connexion ou inscription) en jetons membre, via un iframe invisible (PKCE).
async function authSession(sessionToken,responseMode,extra){
  const verifier=randomStr(), state=randomStr();
  const challenge=b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
  const rs=await call('POST','/_api/redirects-api/v1/redirect-session',{auth:{authRequest:Object.assign({clientId:AUTH_CLIENT_ID,codeChallenge:challenge,codeChallengeMethod:'S256',responseMode,responseType:'code',scope:'offline_access',state,sessionToken},extra||{})}},await getAuthVisitorToken());
  return {url:rs.redirectSession.fullUrl,verifier,state};
}
const RETURN_URI=location.origin+'/';
async function finishLogin(sessionToken){
  let got;
  try{ got=await iframeCode(sessionToken); }
  catch(e){
    // Secours : passage par la page Wix puis retour sur le site (?code=…&state=…).
    console.warn('Connexion par iframe impossible, redirection',e);
    const s=await authSession(sessionToken,'query',{redirectUri:RETURN_URI});
    try{ localStorage.setItem('bonszahe:pkce',JSON.stringify({verifier:s.verifier,state:s.state,back:curH()})); }catch(_){}
    location.href=s.url;
    await new Promise(()=>{});
  }
  await completeLogin(got.code,got.verifier);
}
// Retour de la page Wix : échange du code contre les jetons membre.
let loginNotice='';
async function resumeRedirectLogin(){
  const h=location.hash.startsWith('#/')?'':location.hash.slice(1);
  const q=new URLSearchParams(location.search+(h?'&'+h:''));
  const code=q.get('code'), state=q.get('state'), error=q.get('error');
  if(!code&&!error) return;
  let saved=null; try{ saved=JSON.parse(localStorage.getItem('bonszahe:pkce')||'null'); localStorage.removeItem('bonszahe:pkce'); }catch(_){}
  history.replaceState(null,'',toUrl((saved&&saved.back&&saved.back.startsWith('#/'))?saved.back:'#/profil'));
  if(error){ loginNotice=`Wix a refusé la connexion (${error}${q.get('error_description')?' : '+q.get('error_description'):''}). Réessayez ou envoyez une capture à Bonszahé.`; return; }
  if(!saved){ loginNotice='Connexion interrompue (session de connexion introuvable). Réessayez.'; return; }
  if(saved.state!==state){ loginNotice='Connexion interrompue (vérification de sécurité différente). Réessayez.'; return; }
  try{ await completeLogin(code,saved.verifier,RETURN_URI); loginNotice=''; setTimeout(()=>toast(`Bienvenue ${me().name} !`),300); }
  catch(e){ console.warn(e); loginNotice=`Connexion impossible (${(e.data&&(e.data.error||e.data.message))||e.status||e.message}). Réessayez.`; }
}
async function completeLogin(code,verifier,redirectUri){
  const t=await call('POST','/oauth2/token',Object.assign({clientId:AUTH_CLIENT_ID,grantType:'authorization_code',code,codeVerifier:verifier},redirectUri?{redirectUri}:{}),await getAuthVisitorToken());
  AUTH={access:t.access_token,refresh:t.refresh_token,exp:Date.now()+(t.expires_in||14400)*1000,member:null};
  const m=(await call('GET','/members/v1/members/my',undefined,t.access_token)).member||{};
  const p=m.profile||{};
  AUTH.member={id:m.id,name:p.nickname||[p.firstName,p.lastName].filter(Boolean).join(' ')||(m.loginEmail||'').split('@')[0]||'Membre',email:m.loginEmail||'',verified:!!m.loginEmailVerified};
  saveAuth();
  await loadMine();
  await recordReferral(m.createdDate||m._createdDate);
}
async function iframeCode(sessionToken){
  const {url,verifier,state}=await authSession(sessionToken,'web_message');
  const code=await new Promise((resolve,reject)=>{
    const frame=document.createElement('iframe'); frame.style.display='none'; frame.title='Connexion';
    const timer=setTimeout(()=>{ cleanup(); reject(new Error('timeout')); },12000);
    function cleanup(){ clearTimeout(timer); window.removeEventListener('message',onMsg); frame.remove(); }
    function onMsg(e){
      let d=e.data; if(typeof d==='string'){ try{ d=JSON.parse(d); }catch(_){ return; } }
      if(!d||d.state!==state) return;
      cleanup(); d.code?resolve(d.code):reject(new Error(d.error||'auth'));
    }
    window.addEventListener('message',onMsg);
    frame.src=url; document.body.appendChild(frame);
  });
  return {code,verifier};
}
// Gère la réponse de Login V2 / Register V2 / Verify : SUCCESS, vérification e-mail ou approbation.
async function handleAuthState(res){
  if(res.state==='SUCCESS'&&res.sessionToken){ await finishLogin(res.sessionToken); return 'ok'; }
  if(res.state==='REQUIRE_EMAIL_VERIFICATION'){ pendingState=res.stateToken; return 'verify'; }
  if(res.state==='REQUIRE_OWNER_APPROVAL') return 'approval';
  return 'error';
}
let pendingState=null;
function logout(){ AUTH=null; saveAuth(); MINE={proposals:[],claims:[],edits:[],events:[],alerts:[],cc:{}}; }

// reCAPTCHA exigé par Wix pour l'inscription et la connexion (clés Wix, script « enterprise »).
const RC_INVISIBLE='6LdoPaUfAAAAAJphvHoUoOob7mx0KDlXyXlgrx5v', RC_VISIBLE='6Ld0J8IcAAAAANyrnxzrRlX1xrrdXsOmsepUYosy';
let rcReady=null, rcVisibleToken='';
function loadRecaptcha(){
  if(!rcReady) rcReady=new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src='https://www.google.com/recaptcha/enterprise.js?render='+RC_INVISIBLE; s.async=true;
    s.onload=()=>window.grecaptcha.enterprise.ready(resolve);
    s.onerror=()=>{ rcReady=null; reject(new Error('recaptcha')); };
    document.head.appendChild(s);
  });
  return rcReady;
}
async function captchaTokens(action){
  if(rcVisibleToken) return [{Recaptcha:rcVisibleToken}];
  await loadRecaptcha();
  return [{InvisibleRecaptcha:await window.grecaptcha.enterprise.execute(RC_INVISIBLE,{action})}];
}
async function showVisibleCaptcha(){
  await loadRecaptcha();
  const box=document.getElementById('captchaBox'); if(!box) return;
  box.hidden=false; box.innerHTML=''; rcVisibleToken='';
  window.grecaptcha.enterprise.render(box,{sitekey:RC_VISIBLE,callback:t=>{ rcVisibleToken=t; },'expired-callback':()=>{ rcVisibleToken=''; }});
}
const isCaptchaError=err=>/CAPTCHA/i.test(JSON.stringify(err&&err.data||{})+String(err&&err.message||''));

// Traduit l'erreur Wix (details.applicationError.code) en message clair.
function authError(err){
  const d=err&&err.data||{}; const app=(d.details&&d.details.applicationError)||{};
  const code=String(app.code||d.code||''); const k=(code+' '+(app.description||d.message||'')).toUpperCase();
  if(/CAPTCHA/.test(k)||/recaptcha/i.test(String(err&&err.message||''))) return 'Cochez la case « Je ne suis pas un robot » ci-dessus, puis réessayez.';
  if(/NOT_FOUND|NOT_EXIST|NO_IDENTITY|NO_MEMBER/.test(k)) return 'Aucun compte avec cet e-mail. Choisissez « Créer un compte ».';
  if(/ALREADY/.test(k)) return 'Un compte existe déjà avec cet e-mail. Choisissez « Se connecter » (ou « Mot de passe oublié ? »).';
  if(/INVALID_PASSWORD|WRONG_PASSWORD|INCORRECT|INVALID_CREDENTIALS|INVALID_LOGIN/.test(k)) return 'E-mail ou mot de passe incorrect.';
  if(/PASSWORD/.test(k)) return 'Mot de passe refusé : choisissez-en un plus long, avec des lettres et des chiffres.';
  if(/VERIFICATION|INVALID_CODE|CODE_EXPIRED|EXPIRED/.test(k)) return 'Code incorrect ou expiré.';
  if(/BLOCK|DENIED|PERMISSION|FORBIDDEN/.test(k)) return 'Ce compte ne peut pas se connecter au site. Contactez Bonszahé.';
  return `Connexion impossible pour le moment (${code||err&&err.status||'erreur'}). Réessayez dans un instant.`;
}

async function queryAll(collection,filter){
  let out=[],offset=0;
  for(let i=0;i<20;i++){
    const j=await wix('/wix-data/v2/items/query',{dataCollectionId:collection,query:Object.assign({paging:{limit:1000,offset}},filter?{filter}:{}),returnTotalCount:true});
    const items=(j.dataItems||[]).map(x=>x.data||{});
    out=out.concat(items);
    const total=j.pagingMetadata&&j.pagingMetadata.total;
    if(!items.length||!total||out.length>=total) break;
    offset=out.length;
  }
  return out;
}
const key = s => norm(s).replace(/[^a-z0-9]/g,'');
const slugify = s => norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function catFrom(v){
  const k=key(v); if(!k) return 'shopping';
  const hit=CATS.find(c=>key(c.name)===k||key(c.slug)===k) || CATS.find(c=>k.startsWith(key(c.name).slice(0,5)));
  return hit?hit.slug:(k.startsWith('auto')?'auto':'services');
}
function communeFrom(v){ const k=key(v); if(!k) return ''; const hit=COMMUNES.find(c=>key(c.name)===k||key(c.slug)===k); return hit?hit.slug:''; }
function dateFrom(v){
  if(!v) return null;
  const raw=typeof v==='object'?(v.$date||v.date||''):String(v);
  const m=raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if(m) return new Date(+m[1],+m[2]-1,+m[3]);
  const d=new Date(raw); return isNaN(d)?null:d;
}
function statutFrom(v){ const k=key(v); if(k.includes('attente')) return 'attente'; if(k.includes('refus')) return 'refuse'; if(k.includes('retir')) return 'retire'; return 'valide'; }
// Champ Image du CMS (wix:image://v1/<id>/<nom>…) ou URL classique -> URL affichable
function imgUrl(v){
  if(!v) return '';
  const s=typeof v==='object'?(v.url||v.src||''):String(v);
  const m=s.match(/^wix:image:\/\/v1\/([^/#]+)/);
  if(m) return 'https://static.wixstatic.com/media/'+m[1];
  return /^https?:\/\//.test(s)?s:'';
}
const refId=v=>typeof v==='object'&&v?v._id:v;
// Position GPS « latitude, longitude » (copiée depuis Google Maps), limitée à Mayotte.
const inMayotte=p=>p&&p.lat>-13.1&&p.lat<-12.5&&p.lng>44.9&&p.lng<45.4;
function parsePos(v){ const m=String(v||'').trim().match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/); if(!m) return null; const p={lat:+m[1],lng:+m[2]}; return inMayotte(p)?p:null; }
const posStr=p=>p?`${p.lat.toFixed(6)}, ${p.lng.toFixed(6)}`:'';
const SALES={boutique:'Boutique physique','en-ligne':'Vente en ligne / livraison','les-deux':'Boutique et vente en ligne'};
// Date et heure complètes d'un champ système Wix ({$date:…}), pour le classement Tendance.
const stamp=v=>{ const d=new Date(typeof v==='object'&&v?v.$date:v); return isNaN(d)?new Date(TODAY):d; };
async function loadData(){
  const [ents,codes,votes,events,moros,comms,likes,reports,moder,dms,parr,recs,tfs,excl,vals,catas,prods,mags,rels,confs,hids,regs,srch,arts,dprods,ccs]=await Promise.all([
    queryAll('Entreprises'),queryAll('CodesPromo'),
    queryAll('Votes').catch(()=>[]),queryAll('Evenements').catch(()=>[]),queryAll('Moro').catch(()=>[]),
    queryAll('Commentaires').catch(()=>[]),queryAll('JaimeCommentaires').catch(()=>[]),queryAll('Signalements').catch(()=>[]),queryAll('Moderation').catch(()=>[]),
    queryAll('Demandes').catch(()=>[]),queryAll('Parrainages').catch(()=>[]),queryAll('Recompenses').catch(()=>[]),queryAll('TempsForts').catch(()=>[]),
    queryAll('Exclusions').catch(()=>[]),queryAll('ValidationsClassement').catch(()=>[]),queryAll('Catalogues').catch(()=>[]),
    queryAll('ProduitsSuivis').catch(()=>[]),queryAll('MagasinsPrix').catch(()=>[]),queryAll('RelevesPrix').catch(()=>[]),queryAll('ConfirmationsPrix').catch(()=>[]),queryAll('MasquagesPrix').catch(()=>[]),queryAll('PrixReglementes').catch(()=>[]),queryAll('RecherchesVides').catch(()=>[]),queryAll('Articles').catch(()=>[]),queryAll('DemandesProduits').catch(()=>[]),queryAll('Concours').catch(()=>[])
  ]);
  const idToSlug={}; const used=new Set();
  const list=ents.filter(e=>e.publiee!==false&&e.nom).map(e=>{
    let slug=slugify(e.slug||e.nom)||String(e._id);
    while(used.has(slug)) slug+='-2';
    used.add(slug); idToSlug[e._id]=slug;
    const owners=String(e.proprietaire||'').split(/[\s,;]+/).filter(Boolean);
    return {slug,id:e._id,name:e.nom,cat:catFrom(e.categorie),commune:communeFrom(e.commune),desc:e.description||'',addr:e.adresse||'',phone:e.telephone||'',web:e.siteWeb||'',email:e.email||'',hours:e.horaires||'',pos:parsePos(e.position),sale:SALES[e.typeVente]?e.typeVente:'',logo:imgUrl(e.logo),owners};
  }).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  B=list; bizId={}; Object.keys(idToSlug).forEach(id=>bizId[idToSlug[id]]=id);
  VOTES=votes.filter(v=>v.code&&(v.sens==='up'||v.sens==='down')).map(v=>({id:v._id,code:v.code,dir:v.sens,owner:v._owner,at:dateFrom(v._updatedDate||v._createdDate)||TODAY}));
  COMMENTS=comms.filter(x=>x.code&&x.texte).map(x=>({id:x._id,code:x.code,text:String(x.texte).slice(0,500),parent:x.parent||'',name:x.pseudo||'',owner:x._owner,at:stamp(x._createdDate)}));
  LIKES=likes.filter(x=>x.commentaire).map(x=>({id:x._id,comment:x.commentaire,owner:x._owner,at:stamp(x._createdDate)}));
  REPORTS=reports.filter(x=>x.commentaire).map(x=>({id:x._id,comment:x.commentaire,owner:x._owner,at:stamp(x._createdDate)}));
  MODERATION={}; moder.forEach(x=>{ if(x.commentaire) MODERATION[x.commentaire]=String(x.decision||'').toLowerCase().includes('masq')?'masque':'approuve'; });
  MOROS=moros.filter(v=>v.code&&(v.sens==='moro'||v.sens==='maji')).map(v=>({id:v._id,code:v.code,dir:v.sens,owner:v._owner,at:stamp(v._updatedDate||v._createdDate)}));
  // Offre sans code public (typeOffre « offre ») : même carte, mêmes votes, Moro et commentaires qu'un code.
  const isOffre=c=>c.typeOffre==='offre'&&!String(c.code||'').trim()&&!!c.avantage;
  baseCodes=codes.filter(c=>(c.code||c.typeOffre==='magasin'||isOffre(c))&&idToSlug[refId(c.entreprise)]).map(c=>{
    const exp=dateFrom(c.dateExpiration); const offre=isOffre(c);
    return {id:c._id,biz:idToSlug[refId(c.entreprise)],deal:c.avantage||'Bon plan',detail:c.detail||'',code:offre?'':String(c.code||'').trim(),store:c.typeOffre==='magasin',offre,where:['boutique','en-ligne','les-deux'].includes(c.ouProfiter)?c.ouProfiter:'',cond:c.conditions||'',exp:exp||inDays(3650),noExp:!exp,verified:!!c.verifie,baseUp:+c.votesOui||0,baseDown:+c.votesNon||0,added:dateFrom(c._createdDate)||TODAY,addedAt:stamp(c._createdDate),updatedAt:stamp(c._updatedDate||c._createdDate),status:statutFrom(c.statut),link:offre?(/^https?:\/\//.test(c.lienOffre||'')?c.lienOffre:''):c.lienOffre||'',by:c.contributeur||'',byName:c.contributeurNom||'',tf:String(c.tempsForts||'').split(/[\s,;]+/).filter(Boolean)};
  });
  EVENTS=events.filter(e=>e.publie!==false&&e.titre&&dateFrom(e.date)).map(e=>({
    id:e._id,title:e.titre,date:dateFrom(e.date),end:dateFrom(e.dateFin),time:e.heure||'',commune:communeFrom(e.commune),communeName:e.commune||'',place:e.lieu||'',desc:e.description||'',img:imgUrl(e.image),link:e.lien||'',biz:idToSlug[refId(e.entreprise)]||''
  })).sort((a,b)=>a.date-b.date);
  DEMANDES=dms.filter(x=>x.texte&&!x.masquee).map(x=>({id:x._id,text:String(x.texte).slice(0,300),entId:x.entreprise||'',biz:idToSlug[x.entreprise]||'',cat:x.categorie||'',name:x.pseudo||'Membre',status:x.statut==='resolue'?'resolue':'ouverte',owner:x._owner,at:stamp(x._createdDate),type:x.type==='achat'?'achat':'code',budget:+x.budget||0,commune:communeFrom(x.commune),delai:x.delai||'',livraison:!!x.livraison})).sort((a,b)=>b.at-a.at);
  // Une demande d'achat se ferme seule après 30 jours.
  DEMANDES.forEach(d=>{ if(d.type==='achat'&&d.status==='ouverte'&&Date.now()-d.at>ACHAT_RULES.days*DAY) d.status='expiree'; });
  const seenF=new Set();
  PARRAINAGES=parr.filter(x=>x.parrain&&x._owner&&x.parrain!==x._owner).map(x=>({parrain:x.parrain,filleul:x._owner,name:x.filleulNom||'',at:stamp(x._createdDate)})).sort((a,b)=>a.at-b.at).filter(x=>!seenF.has(x.filleul)&&seenF.add(x.filleul));
  RECOMPENSES=recs.filter(x=>x.mois&&x.titre).map(x=>({mois:String(x.mois).slice(0,7),rang:+x.rang||0,titre:x.titre,desc:x.description||'',biz:idToSlug[x.entreprise]||'',img:imgUrl(x.image),gagnant:x.gagnant||''}));
  TEMPS=tfs.filter(x=>x.slug&&x.titre).map(x=>({slug:x.slug,title:x.titre,emoji:x.emoji||'⭐',desc:x.description||'',start:dateFrom(x.debut),end:dateFrom(x.fin),cats:String(x.categories||'').split(/[\s,;]+/).filter(Boolean),ordre:+x.ordre||0})).sort((a,b)=>a.ordre-b.ordre);
  EXCLUS={}; excl.filter(x=>x._owner===ADMIN_ID&&x.membre).forEach(x=>EXCLUS[x.membre]={row:x._id,nom:x.nom||'',motif:x.motif||'',at:stamp(x._createdDate)});
  VALIDATIONS={}; vals.filter(x=>x._owner===ADMIN_ID&&x.mois).forEach(x=>VALIDATIONS[String(x.mois).slice(0,7)]={row:x._id,ids:String(x.gagnants||'').split(/[\s,;]+/).filter(Boolean),noms:String(x.noms||'').split(' | ').filter(Boolean),at:stamp(x._createdDate)});
  CATALOGUES=catas.filter(x=>x.publie===true&&x.titre&&/^https?:\/\//.test(x.lien||'')).map(x=>{ const biz=idToSlug[refId(x.entreprise)]||B.find(b=>b.slug===x.entreprise)?.slug||'';
    return {id:x._id,biz,enseigne:x.enseigne||'',cat:biz?bizBy(biz).cat:catFrom(x.categorie),type:key(x.type).includes('arriv')?'arrivage':'catalogue',title:x.titre,link:x.lien,cover:imgUrl(x.couverture)||imgUrl(x.couvertureLien),desc:x.description||'',start:dateFrom(x.debut),end:dateFrom(x.fin),checked:dateFrom(x.verifieLe),at:stamp(x._createdDate)}; }).filter(c=>c.biz||c.enseigne);
  PRODUITS=prods.filter(x=>x.nom&&x.actif!==false).map(x=>({id:x._id,nom:x.nom,format:x.format||'',emoji:x.emoji||'🛒',ordre:+x.ordre||99,reglemente:x.reglemente||'',cat:x.categorie||'',quantite:+x.quantite>0?+x.quantite:0,unite:['kg','L','pièce'].includes(x.unite)?x.unite:'kg',image:imgUrl(x.image)})).sort((a,z)=>a.ordre-z.ordre);
  MAGASINS_PRIX=mags.filter(x=>x.nom&&x.actif!==false).map(x=>({nom:x.nom,commune:communeFrom(x.commune),enseigne:x.enseigne||'',vedette:!!x.vedette,ordre:+x.ordre||99,enLigne:x.enLigne===true,siteWeb:/^https:\/\//.test(x.siteWeb||'')?x.siteWeb:'',delai:x.delai||'',livraison:x.livraison||'',zones:x.zones||'',badge:x.badge||''}));
  RELEVES=rels.filter(x=>x.produit&&x.magasin&&+x.prix>0).map(x=>({id:x._id,produit:x.produit,magasin:String(x.magasin).slice(0,80),commune:communeFrom(x.commune),prix:+x.prix,day:dateFrom(x.date)||dateFrom(x._createdDate)||TODAY,pseudo:x.pseudo||'',owner:x._owner,at:stamp(x._createdDate),photo:/^https:\/\/static\.wixstatic\.com\//.test(x.photo||'')?x.photo:'',lien:/^https:\/\//.test(x.lien||'')?x.lien:'',stock:key(x.stock||'')}));
  DEM_PRODUITS=dprods.filter(x=>x.nom).map(x=>({id:x._id,nom:String(x.nom).slice(0,80),format:String(x.format||'').slice(0,40),cat:x.categorie||'',magasin:String(x.magasin||'').slice(0,80),comment:String(x.commentaire||'').slice(0,300),pseudo:x.pseudo||'',statut:x.statut||'En attente',owner:x._owner,at:stamp(x._createdDate)})).sort((a,z)=>z.at-a.at);
  CONFIRMS=confs.filter(x=>x.releve).map(x=>({id:x._id,releve:x.releve,owner:x._owner,at:stamp(x._createdDate)}));
  REGLEMENTES=regs.filter(x=>/^\d{4}-\d{2}$/.test(String(x.mois||''))&&x.produit&&+x.prix>0).map(x=>({mois:x.mois,produit:x.produit,libelle:x.libelle||x.produit,prix:+x.prix,unite:x.unite||'',source:x.source||''}));
  SEARCHES=srch.filter(x=>x.terme).map(x=>({terme:norm(x.terme).slice(0,40),categorie:x.categorie||'',visiteur:x.visiteur||'',at:stamp(x._createdDate)}));
  WIX_ARTS=window.BZSEO?BZSEO.articlesFrom(arts,TODAY):[]; mergeBlog();
  PRICE_HIDDEN={}; hids.filter(x=>x._owner===ADMIN_ID&&x.releve).forEach(x=>PRICE_HIDDEN[x.releve]=x._id);
  CONCOURS=ccs.map(x=>ccFrom(x,idToSlug));
  CC_REPORTS=reports.filter(x=>x.concours).map(x=>({id:x._id,concours:x.concours,motif:x.motif||'',owner:x._owner,at:stamp(x._createdDate)}));
  dataSource='wix';
}
async function sendToWix(collection,data){
  return wix('/wix-data/v2/items',{dataCollectionId:collection,dataItem:{data}});
}

/* ---------- Données du membre connecté ---------- */
let MINE={proposals:[],claims:[],edits:[],events:[],alerts:[],cc:{}};
async function loadMine(){
  if(!me()){ MINE={proposals:[],claims:[],edits:[],events:[],alerts:[],cc:{}}; return; }
  try{
    const items=await queryAll('PropositionsCodes');
    MINE.proposals=items.map(p=>({id:p._id,biz:B.find(b=>b.id===refId(p.entreprise))?.slug||'',code:p.code,deal:p.avantage||'',exp:p.dateExpiration||'',status:statutFrom(p.statut==='Traité'?'valide':p.statut),created:dateFrom(p._createdDate)||TODAY})).sort((a,b)=>b.created-a.created);
  }catch(e){ console.warn('Propositions indisponibles',e); }
  try{
    const cl=await queryAll('DemandesEntreprises');
    MINE.claims=cl.map(c=>({id:c._id,name:c.nomEntreprise||'',entreprise:refId(c.entreprise)||'',status:c.statut||'Nouvelle',at:stamp(c._createdDate)})).sort((a,b)=>b.at-a.at);
  }catch(e){ console.warn('Demandes indisponibles',e); }
  const [edits,evs,alerts]=await Promise.all([queryAll('ModificationsFiches').catch(()=>[]),queryAll('EvenementsProposes').catch(()=>[]),queryAll('Alertes').catch(()=>[])]);
  try{ const pc=await queryAll('ParticipationsConcours'); MINE.cc={}; pc.filter(x=>x.concours).forEach(x=>{ MINE.cc[x.concours]={row:x._id,done:String(x.etapes||'').split(',').filter(v=>/^\d+$/.test(v)).map(Number),participe:x.participe===true}; }); }catch(e){ console.warn('Participations indisponibles',e); }
  MINE.alerts=alerts.filter(a=>ALERT_TYPES[a.type]&&a.valeur).map(a=>({id:a._id,type:a.type,valeur:a.valeur,label:a.libelle||'',at:stamp(a._createdDate)}));
  MINE.edits=edits.map(x=>({id:x._id,entreprise:refId(x.entreprise)||'',status:x.statut||'En attente',at:stamp(x._createdDate)})).sort((a,b)=>b.at-a.at);
  MINE.events=evs.map(x=>({id:x._id,entreprise:refId(x.entreprise)||'',title:x.titre||'',date:dateFrom(x.date),at:stamp(x._createdDate)})).sort((a,b)=>b.at-a.at);
}

/* ---------- Statistiques pour l'espace pro ---------- */
function track(type,slug,codeId){
  const id=bizId[slug]; if(!id) return;
  if(type==='vue'){ const k='bonszahe:vu:'+id; try{ if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,'1'); }catch(e){} }
  sendToWix('Statistiques',Object.assign({type,entreprise:id},codeId?{code:codeId}:{})).catch(()=>{});
}
// Une visite par navigateur et par jour, anonyme (pour le résumé quotidien de l'administrateur).
function trackVisit(){
  if(navigator.webdriver||/bot|crawl|spider|preview/i.test(navigator.userAgent)) return;
  const day=new Date().toISOString().slice(0,10); let nouveau=false;
  try{ if(localStorage.getItem('bonszahe:visite')===day) return; nouveau=!localStorage.getItem('bonszahe:visite'); localStorage.setItem('bonszahe:visite',day); }catch(e){ return; }
  let source=''; try{ const r=document.referrer&&new URL(document.referrer).hostname; if(r&&r!==location.hostname) source=r.replace(/^www\./,''); }catch(e){}
  const appareil=matchMedia('(max-width:799px)').matches?'mobile':'ordinateur';
  sendToWix('Statistiques',{type:'visite',nouveau,page:(location.pathname+location.hash).slice(0,120),source,appareil,domaine:location.hostname}).catch(()=>{});
}

/* ---------- État local (favoris) ---------- */
const KEY='bonszahe:v2';
let S = {favs:[]};
try{ const raw=localStorage.getItem(KEY); if(raw) S.favs=JSON.parse(raw).favs||[]; }catch(e){}
const save=()=>{ try{localStorage.setItem(KEY,JSON.stringify({favs:S.favs}))}catch(e){} };

// Un avis par membre et par code : on garde le plus récent.
function voteMap(list=VOTES){
  const last={};
  list.forEach(v=>{ const k=v.code+'|'+v.owner; if(!last[k]||last[k].at<=v.at) last[k]=v; });
  const out={};
  Object.values(last).forEach(v=>{ const o=out[v.code]||(out[v.code]={}); o[v.dir]=(o[v.dir]||0)+1; });
  return out;
}
const myVoteIn=(list,codeId)=>me()&&list.filter(v=>v.code===codeId&&v.owner===me().id).sort((a,b)=>b.at-a.at)[0];
const myVote=codeId=>myVoteIn(VOTES,codeId);
const myMoro=codeId=>myVoteIn(MOROS,codeId);
// Chaleur = Moro − Maji. Paliers : Maji (négatif), Moro, Volcan (30 et plus).
const VOLCAN=30;
const heatLevel=h=>h<0?{k:'maji',name:'Maji'}:h>=VOLCAN?{k:'volcan',name:'Volcan'}:{k:'moro',name:'Moro'};
// Tendance : la chaleur compte, mais un bon plan récent passe devant un ancien.
const hotScore=c=>{ const hours=Math.max(0,(Date.now()-c.addedAt)/36e5); return (c.heat+1)/Math.pow(hours+2,1.3); };
// Masqué automatiquement quand la communauté le signale : au moins 3 « ne fonctionne plus » et plus de non que de oui.
const flagged=c=>c.down>=3&&c.down>c.up;
function allCodes(){
  const vm=voteMap(), hm=voteMap(MOROS);
  return baseCodes.map(c=>{ const v=vm[c.id]||{}, h=hm[c.id]||{}; const moro=h.moro||0, maji=h.maji||0;
    return Object.assign({},c,{up:c.baseUp+(v.up||0),down:c.baseDown+(v.down||0),moro,maji,heat:moro-maji}); });
}
const daysLeft = c => Math.round((c.exp - TODAY)/864e5);
const activeCodes = () => allCodes().filter(c=>c.status==='valide' && daysLeft(c)>=0 && !flagged(c));
const codesOf = slug => activeCodes().filter(c=>c.biz===slug);
/* ---------- Offres sans code public ----------
   Elles sont dans la liste des codes (c.offre) : mêmes votes, Moro, commentaires, tendances et points.
   Masquées le lendemain de leur date de fin, ou comme un code après 3 « ne fonctionne plus ». */
const offersOf = slug => codesOf(slug).filter(c=>c.offre);
// Nombre de bons plans d'une entreprise : codes promo + offres sans code.
const dealsCount = slug => codesOf(slug).length;
// Libellé court d'un bon plan sans code (textes de l'espace pro, partage…).
const dealKind = c => c.store?'Offre en magasin':c.offre?'Offre sans code':c.code;
// Offre sans code : où en profiter. Le champ CMS « ouProfiter » (boutique / en-ligne / les-deux) décide ;
// s'il est vide : « Profiter en boutique » sauf si l'entreprise vend seulement en ligne, « Voir l'offre » s'il y a un lien.
const offerInShop = c => c.where?c.where!=='en-ligne':(!c.link || bizBy(c.biz).sale!=='en-ligne');
const offerOnline = c => !!c.link && c.where!=='boutique';
const isNew = c => (TODAY - c.added)/864e5 <= 7;
const fmt = d => d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'});
const esc = s => String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

/* ---------- Composants ---------- */
function logo(b,size=''){
  if(b.logo) return size==='lg'?`<span class="logo lg haslogo"><img src="${esc(b.logo)}" alt="Logo ${esc(b.name)}" width="96" height="96" decoding="async"></span>`:`<span class="logo ${size} haslogo" aria-hidden="true"><img src="${esc(b.logo)}" alt="" loading="lazy" decoding="async"></span>`;
  const initials=b.name.replace(/[^A-Za-zÀ-ÿ0-9 ]/g,' ').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  return `<span class="logo ${size} lg-${b.cat}" aria-hidden="true">${esc(initials)}</span>`;
}
const coverStyle = b => { const c=catBy(b.cat).c; return `--c1:${c[0]};--c2:${c[1]};--c3:${c[2]}`; };

function coupon(c,{showBiz=true,noLink=false}={}){
  const b=bizBy(c.biz); const left=daysLeft(c); const mv=myVote(c.id); const v=mv&&mv.dir;
  const mm=myMoro(c.id); const hv=mm&&mm.dir; const lv=heatLevel(c.heat||0);
  const soon = !c.noExp && left<=7;
  const official = c.by && b.owners && b.owners.includes(c.by);
  return `<article class="coupon">
    <div class="main">
      <div class="heat heat-${lv.k}" role="group" aria-label="Chaleur du bon plan : ${c.heat||0} (${lv.name})">
        <button class="hb maji" data-moro="${c.id}" data-dir="maji" aria-pressed="${hv==='maji'}" aria-label="Maji : bof, ça refroidit">💧</button>
        <span class="hv"><b>${c.heat||0}</b><small>${lv.k==='volcan'?'🌋 ':''}${lv.name}</small></span>
        <button class="hb moro" data-moro="${c.id}" data-dir="moro" aria-pressed="${hv==='moro'}" aria-label="Moro : bon plan, ça chauffe !">🔥</button>
      </div>
      ${showBiz?`<a class="bizline" href="#/entreprises/${b.slug}">${logo(b)}<span>${esc(b.name)}</span></a>`:''}
      ${noLink?`<div class="deal">${esc(c.deal)}</div>`:`<a class="deal deallink" href="#/bon-plan/${encodeURIComponent(c.id)}">${esc(c.deal)}</a>`}
      ${c.offre?'':`<p class="detail">${esc(c.detail)}</p>`}
      ${c.cond?`<p class="cond">${esc(c.cond)}</p>`:''}
      <div class="meta">
        ${c.verified?`<span class="pill ok">${ic('check')}Code vérifié</span>`:''}
        ${soon?`<span class="pill soon">${ic('clock')}${left===0?'Dernier jour':left===1?'Plus qu’1 jour':'Plus que '+left+' jours'}</span>`:(c.noExp?`<span class="pill">${ic('clock')}Sans date limite</span>`:`<span class="pill">${ic('clock')}Expire le ${fmt(c.exp)}</span>`)}
        ${official?`<span class="pill ok">${ic('store')}Offre officielle</span>`:''}
        ${isNew(c)?`<span class="pill wait">Nouveau</span>`:''}${c.tf.map(tfBy).filter(t=>t&&tfActive(t)).map(t=>`<span class="pill tfpill">${esc(t.emoji)} ${esc(t.title)}</span>`).join('')}
      </div>
      ${c.byName&&!official?`<p class="by">${ic('heart')}Partagé par <strong>${esc(c.byName)}</strong>, merci !</p>`:''}
    </div>
    <div class="perf" aria-hidden="true"></div>
    <div class="stub">
      <div class="coderow">
        ${c.offre?`<span class="code store" aria-label="Offre sans code">✓ Sans code</span>
        ${offerInShop(c)?`<button class="btn btn-primary btn-sm" data-caisse="${esc(c.id)}" data-copybiz="${b.slug}">${ic('store')}Profiter en boutique</button>`:''}
        ${offerOnline(c)?`<a class="btn ${offerInShop(c)?'btn-ghost':'btn-primary'} btn-sm" href="${esc(c.link)}" target="_blank" rel="noopener" data-track="site" data-trackbiz="${b.slug}">${ic('ext')}Voir l’offre</a>`:''}`:c.store?`<span class="code store" aria-label="Offre en magasin">🏬 En magasin</span>
        <button class="btn btn-primary btn-sm" data-caisse="${esc(c.id)}" data-copybiz="${b.slug}">${ic('store')}Montrer en caisse</button>`:`<span class="code" aria-label="Code promo">${esc(c.code)}</span>
        <button class="btn btn-primary btn-sm" data-copy="${esc(c.code)}" data-copybiz="${b.slug}" data-copyid="${esc(c.id)}">${ic('copy')}Copier le code</button>`}
      </div>
      <p class="vlabel">${c.code?'Le code marche ?':'L’offre marche ?'}</p>
      <div class="votes" role="group" aria-label="${c.code?'Ce code a-t-il fonctionné ?':'Cette offre a-t-elle fonctionné ?'}">
        <button class="vote up" data-vote="${c.id}" data-dir="up" aria-pressed="${v==='up'}">${ic('up')}Fonctionne (${c.up})</button>
        <button class="vote down" data-vote="${c.id}" data-dir="down" aria-pressed="${v==='down'}">${ic('down')}Ne fonctionne plus${c.down?' ('+c.down+')':''}</button>
      </div>
      ${noLink?'':`<a class="btn btn-ghost cbtn" href="#/bon-plan/${encodeURIComponent(c.id)}">💬 ${countComments(c.id)?countComments(c.id)+' commentaire'+(countComments(c.id)>1?'s':'')+' · Voir':'Commenter'} et partager</a>`}
    </div>
  </article>`;
}

/* ---------- Horaires : « Ouvert maintenant » ---------- */
// Lit des horaires écrits librement (« Lun-Ven 8h-12h et 14h-17h · Sam 8h-12h », « Du lundi au samedi 8h30-18h », « 7j/7 9h-20h »).
// Renvoie 7 listes de plages en minutes (0 = lundi), ou null si le texte n'est pas compréhensible : on n'affiche alors rien.
const DAYS_RE='(lun|mar|mer|jeu|ven|sam|dim)(?:di|credi|dredi|edi|anche)?\\b\\.?';
const DAY_IDX={lun:0,mar:1,mer:2,jeu:3,ven:4,sam:5,dim:6};
const DAY_NAMES=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const HOURS_TOKEN=new RegExp(`(7\\s*j\\s*/\\s*7|7\\s*jours?\\s*(?:sur|/)\\s*7|tous les jours)|(?:du\\s+)?${DAYS_RE}\\s*(?:-|–|à|a|au)\\s*${DAYS_RE}|${DAYS_RE}|(\\d{1,2})\\s*(?:h|:)\\s*(\\d{2})?\\s*(?:-|–|à|a)\\s*(\\d{1,2})\\s*(?:h|:)?\\s*(\\d{2})?`,'g');
const hoursCache={};
function parseHours(txt){
  if(!txt) return null;
  if(txt in hoursCache) return hoursCache[txt];
  const s=norm(txt).replace(/midi/g,'12h').replace(/minuit/g,'24h');
  const week=[[],[],[],[],[],[],[]]; let days=[], lastTime=false, sawDay=false, any=false, m;
  HOURS_TOKEN.lastIndex=0;
  while((m=HOURS_TOKEN.exec(s))){
    if(m[1]||m[2]||m[4]){
      let d;
      if(m[1]) d=[0,1,2,3,4,5,6];
      else if(m[2]){ const a=DAY_IDX[m[2]], b=DAY_IDX[m[3]]; d=[]; for(let i=a;;i=(i+1)%7){ d.push(i); if(i===b||d.length>7) break; } }
      else d=[DAY_IDX[m[4]]];
      days=lastTime||!sawDay?d:[...new Set([...days,...d])]; sawDay=true; lastTime=false;
    }else{
      const a=+m[5]*60+(+m[6]||0); let b=+m[7]*60+(+m[8]||0);
      if(+m[5]>24||+m[7]>24) continue;
      if(b<=a) b=24*60;
      days.forEach(i=>week[i].push([a,b])); if(days.length) any=true; lastTime=true;
    }
  }
  return hoursCache[txt]=sawDay&&any?week:null;
}
// Heure de Mayotte (UTC+3), quel que soit le fuseau du visiteur.
function mayotteNow(){ const n=new Date(Date.now()+3*36e5); return {day:(n.getUTCDay()+6)%7,min:n.getUTCHours()*60+n.getUTCMinutes()}; }
const fmtMin=m=>{ const h=Math.floor(m/60)%24, r=m%60; return h+'h'+(r?String(r).padStart(2,'0'):''); };
function openStatus(b){
  const w=parseHours(b.hours); if(!w) return null;
  const {day,min}=mayotteNow();
  const cur=w[day].find(([a,z])=>min>=a&&min<z);
  if(cur) return {open:true,soon:cur[1]-min<=60,label:cur[1]>=24*60?'ouvert jusqu’à minuit':'ferme à '+fmtMin(cur[1])};
  for(let k=0;k<7;k++){
    const d=(day+k)%7, next=w[d].filter(([a])=>k>0||a>min).sort((x,z)=>x[0]-z[0])[0];
    if(next) return {open:false,label:'ouvre '+(k===0?'à ':k===1?'demain à ':DAY_NAMES[d]+' à ')+fmtMin(next[0])};
  }
  return {open:false,label:''};
}
const isOpenNow=b=>!!(openStatus(b)||{}).open;
const hoursKnown=()=>B.filter(b=>parseHours(b.hours)).length;
const SHOW_OPEN_FILTER=5; // le filtre n'apparaît qu'avec assez de fiches aux horaires lisibles
function openPill(b){
  const s=openStatus(b); if(!s) return '';
  return `<span class="openpill ${s.open?(s.soon?'soon':'on'):'off'}">${s.open?'Ouvert':'Fermé'}${s.label?' · '+esc(s.label):''}</span>`;
}
function bizCard(b){
  const n=dealsCount(b.slug); const fav=S.favs.includes(b.slug);
  return `<article class="biz">
    
      <a class="cover cv cv-${b.cat}" href="#/entreprises/${b.slug}" aria-label="Voir ${esc(b.name)}"></a>
      <div class="body">
        ${logo(b,'md')}
        <div class="biz-title"><h3><a href="#/entreprises/${b.slug}">${esc(b.name)}</a></h3><button type="button" class="fav" data-fav="${b.slug}" aria-pressed="${fav}" aria-label="${fav?'Retirer':'Ajouter'} ${esc(b.name)} ${fav?'des':'aux'} favoris"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9Z"/></svg></button></div>
        <p class="u4 muted">${esc(catBy(b.cat).name)}</p>${openPill(b)}
        <div class="row"><span class="count ${n?'':'none'}">${n?n+' bon'+(n>1?'s':'')+' plan'+(n>1?'s':'')+' disponible'+(n>1?'s':''):'Aucun bon plan pour le moment'}</span></div>
      </div>

    
  </article>`;
}

function catCard(c){
  const n=B.filter(b=>b.cat===c.slug).length;
  return `<a class="cat" href="#/entreprises?cat=${c.slug}"><span class="ic">${ic(c.icon)}</span><strong>${c.name}</strong><small>${n?n+' entreprise'+(n>1?'s':''):'Bientôt'}</small></a>`;
}

const empty = (title,text,btn='') => `<div class="empty"><strong>${title}</strong><p>${text}</p>${btn}</div>`;

/* ---------- Pages ---------- */
const PALM_SMALL = `<svg viewBox="0 0 200 220" fill="currentColor" aria-hidden="true"><path d="M104 216c4-50 6-96-4-142" stroke="currentColor" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M100 74c-30-30-70-32-96-12 34-6 64 2 96 16z"/><path d="M100 74c20-38 58-52 96-40-34 2-66 18-96 42z"/><path d="M100 74c-40-8-70 10-84 40 26-22 54-30 84-36z"/><path d="M100 74c38-6 72 12 86 44-26-22-56-32-86-40z"/><path d="M100 74c-6-34 6-62 30-74-14 24-20 48-26 76z"/></svg>`;
const FLOWER = `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${[0,72,144,216,288].map(r=>`<ellipse cx="50" cy="26" rx="15" ry="24" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="9" fill="#FFE27A"/></svg>`;
const SCENE = `<svg class="scene" viewBox="0 0 400 380" aria-hidden="true">
  <g class="sunc"><circle cx="250" cy="200" r="120" fill="#FFE27A" opacity=".35"/><circle cx="250" cy="200" r="84" fill="#FFD04F"/></g>
  <path d="M20 380c16-40 40-66 80-70 40-3 60 16 96 14s50-30 92-30 70 26 100 40 40 30 50 46z" fill="#3B8F2C"/>
  <path d="M40 346c30-18 70-20 110-8M230 318c30-6 60 2 84 18" stroke="#5DB33A" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="palm">
    <path d="M150 380C158 320 170 250 205 168" stroke="#7A4A25" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M152 350l14 3M156 320l15 4M162 290l15 4M170 260l15 5M180 232l14 5M191 204l13 5" stroke="#5E3618" stroke-width="3"/>
    <g fill="#2F7D32">
      <path d="M205 168c26-34 72-42 110-20-44-8-78 2-110 22z"/>
      <path d="M205 168c34-8 72 8 88 44-26-26-56-38-88-42z" fill="#3B8F2C"/>
      <path d="M205 168c-10-36 6-70 36-86-16 28-24 54-34 88z" fill="#3B8F2C"/>
      <path d="M205 168c-32-26-76-24-104 4 40-14 72-12 104-2z"/>
      <path d="M205 168c-38-2-66 22-74 58 20-30 44-46 74-56z" fill="#3B8F2C"/>
    </g>
    <circle cx="200" cy="176" r="7" fill="#6B3F1D"/><circle cx="212" cy="178" r="7" fill="#7A4A25"/>
  </g>
</svg>`;;

/* ---------- Accueil : « Ça chauffe en ce moment » ---------- */
// Les 3 premiers en coupon complet (2 seulement sur mobile : le 3e passe alors en ligne compacte), les suivants en lignes compactes.
const HOT_BIG=3, HOT_SMALL=4;
const hotCopyBtn=c=>c.offre&&!offerInShop(c)&&c.link?`<a class="btn btn-primary btn-sm" href="${esc(c.link)}" target="_blank" rel="noopener" data-track="site" data-trackbiz="${c.biz}">${ic('ext')}Voir</a>`:c.store||c.offre?`<button class="btn btn-primary btn-sm" data-caisse="${esc(c.id)}" data-copybiz="${c.biz}">${ic('store')}En caisse</button>`:`<button class="btn btn-primary btn-sm" data-copy="${esc(c.code)}" data-copybiz="${c.biz}" data-copyid="${esc(c.id)}">${ic('copy')}Copier</button>`;
function hotRow(c,rank,cls=''){
  const b=bizBy(c.biz), lv=heatLevel(c.heat);
  return `<li class="prow${cls}"><a class="pmain" href="#/bon-plan/${encodeURIComponent(c.id)}"><span class="rk rk${rank}">${rank}</span>${logo(b)}<span class="grow"><strong>${esc(b.name)}</strong><small>${esc(c.deal)}${c.store?' · en magasin':c.offre?' · sans code':''}</small></span></a><span class="pheat ${lv.k}" title="${c.moro} Moro, ${c.maji} Maji">${lv.k==='volcan'?'🌋':'🔥'} ${c.heat}</span>${hotCopyBtn(c)}</li>`;
}
const hotMore=`<a class="btn btn-sun hotmore" href="#/tendances">🔥 Voir toutes les tendances</a>`;
const MEDALS=['🥇','🥈','🥉'];
function hotBlock(hot){
  if(!hot.length) return `<div class="u5">${empty('Aucun bon plan ne chauffe encore','Donnez du Moro 🔥 à vos bons plans préférés pour les faire monter ici.','<a class="btn btn-sun" href="#/codes">Voir les bons plans</a>')}</div>`;
  const big=hot.slice(0,HOT_BIG), small=hot.slice(HOT_BIG-1);
  return `<div class="hottop3">${big.map((c,i)=>`<div class="hotbig${i===HOT_BIG-1?' desk-only':''}"><span class="toprank">${MEDALS[i]} N°${i+1}${c.heat>=VOLCAN?' · 🌋 Volcan':''}</span>${coupon(c)}</div>`).join('')}</div>
    ${small.length?`<ol class="podium u10">${small.map((c,i)=>hotRow(c,i+HOT_BIG,i===0&&big.length===HOT_BIG?' mob-only':'')).join('')}</ol>`:''}${hotMore}`;
}
function pageHome(){
  const act=activeCodes();
  const hot=act.filter(c=>c.heat>0).sort((a,b)=>b.heat-a.heat||hotScore(b)-hotScore(a)).slice(0,HOT_BIG+HOT_SMALL);
  const news=[...act].sort((a,b)=>b.added-a.added).slice(0,6);
  const popular=[...B].map(b=>({b,score:codesOf(b.slug).reduce((s,c)=>s+c.up,0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,6).map(x=>x.b);
  const discover=B.filter(b=>!popular.includes(b)).slice(0,6);
  return `
  <section class="hero">
    <div class="wrap">
      <div>
        <h1>Les bons plans de Mayotte, réunis au même endroit</h1>
        <p class="lead">Découvrez les entreprises locales, leurs offres et leurs codes promo.</p>
        <form class="search" role="search" data-search>
          ${ic('search')}
          <label class="sr" for="q">Rechercher</label>
          <input id="q" name="q" type="search" placeholder="Une entreprise ou un bon plan" autocomplete="off">
          <button class="btn btn-primary" type="submit" aria-label="Rechercher">${ic('search')}<span class="lbl">Rechercher</span></button>
        </form>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="#/codes">Découvrir les bons plans</a>
        </div>
        <div class="hero-stats">
          <a class="hstat" href="#/codes"><b>${act.length}</b> ${act.length>1?'bons plans en cours':'bon plan en cours'}</a>
          <a class="hstat" href="#/entreprises"><b>${B.length}</b> entreprises</a>
          ${activeConcours().length?`<a class="hstat cc" href="#/concours">🎉 <b>${activeConcours().length}</b> concours</a>`:''}
        </div>
      </div>
      ${SCENE}
    </div>
    <span class="u0 sea-mobile-palm">${PALM_SMALL}</span>
  </section>
  <svg class="sea" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24C180 4 360 4 540 18s360 28 540 16 270-26 360-18v54H0z" fill="#1FB5C9"/><path d="M0 40c200-18 400-14 600 0s420 18 600 4 190-12 240-8v34H0z" fill="#1597D6" opacity=".55"/><path d="M0 52C240 36 480 38 720 50s480 12 720-2v22H0z" fill="var(--bg)"/></svg>

  ${(()=>{ const n=me()?alertDeals(true).length:0; const tb=tfBanner(); return n||tb?`<section class="block homeflash"><div class="wrap stack">
    ${n?`<a class="tfband alertband" href="#/alertes"><span class="tfemo">🔔</span><span class="grow"><strong>${n} nouveau${n>1?'x':''} bon${n>1?'s':''} plan${n>1?'s':''} pour vos alertes</strong><small>Ils correspondent à ce que vous suivez.</small></span>${ic('left','class="flip"')}</a>`:''}${tb}
  </div></section>`:''; })()}
  <section class="block shortcuts"><div class="wrap">
    <div class="shortrail" role="list">
      <a class="short" role="listitem" href="#/concours"><span class="ico" style="background:#FDE6E0">🎉</span><strong>Concours</strong><small>${activeConcours().length?plural(activeConcours().length,'concours en cours','concours en cours'):'Instagram, Facebook, TikTok'}</small></a>
      <a class="short" role="listitem" href="#/prix"><span class="ico" style="background:var(--vert-50)">💰</span><strong>Prix à Mayotte</strong><small>Le moins cher, magasin par magasin</small></a>
      <a class="short" role="listitem" href="#/catalogues"><span class="ico" style="background:var(--soleil-50)">📖</span><strong>Catalogues</strong><small>${activeCatalogues().length?plural(activeCatalogues().length,'catalogue en cours','catalogues en cours'):'Promos et arrivages'}</small></a>
      <a class="short" role="listitem" href="#/evenements"><span class="ico" style="background:#EDE6F7">📅</span><strong>Événements</strong><small>${upcomingEvents().length?plural(upcomingEvents().length,'événement à venir','événements à venir'):'Ce qui se passe sur l’île'}</small></a>
      <a class="short" role="listitem" href="#/demandes"><span class="ico" style="background:var(--lagon-50)">🙋</span><strong>Demandes</strong><small>Un code ou un achat ? Demandez</small></a>
      <a class="short" role="listitem" href="#/recompenses"><span class="ico" style="background:#DFF4F7">🎁</span><strong>Récompenses</strong><small>Les lots du mois</small></a>
    </div>
  </div></section>
  <section class="u18 block">
    <div class="wrap">
      <div class="head"><div><h2>Catégories</h2></div><a class="link" href="#/categories">Toutes les catégories</a></div>
      <div class="cats">${CATS.slice(0,7).map(catCard).join('')}<a class="cat more" href="#/categories"><span class="ic">${ic('grid')}</span><strong>Voir tout</strong><small>${CATS.length} catégories</small></a></div>
    </div>
  </section>

  <section class="block alt">
    <div class="wrap">
      <div class="head"><div><h2>🔥 Ça chauffe en ce moment</h2><p class="muted">Les bons plans qui récoltent le plus de Moro.</p></div><a class="link" href="#/tendances">Voir les tendances</a></div>
      ${hotBlock(hot)}
      <div class="band week u13">
        <div><h2><span aria-hidden="true">📲 </span>Les bons plans de la semaine</h2><p>Le meilleur de la semaine en un seul message : partagez-le dans vos groupes WhatsApp en un clic.</p></div>
        <a class="btn btn-wa" href="#/semaine">Voir le récap de la semaine</a>
      </div>
    </div>
  </section>
  ${homeConcours()}

  <section class="block">
    <div class="wrap commu">
      <a class="commucard" href="#/demandes"><span class="tfemo">🙋</span><strong>Un code ou un achat à faire ?</strong><small>${DEMANDES.filter(d=>d.status==='ouverte').length?DEMANDES.filter(d=>d.status==='ouverte').length+' demande(s) en cours. ':''}La communauté et les entreprises vous répondent.</small></a>
      <a class="commucard" href="#/recompenses"><span class="tfemo">🎁</span><strong>Récompenses du mois</strong><small>Les 3 meilleurs contributeurs gagnent des lots.</small></a>
      <a class="commucard" href="#/prix"><span class="tfemo">💰</span><strong>Prix à Mayotte</strong><small>Comparez les prix du riz, de l’huile, du gaz… magasin par magasin.</small></a>
      <a class="commucard" href="#/catalogues"><span class="tfemo">📖</span><strong>Catalogues & arrivages</strong><small>${activeCatalogues().length?activeCatalogues().length+' catalogue'+(activeCatalogues().length>1?'s':'')+' en cours. ':''}Les promos des magasins de l’île.</small></a>
    </div>
  </section>

  <section class="block">
    <div class="wrap">
      <div class="head"><div><h2>Nouveautés</h2><p class="muted">Les derniers bons plans ajoutés.</p></div><a class="link" href="#/codes?tri=nouveaux">Voir les nouveautés</a></div>
      <div class="rail">${news.map(c=>coupon(c)).join('')}</div>
    </div>
  </section>

  ${upcomingEvents().length?`<section class="block alt">
    <div class="wrap">
      <div class="head"><div><h2>Prochains événements à Mayotte</h2><p class="muted">Marchés, soldes, fêtes et animations près de chez vous.</p></div><a class="link" href="#/evenements">Tous les événements</a></div>
      <div class="events">${upcomingEvents().slice(0,3).map(eventCard).join('')}</div>
    </div>
  </section>`:''}

  <section class="block">
    <div class="wrap">
      <div class="head"><div><h2>Explorez Mayotte commune par commune</h2><p class="muted">Touchez une commune pour voir ses entreprises.</p></div><a class="link" href="#/carte">Carte des magasins</a></div>
      ${(mapSel='',mapWidget())}
    </div>
  </section>

  <section class="block alt">
    <div class="wrap">
      <div class="head"><div><h2>Entreprises populaires</h2><p class="muted">Celles dont les codes fonctionnent le mieux.</p></div></div>
      <div class="bizgrid">${popular.map(bizCard).join('')}</div>
    </div>
  </section>

  <section class="block">
    <div class="wrap">
      <div class="head"><div><h2>Découvrez les entreprises de Mayotte</h2></div><a class="link" href="#/entreprises">Toutes les entreprises</a></div>
      <div class="bizgrid">${discover.map(bizCard).join('')}</div>
    </div>
  </section>

  <section class="u19 block">
    <div class="wrap stack">
      <div class="band community">
        <span class="u2 deco">${FLOWER}</span>
        <div><h2>Vous connaissez un bon plan ?</h2><p>Partagez-le avec la communauté Bonszahé : il est publié tout de suite, avec votre pseudo. Gagnez des points et des badges à chaque code qui fonctionne.</p></div>
        <div class="u24 bandbtns"><button class="btn btn-primary" data-propose="">${ic('plus')}Proposer un code promo</button>${ccAddBtn('btn btn-ghost')}<a class="btn btn-ghost" href="#/classement">${ic('badge')}Voir le classement</a></div>
      </div>
      <div class="band pro">
        <span class="u1 deco">${PALM_SMALL}</span>
        <div><h2>Vous êtes une entreprise ?</h2><p>Revendiquez votre fiche : publiez vos offres officielles et suivez combien de personnes voient votre page et copient vos codes.</p></div>
        <button class="btn btn-sun" data-claim="">${ic('store')}Ajouter ou revendiquer mon entreprise</button>
      </div>
      <div class="band idea">
        <div><h2><span aria-hidden="true">💡 </span>Votre avis fait grandir Bonszahé</h2><p>Une fonctionnalité qui vous manque, une idée pour trouver encore plus de bons plans, un souci sur le site ? Dites-le-nous : nous lisons chaque message avec attention.</p></div>
        <button class="btn btn-ghost" data-suggest="">${ic('plus')}Donner mon avis</button>
      </div>
    </div>
  </section>`;
}

const selOpts=(list,cur)=>list.map(([v,l])=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(l)}</option>`).join('');
const communeOpts=slugs=>[['','Toutes les communes'],...COMMUNES.filter(c=>slugs.has(c.slug)).sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(c=>[c.slug,c.name])];
let dirState={q:'',cat:'',com:'',sort:'az',deals:false};
function pageDirectory(params){
  dirState={q:params.get('q')||'',cat:params.get('cat')||'',com:params.get('c')||'',sort:params.get('tri')==='codes'?'codes':'az',deals:params.get('bonsplans')==='1',open:params.get('ouvert')==='1'};
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>${dirState.cat&&catBy(dirState.cat)?esc(catBy(dirState.cat).name)+' à Mayotte':dirState.com&&comBy(dirState.com)?'Entreprises à '+esc(comBy(dirState.com).name):'Entreprises de Mayotte'}</h1><p class="muted">${dirState.cat||dirState.com?'Leurs codes promo, offres en magasin et coordonnées.':'Toutes les entreprises référencées sur Bonszahé.'}</p></div>
    <div class="toolbar">
      <label class="field">${ic('search')}<span class="sr">Rechercher une entreprise</span><input id="dirQ" type="search" placeholder="Nom, activité…" value="${esc(dirState.q)}"></label>
      <div class="filters">
        <label class="sel"><span>Commune</span><select id="dirCom">${selOpts(communeOpts(new Set(B.map(b=>b.commune))),dirState.com)}</select></label>
        <label class="sel"><span>Trier par</span><select id="dirSort">${selOpts([['az','Nom (A → Z)'],['codes','Plus de bons plans']],dirState.sort)}</select></label>
        <label class="check"><input type="checkbox" id="dirDeals"${dirState.deals?' checked':''}> Avec bons plans en cours</label>
        ${hoursKnown()>=SHOW_OPEN_FILTER?`<label class="check"><input type="checkbox" id="dirOpen"${dirState.open?' checked':''}> Ouvert maintenant</label>`:''}
        <button class="btn btn-ghost btn-sm" id="dirReset" type="button">Réinitialiser</button>
      </div>
      <div class="chips" role="group" aria-label="Filtrer par catégorie">
        <button class="chip" data-dircat="" aria-pressed="${!dirState.cat}">Toutes</button>
        ${CATS.map(c=>`<button class="chip" data-dircat="${c.slug}" aria-pressed="${dirState.cat===c.slug}">${c.name}</button>`).join('')}
      </div>
    </div>
    <p class="results" id="dirCount" aria-live="polite"></p>
    <div class="bizgrid compact" id="dirList"></div>
    <div class="u7"></div>
  </div>`;
}
function drawDirectory(){
  const q=norm(dirState.q);
  const list=B.filter(b=>(!dirState.cat||b.cat===dirState.cat)&&(!dirState.com||b.commune===dirState.com)&&(!dirState.deals||dealsCount(b.slug))&&(!dirState.open||isOpenNow(b))&&(!q||norm(b.name+' '+b.desc+' '+catBy(b.cat).name).includes(q)));
  if(dirState.sort==='codes') list.sort((a,z)=>dealsCount(z.slug)-dealsCount(a.slug)||a.name.localeCompare(z.name,'fr'));
  const active=dirState.cat||dirState.com||dirState.deals||dirState.open||q||dirState.sort!=='az';
  document.getElementById('dirReset').hidden=!active;
  document.getElementById('dirCount').textContent=`${list.length} entreprise${list.length>1?'s':''}${dirState.com?' à '+comBy(dirState.com).name:''}`;
  const cat=catBy(dirState.cat); const only=cat&&!q&&!dirState.com&&!dirState.deals&&!dirState.open;
  document.getElementById('dirList').innerHTML=list.length?list.map(bizCard).join(''):
    `<div class="u5">${empty(only?`Aucune entreprise ${cat.name.toLowerCase()} pour l’instant`:'Aucune entreprise trouvée',only?'Cette catégorie attend ses premières entreprises. Vous en connaissez une ?':'Essayez un autre mot ou d’autres filtres.',`<button class="btn btn-primary" data-claim="">Ajouter une entreprise</button>`)}</div>`;
}

function pageBusiness(slug){
  const b=B.find(x=>x.slug===slug);
  if(!b) return notFound('Cette entreprise n’existe pas','Le lien est peut-être ancien. Retrouvez-la dans l’annuaire.','<a class="btn btn-primary" href="#/entreprises">Voir les entreprises</a>','#/entreprises');
  const codes=codesOf(slug).filter(c=>!c.offre).sort((a,b)=>b.verified-a.verified||b.up-a.up);
  const verified=codes.some(c=>c.verified);
  const offers=offersOf(slug);
  const fav=S.favs.includes(slug);
  const bizEvents=upcomingEvents().filter(e=>e.biz===slug);
  const similar=B.filter(x=>x.cat===b.cat&&x.slug!==slug).sort((a,z)=>dealsCount(z.slug)-dealsCount(a.slug)).slice(0,3);
  const cat=catBy(b.cat);
  return `<div class="wrap">
    ${backBtn('#/entreprises')}
    <div class="bcover cv cv-${b.cat}" role="img" aria-label="Couverture ${esc(b.name)}"></div>
    <div class="bhead">
      ${logo(b,'lg')}
      <div class="bmain">
        <h1>${esc(b.name)} ${verified?`<span title="Entreprise avec codes vérifiés">${ic('badge','class="verif"')}</span>`:''}</h1>
        <p class="tagline muted">${esc(cat.name)}${b.sale?' &nbsp;|&nbsp; '+esc(SALES[b.sale]):''}</p>${openPill(b)}
        ${b.desc?`<p class="bdesc">${esc(b.desc)}</p>`:''}
      </div>
      <div class="bactions">
        ${b.web?`<a class="btn btn-primary" href="${esc(b.web)}" target="_blank" rel="noopener" data-track="site" data-trackbiz="${slug}">${ic('ext')}Visiter le site</a>`:''}
        ${b.phone?`<a class="btn btn-ghost" href="tel:${esc(b.phone.replace(/\s/g,''))}" data-track="appel" data-trackbiz="${slug}">${ic('call')}Appeler</a>`:''}
        ${b.email?`<a class="btn btn-ghost" href="mailto:${esc(b.email)}">${ic('mail')}Contacter</a>`:''}
        ${catalogsOf(slug).length?`<a class="btn btn-sun" href="${esc(catalogsOf(slug)[0].link)}" target="_blank" rel="noopener">📖 Voir le catalogue${isPdf(catalogsOf(slug)[0].link)?' (PDF)':''}</a>`:''}
        ${followBtn('entreprise',slug,'Suivre')}
        <a class="btn btn-wa" href="${waHref(`Découvrez ${b.name} et ses bons plans sur Bonszahé 👉 ${pageUrl('#/')}entreprises/${slug}`)}" target="_blank" rel="noopener">Partager</a>
        <button class="iconbtn" data-fav="${slug}" aria-pressed="${fav}" aria-label="${fav?'Retirer des':'Ajouter aux'} favoris">${ic('heart')}</button>
      </div>
    </div>
    <div class="contact">
      ${b.addr?`<div>${ic('pin')}<span>${esc(b.addr)}${isShop(b)?`<br><a class="link" href="#/carte?b=${b.slug}">Voir sur la carte des magasins</a>`:b.commune?`<br><a class="link" href="#/carte?c=${b.commune}">Voir les magasins de ${esc(comBy(b.commune).name)}</a>`:''}</span></div>`:`<div>${ic('pin')}<span class="muted">Adresse à compléter</span></div>`}
      ${b.web?`<a href="${esc(b.web)}" target="_blank" rel="noopener" data-track="site" data-trackbiz="${slug}">${ic('globe')}<span>${esc(b.web.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))}</span></a>`:''}
      ${b.phone?`<a href="tel:${esc(b.phone.replace(/\s/g,''))}" data-track="appel" data-trackbiz="${slug}">${ic('call')}<span>${esc(b.phone)}</span></a>`:`<div>${ic('call')}<span class="muted">Téléphone à compléter</span></div>`}
      ${b.hours?`<div>${ic('clock')}<span>${esc(b.hours)}</span></div>`:''}
      ${isShop(b)?`<div class="golinks">${goLinks(b)}</div>`:''}
    </div>

    <div class="bpage">
      <div class="stack">
        <div>
          <div class="head"><div><h2>Codes promo ${esc(b.name)}</h2><p class="muted">${codes.length?codes.length+' bon'+(codes.length>1?'s':'')+' plan'+(codes.length>1?'s':'')+' disponible'+(codes.length>1?'s':''):'Aucun code actif pour le moment'}</p></div></div>
          ${codes.length?`<div class="coupons">${codes.map(c=>coupon(c,{showBiz:false})).join('')}</div>`:
            empty('Pas encore de code pour '+esc(b.name),'Si vous en connaissez un, proposez-le : il apparaîtra ici immédiatement.',`<button class="btn btn-sun" data-propose="${slug}">${ic('plus')}Proposer un code promo</button>`)}
        </div>
        <div>
          <div class="head"><div><h2>Offres sans code ${esc(b.name)}</h2><p class="muted">${offers.length?plural(offers.length,'avantage','avantages')+' sans code à saisir':'Aucune offre sans code pour le moment'}</p></div></div>
          ${offers.length?`<div class="coupons">${offers.map(c=>coupon(c,{showBiz:false})).join('')}</div><div class="offmore"><button class="btn btn-sun" data-proposeoffer="${slug}">${ic('plus')}Proposer une offre</button></div>`:
            empty('Pas encore d’offre sans code pour '+esc(b.name),'Une remise en magasin, une offre de bienvenue, des soldes sans code ? Partagez-la : elle apparaîtra ici.',`<button class="btn btn-sun" data-proposeoffer="${slug}">${ic('plus')}Proposer une offre</button>`)}
        </div>
        ${catalogsOf(slug).length?`<div><div class="head"><h2>Catalogues & arrivages ${esc(b.name)}</h2><a class="link" href="#/catalogues">Tous les catalogues</a></div><div class="catalogs">${catalogsOf(slug).map(c=>catalogueCard(c,false)).join('')}</div></div>`:''}
        ${bizEvents.length?`<div><div class="head"><h2>Événements ${esc(b.name)}</h2></div><div class="events">${bizEvents.map(eventCard).join('')}</div></div>`:''}
        <div class="card">
          <h3>À propos de ${esc(b.name)}</h3>
          <p>${esc(b.desc)}</p>
        </div>
        ${similar.length?`<div><div class="head"><h2>Vous aimerez aussi</h2></div><div class="bizgrid">${similar.map(bizCard).join('')}</div></div>`:''}
      </div>
      <aside class="aside">
        <div class="card proposebig">
          <h3>Vous connaissez un autre code ${esc(b.name)} ?</h3>
          <p>Partagez-le avec la communauté.</p>
          <button class="u24 btn btn-sun" data-propose="${slug}">${ic('plus')}Proposer un code promo</button>
          <button class="btn btn-ghost offside" data-proposeoffer="${slug}">${ic('plus')}Proposer une offre sans code</button>
        </div>
        ${me()&&b.owners.includes(me().id)?`<div class="card">
          <h3>Vous gérez cette fiche</h3>
          <p class="muted">Mettez à jour vos informations, annoncez un événement et suivez vos statistiques.</p>
          <div class="bandbtns"><button class="btn btn-ghost btn-sm" data-editbiz="${slug}">Modifier ma fiche</button><button class="btn btn-ghost btn-sm" data-proevent="${slug}">Annoncer un événement</button><button class="btn btn-ghost btn-sm" data-procatalog="${slug}">Proposer un catalogue</button><a class="btn btn-ghost btn-sm" href="#/profil">Mes statistiques</a></div>
        </div>`:`<div class="card">
          <h3>Vous êtes le propriétaire ?</h3>
          <p class="muted">Revendiquez la fiche pour publier vos offres officielles et suivre vos statistiques : vues de la page, codes copiés, clics.</p>
          <button class="u23 btn btn-ghost" data-claim="${slug}">Revendiquer cette entreprise</button>
        </div>`}
      </aside>
    </div>
    <div class="u7"></div>
  </div>
  <button class="btn btn-sun fab" data-propose="${slug}">${ic('plus')}Proposer un code</button>`;
}

const CODE_SORTS=[['tendance','Tendance'],['chauds','Les plus chauds 🔥'],['nouveaux','Nouveautés'],['expire','Expire bientôt'],['fiables','Les plus confirmés']];
let codeState={q:'',cat:'',com:'',type:'',sort:'tendance',verified:false};
function pageCodes(params){
  const f=params.get('f')||'';
  codeState={q:params.get('q')||'',cat:params.get('cat')||'',com:params.get('c')||'',type:['code','magasin','offre'].includes(params.get('type'))?params.get('type'):'',
    sort:f==='new'?'nouveaux':f==='soon'?'expire':CODE_SORTS.some(x=>x[0]===params.get('tri'))?params.get('tri'):'tendance',verified:f==='verified'};
  const act=activeCodes();
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>Codes promo et offres</h1><p class="muted">Tous les bons plans valables aujourd'hui à Mayotte. Les offres expirées disparaissent automatiquement.</p></div>
    <div class="chips typechips" role="group" aria-label="Type de bon plan">
      ${[['','Tous'],['code','Codes promo'],['magasin','En magasin'],['offre','Sans code']].map(([v,l])=>`<button class="chip" data-codetype="${v}" aria-pressed="${codeState.type===v}">${l}</button>`).join('')}
    </div>
    <div class="toolbar">
      <label class="field">${ic('search')}<span class="sr">Rechercher un code</span><input id="codeQ" type="search" placeholder="Entreprise, réduction, livraison…" value="${esc(codeState.q)}"></label>
      <div class="filters">
        <label class="sel"><span>Trier par</span><select id="codeSort">${selOpts(CODE_SORTS,codeState.sort)}</select></label>
        <label class="sel"><span>Commune</span><select id="codeCom">${selOpts(communeOpts(new Set(act.map(c=>bizBy(c.biz).commune))),codeState.com)}</select></label>
        <label class="check"><input type="checkbox" id="codeVer"${codeState.verified?' checked':''}> Vérifiés uniquement</label>
        <button class="btn btn-ghost btn-sm" id="codeReset" type="button">Réinitialiser</button>
      </div>
      <div class="chips" role="group" aria-label="Filtrer par catégorie">
        <button class="chip" data-codecat="" aria-pressed="${!codeState.cat}">Toutes</button>
        ${CATS.filter(c=>act.some(x=>bizBy(x.biz).cat===c.slug)).map(c=>`<button class="chip" data-codecat="${c.slug}" aria-pressed="${codeState.cat===c.slug}">${c.name}</button>`).join('')}
      </div>
    </div>
    <p class="results" id="codeCount" aria-live="polite"></p>
    <div class="coupons" id="codeList"></div>
    <div class="u7"></div>
  </div>`;
}
function drawCodes(){
  const q=norm(codeState.q);
  let list=activeCodes().filter(c=>{
    const b=bizBy(c.biz);
    if(codeState.cat&&b.cat!==codeState.cat) return false;
    if(codeState.com&&b.commune!==codeState.com) return false;
    if(codeState.type==='magasin'&&!c.store) return false;
    if(codeState.type==='code'&&!c.code) return false;
    if(codeState.type==='offre'&&!c.offre) return false;
    if(codeState.verified&&!c.verified) return false;
    if(q&&!norm(b.name+' '+c.deal+' '+c.detail+' '+c.code).includes(q)) return false;
    return true;
  });
  const by={tendance:(a,z)=>hotScore(z)-hotScore(a),chauds:(a,z)=>z.heat-a.heat||z.moro-a.moro,nouveaux:(a,z)=>z.addedAt-a.addedAt,expire:(a,z)=>a.exp-z.exp,fiables:(a,z)=>(z.up-z.down)-(a.up-a.down)||z.up-a.up};
  list.sort(by[codeState.sort]||by.tendance);
  const active=codeState.cat||codeState.com||codeState.type||codeState.verified||q||codeState.sort!=='tendance';
  document.getElementById('codeReset').hidden=!active;
  const what=codeState.type==='offre'?['offre sans code','offres sans code']:codeState.type==='magasin'?['offre','offres']:codeState.type==='code'?['code','codes']:['bon plan','bons plans'];
  document.getElementById('codeCount').textContent=`${list.length} ${list.length>1?what[1]:what[0]}${codeState.com?' à '+comBy(codeState.com).name:''}`;
  document.getElementById('codeList').innerHTML=list.length?list.map(c=>coupon(c)).join(''):
    `<div class="u5">${empty('Aucun bon plan ne correspond','Changez de filtre ou proposez un code que vous connaissez.',`<button class="btn btn-sun" data-propose="">${ic('plus')}Proposer un code promo</button>`)}</div>`;
}

/* ---------- Pages À propos, Contact, Mentions légales, Confidentialité ---------- */
// Les éléments entre [crochets] sont à compléter par l'éditeur du site.
const EDITEUR={nom:'Haybati HARDALI',statut:'',adresse:'',siret:'841 974 488 00014',directeur:'Haybati HARDALI'};
const legalPage=(title,body)=>`<div class="wrap legal">${backBtn('#/')}<div class="pagehead"><h1>${title}</h1></div><div class="card prose">${body}</div><div class="u8"></div></div>`;
const waHref=text=>'https://wa.me/?text='+encodeURIComponent(text);
function pageAbout(){
  return legalPage('À propos de Bonszahé',`
    <p><strong>Bonszahé</strong> réunit les bons plans de Mayotte au même endroit : codes promo, offres en magasin et événements des entreprises de l’île.</p>
    <h2>Une communauté qui partage</h2>
    <p>Les bons plans sont partagés par les habitants eux-mêmes. Chacun peut proposer un code ou une offre en magasin : il est publié tout de suite, avec son pseudo.</p>
    <p>La communauté fait le tri : donnez du <strong>Moro 🔥</strong> aux bons plans qui valent le coup et du <strong>Maji 💧</strong> à ceux qui déçoivent, dites si un code marche encore, commentez et partagez. Les meilleurs contributeurs gagnent des points et des badges.</p>
    <h2>Pour les entreprises</h2>
    <p>Les entreprises de Mayotte peuvent revendiquer leur fiche pour publier leurs offres officielles, placer leur magasin sur la carte, répondre aux clients et suivre leurs statistiques (vues, codes copiés, clics, appels, itinéraires).</p>
    <p><a class="btn btn-primary" href="#/contact">Nous écrire</a></p>`);
}
function pageContact(){
  const u=me();
  return legalPage('Contact',`
    <p>Une question, un problème, une entreprise à ajouter ? Écrivez-nous, nous répondons par e-mail.</p>
    <p>Vous pouvez aussi nous écrire directement à <a class="link" href="mailto:contact@bonszahe.com">contact@bonszahe.com</a>.</p>
    <p>Suivez-nous aussi sur <a class="link" href="https://www.facebook.com/share/1A9v8WGbjW/" target="_blank" rel="noopener">Facebook</a>, <a class="link" href="https://www.instagram.com/bonszahe" target="_blank" rel="noopener">Instagram</a> et <a class="link" href="https://www.tiktok.com/@bonszahe3" target="_blank" rel="noopener">TikTok</a>.</p>
    <form class="form" id="contactForm">
      <div class="two"><label>Nom<input name="nom" required maxlength="80" autocomplete="name" value="${u?esc(u.name):''}"></label><label>E-mail<input name="email" type="email" required maxlength="120" autocomplete="email" value="${u?esc(u.email):''}"></label></div>
      <label>Sujet<select name="sujet">${['Question','Signaler un problème','Entreprise / partenariat','Supprimer mon compte','Autre'].map(x=>`<option>${x}</option>`).join('')}</select></label>
      <label>Message<textarea name="message" required maxlength="2000" rows="5"></textarea></label>
      <p class="note">Vos informations servent uniquement à vous répondre. Voir la <a class="link" href="#/confidentialite">politique de confidentialité</a>.</p>
      <button class="btn btn-primary" type="submit">Envoyer</button>
    </form>`);
}
function pageMentions(){
  return legalPage('Mentions légales',`
    <h2>Éditeur du site</h2>
    <p>Bonszahé est édité par ${EDITEUR.nom}${EDITEUR.statut?', '+EDITEUR.statut:''}.<br>${EDITEUR.adresse?'Adresse : '+EDITEUR.adresse+'<br>':''}SIRET : ${EDITEUR.siret}<br>Contact : <a class="link" href="mailto:contact@bonszahe.com">contact@bonszahe.com</a> ou via la <a class="link" href="#/contact">page Contact</a>.</p>
    <p>Directeur de la publication : ${EDITEUR.directeur}.</p>
    <h2>Hébergement</h2>
    <p>Le site bonszahe.com est hébergé par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis (www.cloudflare.com).</p>
    <p>Les données du site (fiches, codes, comptes membres) sont hébergées par Wix.com Ltd., 40 Namal Tel Aviv St., Tel Aviv 6350671, Israël (www.wix.com).</p>
    <h2>Contenus publiés par les membres</h2>
    <p>Les codes promo, offres, votes et commentaires sont publiés par les membres de la communauté, sous leur responsabilité. Bonszahé ne garantit pas que chaque code fonctionne : la communauté indique s’il marche encore et les codes signalés sont masqués. Tout contenu illicite ou inapproprié peut être signalé (bouton « Signaler » ou page Contact) ; il est alors retiré.</p>
    <h2>Entreprises citées</h2>
    <p>Les noms, marques et logos des entreprises appartiennent à leurs propriétaires respectifs. Une entreprise peut demander la modification ou le retrait de sa fiche via la page Contact.</p>
    <h2>Propriété intellectuelle</h2>
    <p>La présentation du site, son logo et ses textes sont la propriété de l’éditeur. Toute reproduction sans autorisation est interdite.</p>
    <h2>Liens externes</h2>
    <p>Le site contient des liens vers les sites des entreprises. Bonszahé n’est pas responsable de leur contenu.</p>`);
}
function pagePrivacy(){
  return legalPage('Politique de confidentialité',`
    <p>Cette page explique quelles données Bonszahé collecte, pourquoi, et comment exercer vos droits (Règlement général sur la protection des données, RGPD).</p>
    <h2>Responsable du traitement</h2>
    <p>${EDITEUR.nom}${EDITEUR.adresse?', '+EDITEUR.adresse:''}. Contact : <a class="link" href="mailto:contact@bonszahe.com">contact@bonszahe.com</a> ou <a class="link" href="#/contact">page Contact</a>.</p>
    <h2>Données collectées</h2>
    <ul>
      <li><strong>Compte membre</strong> : e-mail et pseudo. Le mot de passe est géré par Wix et n’est jamais accessible à Bonszahé.</li>
      <li><strong>Contributions</strong> : codes et offres proposés, votes (Moro/Maji, « le code marche »), commentaires, « j’aime » et signalements. Votre pseudo est affiché publiquement avec vos contributions.</li>
      <li><strong>Demandes des entreprises</strong> : nom du contact, téléphone, e-mail, numéro SIRET et entreprise concernée.</li>
      <li><strong>Messages de contact</strong> : nom, e-mail et message.</li>
      <li><strong>Statistiques pour les entreprises</strong> : nombre de vues des fiches, de codes copiés, de clics et d’appels. Ces mesures ne sont pas reliées à votre identité.</li>
      <li><strong>Mesure d’audience</strong> : une visite par jour est comptée, avec la page d’arrivée, le site d’origine (Google, Facebook…) et le type d’appareil (mobile ou ordinateur). Votre navigateur garde seulement la date de votre dernière visite ; rien n’est relié à votre identité. Le site utilise aussi Cloudflare Web Analytics, un outil de statistiques sans cookie.</li>
      <li><strong>Recherches sans bon plan</strong> : quand une recherche ne trouve aucun bon plan, le mot recherché est enregistré avec un identifiant aléatoire propre à votre navigateur (jamais votre compte ni votre adresse). Les entreprises n’en voient que des tendances regroupées, à partir de 3 personnes différentes.</li>
      <li><strong>Stockage dans votre navigateur</strong> : vos favoris et votre session de connexion. Aucun cookie publicitaire n’est utilisé.</li>
      <li><strong>Localisation</strong> : seulement si vous touchez « Autour de moi » (ou, pour une entreprise, « utiliser ma position »). Elle sert dans votre navigateur à calculer les distances : elle n’est ni envoyée à Bonszahé ni enregistrée.</li>
    </ul>
    <h2>Pourquoi</h2>
    <p>Pour faire fonctionner le site (compte, publication des bons plans, points et badges), vérifier les entreprises, répondre à vos messages et fournir des statistiques aux entreprises. Base légale : l’exécution du service que vous utilisez et notre intérêt légitime à le sécuriser.</p>
    <h2>Prestataires</h2>
    <ul>
      <li><strong>Wix</strong> : hébergement du site, comptes membres et base de données.</li>
      <li><strong>Google reCAPTCHA</strong> : protection de l’inscription et de la connexion contre les robots. Les <a class="link" href="https://policies.google.com/privacy" target="_blank" rel="noopener">règles de confidentialité</a> et les <a class="link" href="https://policies.google.com/terms" target="_blank" rel="noopener">conditions d’utilisation</a> de Google s’appliquent.</li>
      <li><strong>Google Fonts</strong> : affichage des polices de caractères.</li>
      <li><strong>OpenStreetMap</strong> (fonds de carte) et <strong>cdnjs / Cloudflare</strong> (outil d’affichage de la carte) : votre navigateur les contacte pour afficher la carte des magasins.</li>
    </ul>
    <h2>Durée de conservation</h2>
    <p>Les données du compte et les contributions sont conservées tant que le compte existe. Les demandes des entreprises et les messages de contact sont conservés 3 ans au plus.</p>
    <h2>Vos droits</h2>
    <p>Vous pouvez accéder à vos données, les corriger, demander leur suppression (y compris la suppression de votre compte) ou vous opposer à leur traitement : écrivez-nous via la <a class="link" href="#/contact">page Contact</a> (sujet « Supprimer mon compte » pour une suppression). Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).</p>`);
}
// Affichage en caisse d'une offre en magasin
function caisseDialog(id){
  const c=allCodes().find(x=>x.id===id); if(!c) return;
  const b=bizBy(c.biz);
  openDialog(`<header><div><h2 id="dlgTitle">Offre en magasin</h2><p class="u14 note">Montrez cet écran en caisse.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <div class="caisse">
    <div class="bizline">${logo(b,'md')}<strong>${esc(b.name)}</strong></div>
    <div class="caisse-deal">${esc(c.deal)}</div>
    ${c.detail&&!c.offre?`<p>${esc(c.detail)}</p>`:''}
    ${c.cond?`<p class="muted">${esc(c.cond)}</p>`:''}
    <p class="caisse-meta">${c.noExp?'Sans date limite':'Valable jusqu’au '+fmt(c.exp)}${b.addr?'<br>'+esc(b.addr):''}</p>
    <p class="caisse-brand">Bon plan Bonszahé · ${fmt(new Date())}</p>
  </div>`);
}

/* ---------- Commentaires ---------- */
const MASK_AT=3; // signalements de membres différents avant masquage automatique
const ago=d=>{ const s=Math.max(0,(Date.now()-d)/1000);
  if(s<60) return 'à l’instant'; if(s<3600) return 'il y a '+Math.floor(s/60)+' min'; if(s<86400) return 'il y a '+Math.floor(s/3600)+' h';
  if(s<86400*7) return 'il y a '+Math.floor(s/86400)+' j'; return fmt(d); };
const commentsOf=codeId=>COMMENTS.filter(x=>x.code===codeId);
const likesOf=cid=>new Set(LIKES.filter(l=>l.comment===cid).map(l=>l.owner)).size;
const myLike=cid=>me()&&LIKES.find(l=>l.comment===cid&&l.owner===me().id);
const myReport=cid=>me()&&REPORTS.find(r=>r.comment===cid&&r.owner===me().id);
function isHidden(cm){
  const d=MODERATION[cm.id];
  if(d==='approuve') return false;
  if(d==='masque') return true;
  return new Set(REPORTS.filter(r=>r.comment===cm.id).map(r=>r.owner)).size>=MASK_AT;
}
const countComments=codeId=>commentsOf(codeId).filter(cm=>!isHidden(cm)).length;
let commentSort='anciens', replyTo='';
function commentItem(cm,c,isReply){
  const b=bizBy(c.biz)||{owners:[]}; const mine=me()&&cm.owner===me().id;
  // Sur une demande, toute entreprise qui répond est signalée par sa fiche.
  const proBiz=b.owners.includes(cm.owner)?b:String(c.id).startsWith('dm:')?B.find(x=>x.owners.includes(cm.owner)):null, pro=!!proBiz;
  const replies=isReply?[]:commentsOf(c.id).filter(r=>r.parent===cm.id).sort((a,z)=>a.at-z.at);
  const hidden=isHidden(cm); const n=likesOf(cm.id);
  const lvl=levelOf(statsFor(cm.owner).points).name;
  return `<li class="cm${isReply?' reply':''}" id="cm-${esc(cm.id)}">
    <div class="cmhead"><strong>${esc(cm.name||'Membre')}</strong>${pro?`<a class="pill ok" href="#/entreprises/${proBiz.slug}">${ic('store')}${proBiz===b?'Entreprise':esc(proBiz.name)}</a>`:`<small class="muted">${esc(lvl)}</small>`}<small class="muted">· ${ago(cm.at)}</small></div>
    ${hidden?`<p class="cmtext muted"><em>Commentaire masqué suite à des signalements.</em></p>`:`<p class="cmtext">${esc(cm.text)}</p>
    <div class="cmacts">
      <button class="cmbtn" data-like="${esc(cm.id)}" aria-pressed="${!!myLike(cm.id)}">👍 J’aime${n?' ('+n+')':''}</button>
      ${isReply?'':`<button class="cmbtn" data-reply="${esc(cm.id)}">${ic('left')}Répondre</button>`}
      ${mine?`<button class="cmbtn" data-delcomment="${esc(cm.id)}">Supprimer</button>`:`<button class="cmbtn" data-report="${esc(cm.id)}"${myReport(cm.id)?' disabled':''}>${myReport(cm.id)?'Signalé':'Signaler'}</button>`}
    </div>`}
    ${!isReply&&replyTo===cm.id?commentForm(c.id,cm.id):''}
    ${replies.length?`<ul class="cmlist">${replies.map(r=>commentItem(r,c,true)).join('')}</ul>`:''}
  </li>`;
}
function commentForm(codeId,parent=''){
  const dm=String(codeId).startsWith('dm:');
  if(!me()) return `<div class="cmform"><button class="btn btn-ghost" data-needlogin="${dm?'demande':'comment'}">${ic('plus')}Connectez-vous pour ${dm?'répondre':'commenter'}</button></div>`;
  return `<form class="cmform" data-commentform="${esc(codeId)}" data-parent="${esc(parent)}">
    <label class="sr" for="ta-${esc(parent||'new')}">${parent||dm?'Votre réponse':'Votre commentaire'}</label>
    <textarea id="ta-${esc(parent||'new')}" name="text" required maxlength="500" rows="${parent?2:3}" placeholder="${parent?'Votre réponse…':dm?'Votre réponse : un code, une astuce… (500 caractères max.)':'Votre commentaire… (500 caractères max.)'}"></textarea>
    <div class="cmformacts">${parent?`<button type="button" class="btn btn-ghost btn-sm" data-reply="">Annuler</button>`:''}<button class="btn btn-primary btn-sm" type="submit">${parent?'Répondre':'Publier'}</button></div>
  </form>`;
}
function commentsBlock(c){
  const top=commentsOf(c.id).filter(cm=>!cm.parent).sort((a,z)=>commentSort==='recents'?z.at-a.at:a.at-z.at);
  const n=countComments(c.id), dm=String(c.id).startsWith('dm:'), w=dm?'réponse':'commentaire';
  return `<section class="comments" id="comments">
    <div class="head"><h2>${n} ${w}${n>1?'s':''}</h2>
      <div class="seg" role="group" aria-label="Trier les commentaires"><button data-csort="anciens" aria-pressed="${commentSort==='anciens'}">Plus anciens</button><button data-csort="recents" aria-pressed="${commentSort==='recents'}">Plus récents</button></div></div>
    ${replyTo?'':commentForm(c.id)}
    ${top.length?`<ul class="cmlist">${top.map(cm=>commentItem(cm,c,false)).join('')}</ul>`:`<p class="muted">${dm?'Pas encore de réponse. Vous avez un code ou une astuce ? Partagez-la !':'Aucun commentaire pour l’instant. Donnez votre avis sur ce bon plan !'}</p>`}
  </section>`;
}
const dealUrl=c=>pageUrl('#/bon-plan/'+encodeURIComponent(c.id));
function pageDeal(id){
  const c=allCodes().find(x=>x.id===id);
  if(!c) return notFound('Ce bon plan n’existe plus','Il a peut-être expiré ou été retiré.','<a class="btn btn-primary" href="#/tendances">Voir les tendances</a>','#/tendances');
  const b=bizBy(c.biz);
  const msg=`${c.deal} chez ${b.name}${c.code?' avec le code '+c.code:c.offre?' (sans code)':' (en magasin)'} 👉 ${dealUrl(c)}`;
  const off=c.status!=='valide'||daysLeft(c)<0;
  return `<div class="wrap">
    ${backBtn('#/tendances')}
    <h1 class="pagetitle">${esc(c.deal)} chez ${esc(b.name)}</h1>
    <div class="dealpage">
      <div class="stack">
        ${c.status==='retire'?`<p class="authmsg">Ce code a été retiré par l’entreprise.</p>`:off?`<p class="authmsg">Ce bon plan a expiré ou n’est plus actif.</p>`:''}
        ${!off&&ownerOf(c.biz)?`<p class="authmsg">Vous gérez ${esc(b.name)} : ce code n’est plus valable ou contient une erreur ? <button class="linkbtn link" data-retire="${esc(c.id)}">Retirer ce code</button></p>`:''}
        <div class="coupons one">${coupon(c,{showBiz:true,noLink:true})}</div>
        <div class="share">
          <a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Partager sur WhatsApp</a>
          <button class="btn btn-ghost" data-copylink="${esc(dealUrl(c))}">${ic('copy')}Copier le lien</button>
        </div>
        ${commentsBlock(c)}
      </div>
      <aside class="aside"><div class="card">${logo(b,'md')}<h3>${esc(b.name)}</h3><p class="muted">${esc(b.desc)}</p><a class="btn btn-ghost btn-sm" href="#/entreprises/${b.slug}">Voir l’entreprise</a></div></aside>
    </div>
    <div class="u7"></div>
  </div>`;
}
async function toggleLike(cid){
  const l=myLike(cid);
  if(l){ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(l.id)}?dataCollectionId=JaimeCommentaires`); LIKES=LIKES.filter(x=>x.id!==l.id); return false; }
  const r=await sendToWix('JaimeCommentaires',{commentaire:cid});
  LIKES.push({id:r.dataItem&&r.dataItem.id,comment:cid,owner:me().id,at:new Date()}); return true;
}
function reportDialog(cid){
  openDialog(`<header><div><h2 id="dlgTitle">Signaler ce commentaire</h2><p class="u14 note">Au bout de ${MASK_AT} signalements, le commentaire est masqué automatiquement.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="reportForm" data-cid="${esc(cid)}">
    ${['Spam ou publicité','Insultes ou propos déplacés','Faux code ou arnaque','Autre'].map((m,i)=>`<label class="radio"><input type="radio" name="motif" value="${m}"${i===0?' checked':''}> ${m}</label>`).join('')}
    <button class="btn btn-primary" type="submit">Signaler</button>
  </form>`);
}

/* ---------- Tendances (Moro / Maji) ---------- */
function pageTrends(params){
  const f=params.get('f')||'tendance';
  const tabs=[['tendance','🔥 Tendance'],['chauds','🌋 Les + chauds'],['nouveautes','Nouveautés']];
  let list=activeCodes();
  if(f==='chauds') list.sort((a,b)=>b.heat-a.heat||b.addedAt-a.addedAt);
  else if(f==='nouveautes') list.sort((a,b)=>b.addedAt-a.addedAt);
  else list.sort((a,b)=>hotScore(b)-hotScore(a));
  const intro={tendance:'Les bons plans qui chauffent en ce moment : les Moro récents comptent le plus.',chauds:'Le classement des bons plans les plus chauds de Bonszahé.',nouveautes:'Les derniers bons plans partagés : donnez-leur du Moro 🔥 ou du Maji 💧.'}[f]||'';
  return `<div class="wrap">
    <div class="pagehead"><h1>Tendances</h1><p class="muted">Donnez du <strong>Moro 🔥</strong> aux bons plans qui valent le coup, du <strong>Maji 💧</strong> à ceux qui déçoivent. Au-delà de ${VOLCAN}, un bon plan devient <strong>Volcan 🌋</strong>.</p></div>
    <div class="toolbar"><div class="seg full" role="group" aria-label="Classement">${tabs.map(([k,l])=>`<a href="#/tendances?f=${k}" aria-pressed="${f===k}">${l}</a>`).join('')}</div></div>
    <p class="results">${esc(intro)}</p>
    <div class="u13">${list.length?`<div class="coupons">${list.map(c=>coupon(c)).join('')}</div>`:
      empty('Aucun bon plan pour le moment','Partagez le premier !',`<button class="btn btn-sun" data-propose="">${ic('plus')}Proposer un code promo</button>`)}</div>
    <p class="note u13"><a class="link" href="#/codes">Rechercher dans tous les codes promo</a> · <a class="link" href="#/demandes">Vous cherchez un code ? Demandez à la communauté</a></p>
    <div class="u8"></div>
  </div>`;
}

function pageCategories(){
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>Catégories</h1><p class="muted">Parcourez les entreprises de Mayotte par activité.</p></div>
    <div class="u13 cats">${CATS.map(catCard).join('')}</div>
    <div class="u8"></div>
  </div>`;
}

function pageSearch(params){
  const q=params.get('q')||'';
  const nq=norm(q);
  const sf=nq?smartFind(q):{biz:[],codes:[]};
  const biz=sf.biz, codes=sf.codes;
  if(nq&&!codes.length&&dataSource==='wix') logEmptySearch(q,biz);
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>Recherche</h1></div>
    <form class="u15 field" data-search>${ic('search')}<label class="sr" for="sq">Rechercher</label><input id="sq" name="q" type="search" placeholder="Une entreprise ou un bon plan" value="${esc(q)}" autocomplete="off"></form>
    ${!q?`<div class="cats">${CATS.map(catCard).join('')}</div>`:`
      ${codes.length?`<div class="head"><h2>Bons plans</h2></div><div class="coupons">${codes.map(c=>coupon(c)).join('')}</div><div class="u6"></div>`:''}
      ${biz.length?`<div class="head"><h2>Entreprises</h2></div><div class="bizgrid compact">${biz.map(bizCard).join('')}</div>`:''}
      ${!codes.length&&!biz.length?empty(`Aucun résultat pour « ${esc(q)} »`,'Vérifiez l’orthographe, ou demandez à la communauté.','<a class="btn btn-primary" href="#/demandes">Demander un bon plan</a>'):''}
      <div class="card u13 followcard"><p><strong>Être prévenu des prochains bons plans « ${esc(q)} » ?</strong></p>${followBtn('mot',q.slice(0,40),'Créer une alerte','btn btn-primary btn-sm')}</div>
    `}
    <div class="u8"></div>
  </div>`;
}

function pageFavs(){
  const list=S.favs.map(bizBy).filter(Boolean);
  return `<div class="wrap">
    <div class="pagehead"><h1>Mes favoris</h1><p class="muted">Retrouvez vite les entreprises que vous suivez.</p></div>
    <div class="u13">${list.length?`<div class="bizgrid">${list.map(bizCard).join('')}</div>`:
      empty('Aucun favori pour l’instant','Touchez le cœur sur une fiche entreprise pour la retrouver ici.','<a class="btn btn-primary" href="#/entreprises">Parcourir les entreprises</a>')}</div>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Points, niveaux et badges ---------- */
// Barème : 10 pts par code publié, 2 par Moro reçu, 1 par « fonctionne » reçu, 1 par avis donné, 1 par commentaire et par « j’aime » reçu, 15 par filleul actif.
// Règles anti-triche : voir RULES. Tout est recalculé à partir des données du CMS, donc les règles s'appliquent à tous les membres.
const LEVELS=[[0,'Nouveau membre'],[25,'Débrouillard'],[100,'Chasseur de bons plans'],[250,'Expert des bons plans'],[500,'Légende de l’île']];
const ADMIN_ID='3215661d-f239-4c1c-bcc1-e157a03af406';
const isAdmin=()=>!!me()&&me().id===ADMIN_ID;
const RULES={trustDays:7,perVoterMonth:5,likesPerComment:5,codesPerDay:3,codeWaitH:48,penalty:10,badDays:7,commentMin:20,votesPerDay:5,commentsPerDay:5,refPerMonth:5,prizeDays:30};
const DAY=864e5;
const textKey=s=>key(s).replace(/[^a-z0-9]+/g,'');
// Code retiré peu après sa publication, ou signalé comme ne fonctionnant pas : pénalité.
const badCode=c=>flagged(c)||(c.status==='retire'&&c.updatedAt-c.addedAt<RULES.badDays*DAY);
let PTS=null;
const ptsKey=()=>[CONCOURS.length,CONCOURS.filter(c=>c.status==='retire').length,CC_REPORTS.length,baseCodes.length,VOTES.length,MOROS.length,COMMENTS.length,LIKES.length,REPORTS.length,PARRAINAGES.length,RELEVES.length,CONFIRMS.length,Object.keys(PRICE_HIDDEN).join(),Object.keys(EXCLUS).join(),Object.values(MODERATION).join(),VOTES.map(v=>v.dir[0]).join(''),MOROS.map(v=>v.dir[2]).join('')].join('|');
function pointsEngine(){
  const k=ptsKey(); if(PTS&&PTS.k===k) return PTS;
  const now=Date.now(), codes=allCodes(), byId={};
  codes.forEach(c=>byId[c.id]=c);
  // Ancienneté : première activité du membre sur Bonszahé.
  const first={}; const seen=(id,at)=>{ if(id&&at&&(!first[id]||at<first[id])) first[id]=at; };
  codes.forEach(c=>seen(c.by,c.addedAt)); VOTES.forEach(v=>seen(v.owner,v.at)); MOROS.forEach(v=>seen(v.owner,v.at));
  COMMENTS.forEach(x=>seen(x.owner,x.at)); LIKES.forEach(x=>seen(x.owner,x.at)); REPORTS.forEach(x=>seen(x.owner,x.at)); PARRAINAGES.forEach(x=>seen(x.filleul,x.at)); RELEVES.forEach(x=>seen(x.owner,x.at)); CONFIRMS.forEach(x=>seen(x.owner,x.at));
  const trusted=(id,at)=>!!first[id]&&!EXCLUS[id]&&at-first[id]>=RULES.trustDays*DAY;
  const ev={}, pending={}, flags={};
  const add=(id,at,pts,kind)=>{ if(!id||EXCLUS[id]||!pts) return; (ev[id]||(ev[id]=[])).push({at,pts,k:kind}); };
  const flag=(id,txt)=>{ if(id&&!EXCLUS[id]) (flags[id]||(flags[id]=new Set())).add(txt); };
  // Points donnés par un autre membre : compte de confiance, plafonnés par donneur et par mois.
  const gifts=[], given={};
  const give=(from,to,at,pts,kind)=>{ if(!from||!to||from===to) return; gifts.push({from,to,at,pts,kind}); };
  // Un avis par membre et par code : le plus récent.
  const latest=list=>{ const m={}; list.forEach(v=>{ const kk=v.code+'|'+v.owner; if(!m[kk]||m[kk].at<=v.at) m[kk]=v; }); return Object.values(m); };
  const votes=latest(VOTES), moros=latest(MOROS);
  // Codes : doublons, 3 par jour, 10 pts à la confirmation ou après 48 h, pénalité si retiré vite ou signalé.
  const firstOf={};
  codes.filter(c=>c.status!=='refuse'&&c.status!=='attente').sort((a,z)=>a.addedAt-z.addedAt).forEach(c=>{ const kk=c.biz+'|'+(c.store||c.offre?(c.offre?'offre|':'magasin|')+textKey(c.deal):c.code.toUpperCase()); if(!firstOf[kk]) firstOf[kk]=c.id; c._dup=firstOf[kk]!==c.id; });
  const perDayCodes={};
  codes.filter(c=>c.by&&(c.status==='valide'||c.status==='retire')).sort((a,z)=>a.addedAt-z.addedAt).forEach(c=>{
    if(badCode(c)){ add(c.by,c.status==='retire'?c.updatedAt:new Date(now),-RULES.penalty,'penalite'); flag(c.by,'Code retiré ou signalé'); return; }
    if(c._dup){ flag(c.by,'Doublon de code'); return; }
    const dk=c.by+'|'+dayKey(c.addedAt); perDayCodes[dk]=(perDayCodes[dk]||0)+1;
    if(perDayCodes[dk]>RULES.codesPerDay){ flag(c.by,'Plus de '+RULES.codesPerDay+' codes en un jour'); return; }
    const ok=votes.filter(v=>v.code===c.id&&v.dir==='up'&&v.owner!==c.by&&trusted(v.owner,v.at)).sort((a,z)=>a.at-z.at)[0];
    const earn=Math.min(c.verified?+c.addedAt:Infinity,ok?+ok.at:Infinity,+c.addedAt+RULES.codeWaitH*36e5);
    if(earn>now){ pending[c.by]=(pending[c.by]||0)+RULES.penalty; return; }
    add(c.by,new Date(earn),10,'code');
  });
  // Concours ajoutés : 20 pts 48 h après la publication, s'il n'est ni retiré ni masqué ; doublons et plus de 3 par jour sans points.
  const ccFirst={}, perDayCc={};
  CONCOURS.slice().sort((a,z)=>a.at-z.at).forEach(c=>{ const kk=ccKey(c.link); if(kk&&!ccFirst[kk]) ccFirst[kk]=c.id; });
  CONCOURS.filter(c=>c.by&&c.by!==ADMIN_ID&&!c.official&&c.link).sort((a,z)=>a.at-z.at).forEach(c=>{
    if(c.status==='retire'||ccHidden(c)){ flag(c.by,'Concours retiré ou signalé'); return; }
    if(ccFirst[ccKey(c.link)]!==c.id){ flag(c.by,'Doublon de concours'); return; }
    const dk=c.by+'|'+dayKey(c.at); perDayCc[dk]=(perDayCc[dk]||0)+1;
    if(perDayCc[dk]>RULES.codesPerDay){ flag(c.by,'Plus de '+RULES.codesPerDay+' concours en un jour'); return; }
    const earn=+c.at+RULES.codeWaitH*36e5;
    if(earn>now){ pending[c.by]=(pending[c.by]||0)+CC_POINTS; return; }
    add(c.by,new Date(earn),CC_POINTS,'concours');
  });
  const rewarded=c=>c&&c.by&&(c.status==='valide'||c.status==='retire')&&!badCode(c);
  votes.forEach(v=>{ const c=byId[v.code]; if(v.dir==='up'&&rewarded(c)) give(v.owner,c.by,v.at,1,'fonctionne'); });
  moros.forEach(v=>{ const c=byId[v.code]; if(v.dir==='moro'&&rewarded(c)) give(v.owner,c.by,v.at,2,'moro'); });
  const cmById={}; COMMENTS.forEach(x=>cmById[x.id]=x);
  const likeSeen={}, likeN={};
  LIKES.slice().sort((a,z)=>a.at-z.at).forEach(l=>{ const cm=cmById[l.comment]; if(!cm||isHidden(cm)) return; const kk=l.comment+'|'+l.owner; if(likeSeen[kk]) return; likeSeen[kk]=1;
    if(!trusted(l.owner,l.at)||l.owner===cm.owner) return; likeN[l.comment]=(likeN[l.comment]||0)+1; if(likeN[l.comment]<=RULES.likesPerComment) give(l.owner,cm.owner,l.at,1,'jaime'); });
  const raw={}, fresh={};
  gifts.sort((a,z)=>a.at-z.at).forEach(g=>{
    const pair=g.from+'>'+g.to, mk=pair+'|'+monthKey(g.at);
    raw[pair]=(raw[pair]||0)+g.pts;
    if(!trusted(g.from,g.at)){ (fresh[g.to]||(fresh[g.to]=new Set())).add(g.from); return; }
    const left=RULES.perVoterMonth-(given[mk]||0); if(left<=0) return;
    const p=Math.min(left,g.pts); given[mk]=(given[mk]||0)+p; add(g.to,g.at,p,g.kind);
  });
  // Avis donnés : 1 pt par code (Moro/Maji et « ça marche » séparément), jamais sur ses propres codes, 5 par jour.
  const perDayVotes={};
  votes.map(v=>Object.assign({t:'v'},v)).concat(moros.map(v=>Object.assign({t:'m'},v))).sort((a,z)=>a.at-z.at).forEach(v=>{
    const c=byId[v.code]; if(c&&c.by===v.owner) return;
    const dk=v.owner+'|'+dayKey(v.at); perDayVotes[dk]=(perDayVotes[dk]||0)+1;
    if(perDayVotes[dk]<=RULES.votesPerDay) add(v.owner,v.at,1,'avis');
  });
  // Commentaires : 20 caractères minimum, pas de texte recopié, 5 par jour.
  const perDayCm={}, texts={};
  COMMENTS.slice().sort((a,z)=>a.at-z.at).forEach(x=>{
    if(isHidden(x)) return; const t=textKey(x.text);
    if(String(x.text).trim().length<RULES.commentMin) return;
    const tk=x.owner+'|'+t; if(texts[tk]){ flag(x.owner,'Commentaires recopiés'); return; } texts[tk]=1;
    const dk=x.owner+'|'+dayKey(x.at); perDayCm[dk]=(perDayCm[dk]||0)+1;
    if(perDayCm[dk]<=RULES.commentsPerDay) add(x.owner,x.at,1,'commentaire');
  });
  // Relevés de prix : 2 pts quand un autre membre de confiance confirme le prix, 5 relevés récompensés par jour.
  const perDayPrix={};
  RELEVES.filter(x=>!PRICE_HIDDEN[x.id]).sort((a,z)=>a.at-z.at).forEach(x=>{
    const c=CONFIRMS.filter(y=>y.releve===x.id&&y.owner!==x.owner&&trusted(y.owner,y.at)).sort((a,z)=>a.at-z.at)[0]; if(!c) return;
    const dk=x.owner+'|'+dayKey(x.at); perDayPrix[dk]=(perDayPrix[dk]||0)+1;
    if(perDayPrix[dk]<=PRICE_RULES.rewardPerDay) add(x.owner,c.at,PRICE_RULES.points,'prix');
  });
  // Parrainage : filleul de plus de 7 jours avec une vraie contribution (un code, 3 avis ou un commentaire), 5 par mois.
  const activeF=new Set(), perMonthRef={};
  PARRAINAGES.forEach(x=>{
    const e=ev[x.filleul]||[], n=kind=>e.filter(y=>y.k===kind).length;
    if(EXCLUS[x.filleul]||!first[x.filleul]||now-first[x.filleul]<RULES.trustDays*DAY) return;
    if(!(n('code')||n('concours')||n('commentaire')||n('prix')||n('avis')>=3)) return;
    activeF.add(x.filleul);
    const at=new Date(Math.max(+x.at,+first[x.filleul]+RULES.trustDays*DAY)), mk=x.parrain+'|'+monthKey(at);
    perMonthRef[mk]=(perMonthRef[mk]||0)+1;
    if(perMonthRef[mk]<=RULES.refPerMonth) add(x.parrain,at,15,'parrainage'); else flag(x.parrain,'Plus de '+RULES.refPerMonth+' filleuls en un mois');
  });
  PTS={k,ev,first,pending,flags,raw,fresh,activeF,trusted};
  return PTS;
}
const pointsIn=(id,from,to)=>(pointsEngine().ev[id]||[]).filter(e=>(!from||e.at>=from)&&(!to||e.at<to)).reduce((s,e)=>s+e.pts,0);
function statsFor(memberId){
  const codes=allCodes().filter(c=>c.by===memberId&&c.status==='valide');
  const upReceived=codes.reduce((s,c)=>s+c.up,0);
  const moroReceived=codes.reduce((s,c)=>s+c.moro,0);
  const bestHeat=codes.reduce((m,c)=>Math.max(m,c.heat),0);
  const myComments=COMMENTS.filter(x=>x.owner===memberId&&!isHidden(x));
  const likesReceived=myComments.reduce((s,x)=>s+likesOf(x.id),0);
  const bestComment=myComments.reduce((m,x)=>Math.max(m,likesOf(x.id)),0);
  const votesGiven=new Set(VOTES.filter(v=>v.owner===memberId).map(v=>v.code)).size+new Set(MOROS.filter(v=>v.owner===memberId).map(v=>v.code)).size;
  const cats=new Set(codes.map(c=>bizBy(c.biz).cat)).size;
  const best=codes.reduce((m,c)=>Math.max(m,c.up),0);
  const filleuls=filleulsOf(memberId).filter(x=>x.active).length;
  return {filleuls,codes,upReceived,moroReceived,bestHeat,votesGiven,cats,best,comments:myComments.length,likesReceived,bestComment,points:Math.max(0,pointsIn(memberId)),pending:pointsEngine().pending[memberId]||0,excluded:!!EXCLUS[memberId]};
}
const BADGES=[
  {name:'Premier bon plan',desc:'Partager 1 code',icon:'plus',val:s=>[s.codes.length,1]},
  {name:'Chasseur',desc:'Partager 5 codes',icon:'search',val:s=>[s.codes.length,5]},
  {name:'Expert des codes',desc:'Partager 15 codes',icon:'badge',val:s=>[s.codes.length,15]},
  {name:'Code en or',desc:'Un de vos codes confirmé 10 fois',icon:'up',val:s=>[s.best,10]},
  {name:'Voix de la communauté',desc:'Donner 10 avis',icon:'check',val:s=>[s.votesGiven,10]},
  {name:'Pilier Bonszahé',desc:'Donner 50 avis',icon:'heart',val:s=>[s.votesGiven,50]},
  {name:'Explorateur',desc:'Des codes dans 3 catégories',icon:'grid',val:s=>[s.cats,3]},
  {name:'Volcan',desc:'Un de vos bons plans atteint '+VOLCAN+' de chaleur',icon:'sun',val:s=>[s.bestHeat,VOLCAN]},
  {name:'Bavard',desc:'Écrire 20 commentaires',icon:'mail',val:s=>[s.comments,20]},
  {name:'Bon conseil',desc:'Un commentaire aimé 10 fois',icon:'up',val:s=>[s.bestComment,10]},
  {name:'Ambassadeur',desc:'Parrainer 3 membres actifs',icon:'heart',val:s=>[s.filleuls,3]}
];
function levelOf(p){ let i=0; LEVELS.forEach((l,j)=>{ if(p>=l[0]) i=j; }); return {name:LEVELS[i][1],next:LEVELS[i+1]}; }
const memberName=id=>(baseCodes.find(c=>c.by===id&&c.byName)||{}).byName||(COMMENTS.find(x=>x.owner===id&&x.name)||{}).name||(PARRAINAGES.find(x=>x.filleul===id&&x.name)||{}).name||(EXCLUS[id]&&EXCLUS[id].nom)||'Membre';
function leaderboard(){
  const ids=Object.keys(pointsEngine().ev).filter(id=>!EXCLUS[id]);
  return ids.map(id=>Object.assign({id,name:memberName(id)},statsFor(id))).filter(x=>x.points>0).sort((a,b)=>b.points-a.points);
}
function badgeGrid(s){
  return `<div class="badges">${BADGES.map(bd=>{ const [v,goal]=bd.val(s); const ok=v>=goal; return `<div class="bdg${ok?' on':''}">
    <span class="bic">${ic(bd.icon)}</span><strong>${bd.name}</strong><small>${ok?'Obtenu':`${bd.desc} (${Math.min(v,goal)}/${goal})`}</small></div>`; }).join('')}</div>`;
}

/* ---------- Connexion / inscription ---------- */
let authMode='login', afterLogin=null;
function authBox(msg=''){
  if(!msg&&loginNotice){ msg=esc(loginNotice); loginNotice=''; }
  if(pendingState) return `<div class="card form authcard">
    <h3>Vérifiez votre e-mail</h3>
    <p class="muted">Nous venons de vous envoyer un code à 6 chiffres. Saisissez-le pour activer votre compte.</p>
    <form class="form" id="verifyForm">
      <label>Code reçu par e-mail<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="8"></label>
      <p class="note err" id="authErr" role="alert"></p>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form></div>`;
  const reg=authMode==='register';
  return `<div class="card form authcard">
    ${msg?`<p class="authmsg">${msg}</p>`:''}
    <div class="seg" role="group" aria-label="Connexion ou inscription">
      <button type="button" data-authmode="login" aria-pressed="${!reg}">Se connecter</button>
      <button type="button" data-authmode="register" aria-pressed="${reg}">Créer un compte</button>
    </div>
    <form class="form" id="authForm">
      ${reg?`<label>Pseudo <span class="opt">(affiché sur les codes que vous partagez)</span><input name="nick" required maxlength="30" autocomplete="nickname"></label>`:''}
      <label>E-mail<input name="email" type="email" required autocomplete="email"></label>
      <label>Mot de passe<input name="password" type="password" required minlength="6" autocomplete="${reg?'new-password':'current-password'}"></label>
      <div id="captchaBox" class="captcha" hidden></div>
      <p class="note err" id="authErr" role="alert"></p>
      <button class="btn btn-primary" type="submit">${reg?'Créer mon compte':'Se connecter'}</button>
      ${reg?'':`<button type="button" class="linkbtn" data-forgot>Mot de passe oublié ?</button>`}
      <p class="note">Connexion sécurisée par Wix : votre mot de passe n’est jamais stocké par Bonszahé. Protégé par reCAPTCHA : les <a class="link" href="https://policies.google.com/privacy" target="_blank" rel="noopener">règles de confidentialité</a> et <a class="link" href="https://policies.google.com/terms" target="_blank" rel="noopener">conditions</a> de Google s’appliquent. <a class="link" href="#/confidentialite">Nos données</a>.</p>
    </form></div>`;
}
function requireLogin(msg,then){
  if(me()) return true;
  afterLogin=then; authMode='login';
  openDialog(`<header><div><h2 id="dlgTitle">Connexion</h2></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>${authBox(msg)}`);
  return false;
}
function redrawAuth(msg){
  const inDlg=dlg.open&&dlgBody.querySelector('.authcard');
  if(inDlg) dlgBody.querySelector('.authcard').outerHTML=authBox(msg);
  else route();
}

/* ---------- Mon espace ---------- */
function pageProfile(){
  if(!me()) return `<div class="u16 wrap">
    <div class="pagehead"><h1>Mon espace</h1><p class="muted">Créez votre compte pour partager des codes, donner votre avis, gagner des points et des badges.</p></div>
    ${authBox()}
    <div class="u8"></div>
  </div>`;
  const u=me(), s=statsFor(u.id), lv=levelOf(s.points);
  const pct=lv.next?Math.round((s.points-LEVELS.find(l=>l[1]===lv.name)[0])/(lv.next[0]-LEVELS.find(l=>l[1]===lv.name)[0])*100):100;
  const status={attente:['wait','En cours de publication'],valide:['ok','Publié'],refuse:['no','Refusé']};
  const owned=B.filter(b=>b.owners.includes(u.id));
  return `<div class="u17 wrap">
    <div class="pagehead"><h1>Bonjour ${esc(u.name)}</h1><p class="muted">${esc(u.email)}</p></div>
    <div class="card level">
      <div class="lvhead"><span class="lvic">${ic('badge')}</span><div><small class="muted">Votre niveau</small><strong>${esc(lv.name)}</strong></div><b class="pts">${s.points} pts</b></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
      <p class="note">${lv.next?`Encore ${lv.next[0]-s.points} points pour devenir « ${esc(lv.next[1])} ».`:'Niveau maximum atteint, bravo !'}${s.pending?` <strong>+${s.pending} pts en attente</strong> : ils arrivent dès qu’un membre confirme votre code, ou 48 h après sa publication.`:''}</p>
      ${s.excluded?`<p class="authmsg">Votre compte ne participe plus au programme de points. Une question ? <a class="link" href="#/contact">Contactez-nous</a>.</p>`:''}
      ${pointsHelp()}
    </div>
    <div class="stats four">
      <div class="stat"><b>${s.codes.length}</b><span>Codes partagés</span></div>
      <div class="stat"><b>${s.moroReceived}</b><span>Moro 🔥 reçus</span></div>
      <div class="stat"><b>${s.votesGiven}</b><span>Avis donnés</span></div>
      <div class="stat"><b>${S.favs.length}</b><span>Favoris</span></div>
    </div>
    <div class="stack">
      <a class="btn btn-wa" href="${waHref(`Je suis « ${lv.name} » sur Bonszahé avec ${s.points} points 🔥 Rejoins la communauté des bons plans de Mayotte 👉 ${location.origin}/`)}" target="_blank" rel="noopener">Partager mon niveau sur WhatsApp</a>
      <div class="quick"><a href="#/alertes">🔔<span>Mes alertes${MINE.alerts.length?' ('+MINE.alerts.length+')':''}</span></a><a href="#/demandes">🙋<span>Demandes</span></a><a href="#/concours">🎉<span>Concours</span></a><a href="#/recompenses">🎁<span>Récompenses</span></a>${isAdmin()?'<a href="#/controle">🛡️<span>Contrôle</span></a>':''}</div>
      ${installCard()}
      ${referralCard()}
      ${myConcoursBlock()}
      <div><div class="head"><h2>Mes badges</h2><a class="link" href="#/classement">Voir le classement</a></div>${badgeGrid(s)}</div>
      <div>
        <div class="head"><h2>Mes codes partagés</h2><button class="btn btn-sun btn-sm" data-propose="">${ic('plus')}Proposer</button></div>
        ${MINE.proposals.length?`<div class="list">${MINE.proposals.map(p=>{const b=bizBy(p.biz);const c=baseCodes.find(x=>x.by===u.id&&x.code===p.code&&x.biz===p.biz);const st=status[p.status]||status.attente;return `<div class="li">${logo(b)}<div class="grow"><strong>${esc(p.code)}</strong> ${esc(p.deal)}<small>${esc(b.name)}${p.exp?', expire le '+fmt(dateFrom(p.exp)):''}${c?` · ${allCodes().find(x=>x.id===c.id).up} « fonctionne »`:''}</small></div><span class="pill ${st[0]}">${st[1]}</span></div>`}).join('')}</div>`:
          empty('Vous n’avez encore partagé aucun code','Un code partagé aide toute la communauté et vous rapporte 10 points.','')}
      </div>
      ${owned.length?`<div><div class="head"><h2>Espace pro</h2></div>${proLeads(owned)}${radarCard(new Set(owned.map(b=>b.cat)))}${ideaBanner('pro')}<div id="proDash" class="stack"><p class="muted">Chargement de vos statistiques…</p></div></div>`:
      `<div class="card">
        <h3>Espace professionnel</h3>
        <p class="muted">Vous gérez une entreprise ? Revendiquez sa fiche pour publier vos offres officielles et voir vos statistiques : vues de la page, codes copiés, clics vers votre site et appels.</p>
        ${MINE.claims.length?`<div class="list">${MINE.claims.map(c=>`<div class="li"><div class="grow"><strong>${esc(c.name)}</strong><small>Demande du ${fmt(c.at)}</small></div><span class="pill ${c.status==='Validée'?'ok':c.status==='Refusée'||c.status==='Retirée'?'no':'wait'}">${c.status==='Nouvelle'?'En cours de vérification':esc(c.status)}</span></div>`).join('')}</div>`:''}
        <button class="u10 btn btn-ghost" data-claim="">Revendiquer mon entreprise</button>
      </div>`}
      ${owned.length?'':ideaBanner('membre')}
      <button class="u9 btn btn-ghost" id="logout">Se déconnecter</button>
    </div>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Espace pro : statistiques, fiche et événements ---------- */
const dayKey=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const isCopy=t=>t==='copie'||t==='caisse';
/* ---------- Espace pro : statistiques pensées pour l'entreprise ---------- */
const PRO_PERIODS=[[7,'7 jours'],[30,'30 jours'],[90,'3 mois']];
let proDays=30; const proRowsCache={};
const STAT_KINDS=[['vue','Vues de la fiche','fois que votre fiche a été ouverte'],['copie','Codes copiés','codes copiés ou offres montrées en caisse'],['site','Clics vers votre site',''],['appel','Appels',''],['itineraire','Itinéraires','demandes d’itinéraire vers votre magasin']];
const isAction=t=>t!=='vue';
const shortDate=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const plural=(n,one,many)=>`${n} ${n>1?many:one}`;
function deltaTxt(now,before,days){
  if(!now&&!before) return '';
  const d=now-before, ref=`aux ${days} jours précédents`;
  if(!d) return `<small class="delta">= stable par rapport ${ref}</small>`;
  return `<small class="delta ${d>0?'up':'down'}">${d>0?'▲ +':'▼ −'}${Math.abs(d)} par rapport ${ref}</small>`;
}
// Regroupe la période : par jour sur 7 jours, par semaine (lundi → dimanche) au-delà.
function proBuckets(rows,start,days){
  const out=[];
  if(days<=7){
    for(let i=0;i<days;i++){ const a=new Date(start); a.setDate(a.getDate()+i); const z=new Date(a); z.setDate(z.getDate()+1);
      out.push({a,z,label:+a===+TODAY?'Aujourd’hui':a.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'})}); }
  }else{
    let a=new Date(start);
    while(a<=TODAY){ const z=new Date(a); z.setDate(z.getDate()+((8-z.getDay())%7||7)); const last=new Date(Math.min(z-864e5,+TODAY));
      out.push({a:new Date(a),z,label:z>TODAY?'Cette semaine':(a.getMonth()===last.getMonth()?`${a.getDate()} – ${shortDate(last)}`:`${shortDate(a)} – ${shortDate(last)}`)}); a=z; }
  }
  out.forEach(b=>{ const r=rows.filter(x=>x.at>=b.a&&x.at<b.z); b.views=r.filter(x=>x.type==='vue').length; b.actions=r.filter(x=>isAction(x.type)).length; });
  return out.reverse();
}
function proBars(buckets,days){
  const max=Math.max(1,...buckets.map(b=>Math.max(b.views,b.actions)));
  const row=b=>`<div class="prow2"><span class="plabel">${esc(b.label)}</span><div class="ptracks">
    <div class="ptrack"><span class="pbar v" style="width:${b.views/max*100}%"></span><b>${b.views}</b></div>
    <div class="ptrack"><span class="pbar a" style="width:${b.actions/max*100}%"></span><b>${b.actions}</b></div></div></div>`;
  return `<figure class="pbars"><figcaption><span class="lg lg-v"></span>Vues <span class="lg lg-c"></span>Actions (code copié, clic, appel, itinéraire) <small class="muted pnote">${days<=7?'Par jour':'Par semaine'}, la plus récente en haut</small></figcaption>${buckets.map(row).join('')}</figure>`;
}
const SLOTS=[[6,12,'le matin (6 h – 12 h)'],[12,14,'le midi (12 h – 14 h)'],[14,18,'l’après-midi (14 h – 18 h)'],[18,23,'le soir (18 h – 23 h)'],[23,30,'la nuit']];
function proWhen(rows){
  if(rows.length<5) return '<p class="muted">Pas encore assez de visites pour savoir quand vos clients sont les plus actifs (il en faut au moins 5).</p>';
  const wk=[0,0,0,0,0,0,0], sl=SLOTS.map(()=>0);
  rows.forEach(r=>{ wk[r.at.getDay()]++; const h=r.at.getHours(); const i=SLOTS.findIndex(([a,z])=>(h>=a&&h<z)||(h+24>=a&&h+24<z)); if(i>=0) sl[i]++; });
  const d=wk.indexOf(Math.max(...wk)), s=sl.indexOf(Math.max(...sl));
  return `<p>Vos clients sont les plus actifs le <strong>${['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'][d]}</strong>, surtout <strong>${SLOTS[s][2]}</strong>. C’est le bon moment pour publier une offre ou la partager sur WhatsApp.</p>`;
}
function proTips(b,all,live,views,actions){
  const t=[];
  if(!live.length) t.push(`Vous n’avez aucune offre en ligne : les visiteurs ne trouvent rien à utiliser sur votre fiche. <button class="linkbtn link" data-propose="${b.slug}">Publier une offre</button>`);
  live.filter(c=>!c.noExp&&daysLeft(c)<=7).forEach(c=>t.push(`${c.code?'Le code <strong>'+esc(c.code)+'</strong>':'Votre '+dealKind(c).toLowerCase()} expire ${daysLeft(c)?'dans '+plural(daysLeft(c),'jour','jours'):'aujourd’hui'} : pensez à publier la suite.`));
  live.filter(c=>c.down>=1&&c.down>c.up).forEach(c=>t.push(`${plural(c.down,'membre signale','membres signalent')} que <strong>${esc(c.code||c.deal)}</strong> ne fonctionne plus : vérifiez-le ou <button class="linkbtn link" data-retire="${esc(c.id)}">retirez-le</button>.`));
  const expired=all.filter(c=>c.status==='valide'&&daysLeft(c)<0).length;
  if(expired) t.push(`${plural(expired,'offre a expiré','offres ont expiré')} : elle${expired>1?'s ne sont':' n’est'} plus visible${expired>1?'s':''}. Publiez une nouvelle offre pour rester en tête.`);
  if(!b.pos&&b.sale!=='en-ligne') t.push(`Votre magasin n’est pas encore sur la carte : les clients ne peuvent pas demander l’itinéraire. <button class="linkbtn link" data-editbiz="${b.slug}">Placer mon magasin</button>`);
  if(!b.hours||String(b.desc||'').length<80) t.push(`Complétez votre fiche (${[!b.hours&&'horaires',String(b.desc||'').length<80&&'description'].filter(Boolean).join(', ')}) : une fiche complète inspire confiance. <button class="linkbtn link" data-editbiz="${b.slug}">Modifier ma fiche</button>`);
  if(views>=5&&!actions) t.push('Votre fiche est vue mais personne ne passe à l’action : une offre réservée aux membres Bonszahé peut faire la différence.');
  if(!views) t.push(`Votre fiche n’a pas encore été vue sur cette période. Partagez-la sur WhatsApp ou sur vos réseaux : <a class="link" href="${waHref(`Retrouvez nos bons plans sur Bonszahé 👉 ${pageUrl('#/')}entreprises/${b.slug}`)}" target="_blank" rel="noopener">partager ma fiche</a>.`);
  return t.slice(0,4);
}
async function drawPro(){
  const el=document.getElementById('proDash'); if(!el||!me()) return;
  const days=proDays;
  const start=new Date(TODAY); start.setDate(start.getDate()-(days-1));
  const prevStart=new Date(start); prevStart.setDate(prevStart.getDate()-days);
  const week=Date.now()-7*864e5;
  const owned=B.filter(b=>b.owners.includes(me().id));
  const blocks=await Promise.all(owned.map(async b=>{
    if(!proRowsCache[b.id]){ let rows=[]; try{ rows=await queryAll('Statistiques',{entreprise:b.id}); }catch(e){ console.warn(e); } proRowsCache[b.id]=rows.map(r=>({type:r.type,code:r.code,at:stamp(r._createdDate)})); }
    const rows=proRowsCache[b.id];
    const inP=rows.filter(r=>r.at>=start), inPrev=rows.filter(r=>r.at>=prevStart&&r.at<start);
    const cnt=(list,t)=>list.filter(r=>t==='copie'?isCopy(r.type):r.type===t).length;
    const views=cnt(inP,'vue'), actions=inP.filter(r=>isAction(r.type)).length;
    const all=allCodes().filter(c=>c.biz===b.slug&&c.status!=='retire');
    const live=all.filter(c=>c.status==='valide'&&daysLeft(c)>=0&&!flagged(c));
    const parts=STAT_KINDS.slice(1).map(([t,l])=>[cnt(inP,t),l.toLowerCase()]).filter(([n])=>n).map(([n,l])=>`${n} ${n>1?l:l.replace(/s\b/g,'')}`);
    const summary=views||actions
      ?`Sur les ${days} derniers jours, votre fiche a été vue <strong>${plural(views,'fois','fois')}</strong>${actions?`. Vos clients ont fait <strong>${plural(actions,'action','actions')}</strong> : ${parts.join(', ')}`:', mais aucun client n’est encore passé à l’action (copier un code, appeler, aller sur votre site…)'}.`
      :`Aucune visite sur les ${days} derniers jours pour le moment.`;
    const tile=([t,l,hint])=>`<div class="stat"><b>${cnt(inP,t)}</b><span>${l}</span>${deltaTxt(cnt(inP,t),cnt(inPrev,t),days)}</div>`;
    const codes=all.map(c=>({c,n:inP.filter(r=>isCopy(r.type)&&r.code===c.id).length,tot:rows.filter(r=>isCopy(r.type)&&r.code===c.id).length})).sort((a,z)=>z.n-a.n||z.tot-a.tot);
    const cmax=Math.max(1,...codes.map(x=>x.n));
    const state=c=>daysLeft(c)<0?'<span class="pill no">Expirée</span>':flagged(c)?'<span class="pill wait">Masquée</span>':c.noExp?'<span class="pill ok">Sans date limite</span>':`<span class="pill ${daysLeft(c)<=7?'wait':'ok'}">Expire le ${fmt(c.exp)}</span>`;
    const ids=new Set(all.map(c=>c.id));
    const recent=COMMENTS.filter(cm=>ids.has(cm.code)&&cm.at>=week&&!isHidden(cm)&&!b.owners.includes(cm.owner)).sort((a,z)=>z.at-a.at);
    const edits=MINE.edits.filter(x=>x.entreprise===b.id&&x.status!=='Appliquée').slice(0,3);
    const evs=MINE.events.filter(x=>x.entreprise===b.id&&x.date&&x.date>=TODAY&&!EVENTS.some(e=>e.biz===b.slug&&e.title===x.title)).slice(0,3);
    const tips=proTips(b,all,live,views,actions);
    return `<div class="card pro">
      <div class="lvhead">${logo(b,'md')}<div><strong>${esc(b.name)}</strong><small class="muted">${plural(live.length,'offre en ligne','offres en ligne')}</small></div><a class="btn btn-ghost btn-sm" href="#/entreprises/${b.slug}">Voir ma fiche</a></div>
      <div class="bandbtns"><button class="btn btn-sun btn-sm" data-propose="${b.slug}">${ic('plus')}Publier une offre</button><button class="btn btn-ghost btn-sm" data-editbiz="${b.slug}">Modifier ma fiche</button><button class="btn btn-ghost btn-sm" data-proevent="${b.slug}">Annoncer un événement</button><button class="btn btn-ghost btn-sm" data-procatalog="${b.slug}">Proposer un catalogue</button></div>
      ${edits.length||evs.length?`<div class="list">${edits.map(x=>`<div class="li"><div class="grow"><strong>Modification de la fiche</strong><small>Envoyée le ${fmt(x.at)}</small></div><span class="pill ${x.status==='Refusée'?'no':'wait'}">${x.status==='Refusée'?'Refusée':'En vérification'}</span></div>`).join('')}${evs.map(x=>`<div class="li"><div class="grow"><strong>${esc(x.title)}</strong><small>Événement du ${fmt(x.date)}</small></div><span class="pill wait">En vérification</span></div>`).join('')}</div>`:''}
      <div class="phead"><h3>Vos statistiques</h3><div class="seg" role="group" aria-label="Période">${PRO_PERIODS.map(([d,l])=>`<button type="button" data-properiod="${d}" aria-pressed="${d===days}">${l}</button>`).join('')}</div></div>
      <p class="pperiod muted">Du ${start.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} au ${TODAY.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</p>
      <p class="psummary">${summary}</p>
      <div class="stats pro5">${STAT_KINDS.map(tile).join('')}</div>
      ${rows.length?proBars(proBuckets(rows,start,days),days):''}
      ${tips.length?`<div class="ptips"><h3>Nos conseils</h3><ul>${tips.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}
      <h3>Quand vos clients sont actifs</h3>${proWhen(inP)}
      <h3>Vos offres <small class="muted">· codes copiés sur ${days} jours</small></h3>
      ${codes.length?`<div class="list">${codes.map(({c,n,tot})=>`<div class="li poffer"><div class="grow"><strong>${esc(dealKind(c))}</strong> ${esc(c.deal)}
        <div class="ptrack"><span class="pbar a" style="width:${n/cmax*100}%"></span><b>${plural(n,c.store?'affichage':'copie',c.store?'affichages':'copies')}</b></div>
        <small>${tot} au total · ${c.up} « fonctionne » · ${c.down} « ne fonctionne plus » · ${plural(countComments(c.id),'commentaire','commentaires')}${c.by===me().id?'':' · proposée par '+esc(c.byName||'un membre')}</small>${state(c)}</div><button class="btn btn-ghost btn-sm" data-retire="${esc(c.id)}">Retirer</button></div>`).join('')}</div>`:'<p class="muted">Aucune offre pour le moment.</p>'}
      ${recent.length?`<h3>Derniers commentaires</h3><div class="list">${recent.slice(0,5).map(cm=>{ const c=all.find(x=>x.id===cm.code); return `<a class="li" href="#/bon-plan/${encodeURIComponent(cm.code)}"><div class="grow"><strong>${esc(cm.name||'Membre')}</strong> <small class="muted">${ago(cm.at)} · ${esc(c.deal)}</small><small>${esc(cm.text.slice(0,140))}${cm.text.length>140?'…':''}</small></div></a>`; }).join('')}</div>`:''}
    </div>`;
  }));
  el.innerHTML=blocks.join('');
}
const ownerOf=slug=>{ const b=bizBy(slug); return b&&me()&&b.owners.includes(me().id)?b:null; };
const isoDay=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const communeSelect=(name,cur)=>`<select name="${name}">${selOpts([['','Choisir'],...[...COMMUNES].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(c=>[c.slug,c.name])],cur)}</select>`;
function editBizDialog(slug){
  const b=ownerOf(slug); if(!b){ toast('Seul le gestionnaire de la fiche peut la modifier.'); return; }
  const pending=MINE.edits.find(x=>x.entreprise===b.id&&x.status==='En attente');
  openDialog(`<header><div><h2 id="dlgTitle">Modifier ${esc(b.name)}</h2><p class="u14 note">Vos changements sont vérifiés par Bonszahé puis publiés sur votre fiche.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  ${pending?`<p class="authmsg">Une modification envoyée le ${fmt(pending.at)} est en cours de vérification. Une nouvelle demande la remplacera.</p>`:''}
  <form class="form" id="editBizForm" data-biz="${b.slug}">
    <label>Description<textarea name="description" maxlength="600" rows="4">${esc(b.desc)}</textarea></label>
    <div class="two"><label>Adresse<input name="adresse" maxlength="160" value="${esc(b.addr)}" autocomplete="street-address"></label><label>Commune${communeSelect('commune',b.commune)}</label></div>
    <fieldset class="radios"><legend>Où vendez-vous ?</legend>${Object.keys(SALES).map(k=>`<label class="radio"><input type="radio" name="typeVente" value="${k}"${(b.sale||(b.pos?'boutique':''))===k?' checked':''}> ${SALES[k]}</label>`).join('')}</fieldset>
    <div id="posBox" class="posbox"${b.sale==='en-ligne'?' hidden':''}>
      <p class="u14"><strong>Position du magasin sur la carte</strong><br><span class="note">Touchez la carte à l’endroit exact de l’entrée, puis déplacez le point si besoin.</span></p>
      <div id="posMap" class="leaf small" role="application" aria-label="Carte pour placer le magasin"></div>
      <div class="posrow"><button type="button" class="btn btn-ghost btn-sm" id="posHere">${ic('pin')}Je suis dans le magasin : utiliser ma position</button></div>
      <label>Position GPS <span class="opt">(remplie par la carte, ou collée depuis Google Maps)</span><input id="posInput" name="position" inputmode="decimal" maxlength="40" value="${esc(posStr(b.pos))}" placeholder="-12.7806, 45.2279"></label>
    </div>
    <label>Horaires d’ouverture <span class="opt">(facultatif)</span><input name="horaires" maxlength="160" value="${esc(b.hours)}" placeholder="Lun-Ven 8h-12h et 14h-17h · Sam 8h-12h"><small class="muted">Indiquez les jours puis les heures, comme dans l’exemple : votre fiche affichera « Ouvert » ou « Fermé » en temps réel.</small></label>
    <div class="two"><label>Téléphone<input name="telephone" type="tel" maxlength="30" value="${esc(b.phone)}"></label><label>E-mail de contact<input name="email" type="email" maxlength="120" value="${esc(b.email)}"></label></div>
    <label>Site web <span class="opt">(facultatif)</span><input name="siteWeb" type="url" maxlength="200" value="${esc(b.web)}" placeholder="https://"></label>
    <p class="note">Pour changer votre logo, envoyez-le via la <a class="link" href="#/contact">page Contact</a>.</p>
    <p class="note err" id="editErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer les modifications</button>
  </form>`);
  initPosPicker(b.pos);
}
function proEventDialog(slug){
  const b=ownerOf(slug); if(!b){ toast('Seul le gestionnaire de la fiche peut annoncer un événement.'); return; }
  const min=isoDay(TODAY);
  openDialog(`<header><div><h2 id="dlgTitle">Annoncer un événement</h2><p class="u14 note">Vente privée, animation, ouverture… Il apparaîtra dans l’agenda et sur votre fiche après vérification.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="proEventForm" data-biz="${b.slug}">
    <label>Titre<input name="titre" required maxlength="90" placeholder="Ex. Grande braderie de fin d’année"></label>
    <div class="two"><label>Date<input name="date" type="date" required min="${min}"></label><label>Date de fin <span class="opt">(facultatif)</span><input name="dateFin" type="date" min="${min}"></label></div>
    <div class="two"><label>Heure <span class="opt">(facultatif)</span><input name="heure" maxlength="40" placeholder="9h - 18h"></label><label>Commune${communeSelect('commune',b.commune)}</label></div>
    <label>Lieu <span class="opt">(facultatif)</span><input name="lieu" maxlength="120" value="${esc(b.addr)}"></label>
    <label>Description<textarea name="description" maxlength="600" rows="3" required></textarea></label>
    <label>Lien <span class="opt">(facultatif)</span><input name="lien" type="url" maxlength="200" placeholder="https://"></label>
    <p class="note err" id="evErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer l’événement</button>
  </form>`);
}

/* ---------- Classement ---------- */
function pageRanking(){
  const lb=leaderboard().slice(0,50);
  const mine=me()&&lb.findIndex(x=>x.id===me().id);
  return `<div class="wrap">
    ${backBtn('#/profil')}<div class="pagehead"><h1>Classement de la communauté</h1><a class="btn btn-wa btn-sm u13" href="${waHref(`🏆 Le classement des chasseurs de bons plans de Mayotte sur Bonszahé 👉 ${pageUrl('#/')}classement`)}" target="_blank" rel="noopener">Partager le classement</a><p class="muted">Merci à celles et ceux qui partagent leurs bons plans !</p>${pointsHelp()}</div>
    <div class="u13">${lb.length?`<ol class="ranking">${lb.map((x,i)=>`<li class="${me()&&x.id===me().id?'me':''}"><span class="rk">${i+1}</span><div class="grow"><strong>${esc(x.name)}</strong><small>${esc(levelOf(x.points).name)} · ${x.codes.length} code${x.codes.length>1?'s':''} partagé${x.codes.length>1?'s':''}</small></div><b>${x.points} pts</b></li>`).join('')}</ol>`:
      empty('Le classement attend ses premiers chasseurs de bons plans','Partagez un code pour y apparaître.',`<button class="btn btn-sun" data-propose="">${ic('plus')}Proposer un code promo</button>`)}
    ${me()&&mine<0?`<p class="note">Vous n’apparaissez pas encore : partagez votre premier code !</p>`:''}</div>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Événements locaux ---------- */
const upcomingEvents=()=>EVENTS.filter(e=>(e.end||e.date)>=TODAY);
function eventCard(e){
  const b=e.biz&&bizBy(e.biz);
  const when=e.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+(e.end&&e.end>e.date?' au '+e.end.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):'');
  const where=[e.place,e.commune?comBy(e.commune).name:e.communeName].filter(Boolean).join(', ');
  return `<article class="event">
    ${e.img?`<img class="evimg" src="${esc(e.img)}" alt="" loading="lazy">`:''}
    <div class="evbody">
      <div class="evdate" aria-hidden="true"><b>${e.date.getDate()}</b><span>${e.date.toLocaleDateString('fr-FR',{month:'short'}).replace('.','')}</span></div>
      <div class="grow">
        <h3>${esc(e.title)}</h3>
        <p class="evmeta">${ic('clock')}${esc(when)}${e.time?' · '+esc(e.time):''}</p>
        ${where?`<p class="evmeta">${ic('pin')}${esc(where)}</p>`:''}
        ${e.desc?`<p class="evdesc">${esc(e.desc)}</p>`:''}
        <div class="evacts">
          ${b?`<a class="bizline" href="#/entreprises/${b.slug}">${logo(b)}<span>${esc(b.name)}</span></a>`:''}
          ${e.link?`<a class="btn btn-ghost btn-sm" href="${esc(e.link)}" target="_blank" rel="noopener">${ic('ext')}En savoir plus</a>`:''}
          <a class="btn btn-wa btn-sm" href="${waHref(`📅 ${e.title} – ${when}${where?' – '+where:''} 👉 ${pageUrl('#/')}evenements`)}" target="_blank" rel="noopener">Partager</a>
        </div>
      </div>
    </div>
  </article>`;
}
/* ---------- Catalogues & arrivages ---------- */
// On renvoie toujours vers le catalogue officiel de l'enseigne : rien n'est recopié sur Bonszahé.
const CATA_TYPES={catalogue:'📖 Catalogue',arrivage:'📦 Arrivage'};
const activeCatalogues=()=>CATALOGUES.filter(c=>!c.end||c.end>=TODAY).sort((a,z)=>(z.start||z.at)-(a.start||a.at));
const catalogsOf=slug=>activeCatalogues().filter(c=>c.biz===slug);
const cataName=c=>c.biz?bizBy(c.biz).name:c.enseigne||'Enseigne';
const isPdf=u=>/\.pdf($|[?#])/i.test(u);
const dayShort=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
function cataWhen(c){
  if(c.start&&c.start>TODAY) return 'À partir du '+dayShort(c.start)+(c.end?' jusqu’au '+dayShort(c.end):'');
  if(c.start&&c.end) return 'Du '+dayShort(c.start)+' au '+dayShort(c.end);
  if(c.end) return 'Jusqu’au '+dayShort(c.end);
  return '';
}
function catalogueCard(c,showBiz=true){
  const b=c.biz&&bizBy(c.biz), when=cataWhen(c), n=c.biz?codesOf(c.biz).length:0;
  const soon=c.end&&daysLeft({exp:c.end})<=3;
  return `<article class="catcard">
    <a class="catcover" href="${esc(c.link)}" target="_blank" rel="noopener" aria-label="Consulter ${esc(c.title)}">${c.cover?`<img src="${esc(c.cover)}" alt="" loading="lazy">`:`<span class="catph cv cv-${c.cat}">${c.type==='arrivage'?'📦':'📖'}<b>${esc(cataName(c))}</b></span>`}</a>
    <div class="catbody">
      <div class="cattags"><span class="pill">${CATA_TYPES[c.type]}</span>${soon?'<span class="pill soon">Se termine bientôt</span>':''}</div>
      <h3>${esc(c.title)}</h3>
      ${showBiz?(b?`<a class="bizline" href="#/entreprises/${b.slug}">${logo(b)}<span>${esc(b.name)}</span></a>`:`<p class="bizline"><strong>${esc(c.enseigne)}</strong></p>`):''}
      ${when?`<p class="evmeta">${ic('clock')}${esc(when)}</p>`:''}
      ${c.desc?`<p class="evdesc">${esc(c.desc)}</p>`:''}
      <a class="btn btn-primary btn-sm" href="${esc(c.link)}" target="_blank" rel="noopener">${ic('ext')}Consulter le ${c.type==='arrivage'?'détail':'catalogue'}${isPdf(c.link)?' (PDF)':''}</a>
      ${showBiz&&n?`<a class="link" href="#/entreprises/${b.slug}">+ ${n} code${n>1?'s':''} promo chez ${esc(b.name)}</a>`:''}
      <small class="muted">${c.checked?'Vérifié le '+fmt(c.checked)+' · ':''}Prix et stocks à confirmer auprès de la boutique.</small>
    </div>
  </article>`;
}
function pageCatalogues(params){
  const type=CATA_TYPES[params.get('type')]?params.get('type'):'', cat=params.get('cat')||'';
  const all=activeCatalogues(), cats=CATS.filter(x=>all.some(c=>c.cat===x.slug));
  const list=all.filter(c=>(!type||c.type===type)&&(!cat||c.cat===cat));
  const q=(t,k)=>{ const p=new URLSearchParams(); if(t) p.set('type',t); if(k) p.set('cat',k); const s=p.toString(); return '#/catalogues'+(s?'?'+s:''); };
  const isPro=me()&&B.find(b=>b.owners.includes(me().id));
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>📖 Catalogues & arrivages à Mayotte</h1><p class="muted">Les catalogues promotionnels et les arrivages des commerces de l’île, réunis au même endroit. Chaque lien ouvre le catalogue officiel de l’enseigne.</p></div>
    <div class="toolbar"><div class="seg" role="group" aria-label="Type">${[['','Tout'],['catalogue','Catalogues'],['arrivage','Arrivages']].map(([k,l])=>`<a href="${q(k,cat)}" aria-pressed="${type===k}">${l}</a>`).join('')}</div></div>
    ${cats.length>1?`<div class="chips u10">${[{slug:'',name:'Toutes les catégories'},...cats].map(x=>`<a class="chip${cat===x.slug?' on':''}" href="${q(type,x.slug)}">${esc(x.name)}</a>`).join('')}</div>`:''}
    <div class="u13">${list.length?`<div class="catalogs">${list.map(c=>catalogueCard(c)).join('')}</div>`:
      empty(all.length?'Aucun catalogue pour ce filtre':'Les premiers catalogues arrivent bientôt','Suivez vos commerces préférés avec le bouton 🔔 Suivre : vous verrez leurs nouveaux catalogues dans vos alertes.','<a class="btn btn-primary" href="#/entreprises">Voir les entreprises</a>')}</div>
    <div class="card u13"><h3>Vous êtes une entreprise ?</h3><p class="muted">Faites connaître votre catalogue ou votre dernier arrivage gratuitement. ${isPro?'Proposez-le depuis votre fiche : il est publié après vérification.':'Revendiquez votre fiche, puis proposez votre catalogue depuis votre espace pro.'}</p>
      ${isPro?`<button class="btn btn-sun btn-sm" data-procatalog="${isPro.slug}">${ic('plus')}Proposer un catalogue</button>`:`<a class="btn btn-ghost btn-sm" href="#/entreprises">Trouver ma fiche</a>`}</div>
    <div class="u8"></div>
  </div>`;
}
function proCatalogDialog(slug){
  const b=ownerOf(slug); if(!b){ toast('Seul le gestionnaire de la fiche peut proposer un catalogue.'); return; }
  openDialog(`<header><div><h2 id="dlgTitle">Proposer un catalogue ou un arrivage</h2><p class="u14 note">Il apparaîtra sur votre fiche et dans la rubrique Catalogues & arrivages après vérification.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="proCatalogForm" data-biz="${b.slug}">
    <label>Type<select name="type"><option value="Catalogue">📖 Catalogue promotionnel</option><option value="Arrivage">📦 Arrivage / nouveaux produits</option></select></label>
    <label>Titre<input name="titre" required maxlength="90" placeholder="Ex. Catalogue spécial rentrée, Arrivage conteneur de novembre"></label>
    <label>Lien vers le catalogue<input name="lien" type="url" required maxlength="300" placeholder="https:// (site, PDF, page Facebook…)"></label>
    <div class="two"><label>Début <span class="opt">(facultatif)</span><input name="debut" type="date"></label><label>Fin <span class="opt">(facultatif)</span><input name="fin" type="date" min="${isoDay(TODAY)}"></label></div>
    <label>Image de couverture <span class="opt">(lien, facultatif)</span><input name="couvertureLien" type="url" maxlength="300" placeholder="https://…jpg"></label>
    <label>Description <span class="opt">(facultatif)</span><textarea name="description" maxlength="400" rows="3" placeholder="Ex. Électroménager, literie et décoration à prix réduits"></textarea></label>
    <p class="note err" id="catErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer pour publication</button>
  </form>`);
}

/* ---------- Les bons plans de la semaine (récap à partager sur WhatsApp) ---------- */
function weekRecap(){
  const since=Date.now()-7*864e5, act=activeCodes();
  // Chaleur de la semaine : Moro 🔥 et « ça marche » reçus ces 7 derniers jours.
  const score={}; MOROS.forEach(v=>{ if(v.dir==='moro'&&+v.at>=since) score[v.code]=(score[v.code]||0)+2; }); VOTES.forEach(v=>{ if(v.dir==='up'&&+v.at>=since) score[v.code]=(score[v.code]||0)+1; });
  const hot=act.filter(c=>score[c.id]).sort((a,z)=>score[z.id]-score[a.id]||z.heat-a.heat).slice(0,5);
  const taken=new Set(hot.map(c=>c.id));
  const fresh=act.filter(c=>+c.addedAt>=since&&!taken.has(c.id)).sort((a,z)=>z.addedAt-a.addedAt).slice(0,6);
  fresh.forEach(c=>taken.add(c.id));
  const last=act.filter(c=>!c.noExp&&daysLeft(c)<=3&&!taken.has(c.id)).sort((a,z)=>a.exp-z.exp).slice(0,5);
  const catas=activeCatalogues().filter(c=>+c.at>=since||(c.start&&+c.start>=since)).slice(0,4);
  const evs=upcomingEvents().filter(e=>e.date<=inDays(7)).slice(0,4);
  return {hot,fresh,last,catas,evs,from:new Date(TODAY),to:inDays(7)};
}
const recapDeal=c=>`${c.deal} chez ${bizBy(c.biz).name}${c.store?' (en magasin)':c.offre?' (sans code)':c.code?' – code '+c.code:''}`;
function recapText(r){
  const d=x=>x.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}), L=[`🔥 *Les bons plans Bonszahé de la semaine*`,`Du ${d(r.from)} au ${d(r.to)}`];
  if(r.hot.length) L.push('',`🌋 *Ça chauffe*`,...r.hot.map((c,i)=>`${i+1}. ${recapDeal(c)}`));
  if(r.fresh.length) L.push('',`🆕 *Nouveautés*`,...r.fresh.map(c=>'• '+recapDeal(c)));
  if(r.last.length) L.push('',`⏳ *Dernière chance*`,...r.last.map(c=>`• ${recapDeal(c)} (jusqu’au ${d(c.exp)})`));
  if(r.catas.length) L.push('',`📖 *Catalogues & arrivages*`,...r.catas.map(c=>`• ${c.title} – ${cataName(c)}`));
  if(r.evs.length) L.push('',`📅 *Agenda*`,...r.evs.map(e=>`• ${e.title} – ${e.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}`));
  L.push('',`👉 Tous les détails : ${pageUrl('#/')}semaine`);
  return L.join('\n');
}
function pageSemaine(){
  const r=weekRecap(), txt=recapText(r), n=r.hot.length+r.fresh.length+r.last.length+r.catas.length+r.evs.length;
  const sec=(title,sub,html)=>`<div class="u13"><div class="head"><div><h2>${title}</h2>${sub?`<p class="muted">${sub}</p>`:''}</div></div>${html}</div>`;
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>📲 Les bons plans de la semaine</h1><p class="muted">Du ${r.from.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} au ${r.to.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} : le meilleur de Bonszahé, mis à jour en continu. Partagez-le dans vos groupes en un clic !</p>
      <div class="bandbtns u10"><a class="btn btn-wa" href="${waHref(txt)}" target="_blank" rel="noopener">Partager sur WhatsApp</a><button class="btn btn-ghost" data-copytext="${esc(txt)}">${ic('copy')}Copier le message</button></div></div>
    ${n?'':empty('La semaine démarre','Les bons plans de la semaine apparaîtront ici dès les premiers codes et Moro 🔥.','<a class="btn btn-primary" href="#/codes">Voir tous les codes</a>')}
    ${r.hot.length?sec('🌋 Ça chauffe cette semaine','Les bons plans qui ont reçu le plus de Moro 🔥 ces 7 derniers jours.',`<div class="coupons">${r.hot.map(c=>coupon(c)).join('')}</div>`):''}
    ${r.fresh.length?sec('🆕 Nouveautés','Ajoutés ces 7 derniers jours.',`<div class="coupons">${r.fresh.map(c=>coupon(c)).join('')}</div>`):''}
    ${r.last.length?sec('⏳ Dernière chance','Ces codes expirent dans moins de 3 jours.',`<div class="coupons">${r.last.map(c=>coupon(c)).join('')}</div>`):''}
    ${r.catas.length?sec('📖 Catalogues & arrivages','',`<div class="catalogs">${r.catas.map(c=>catalogueCard(c)).join('')}</div>`):''}
    ${r.evs.length?sec('📅 Agenda des 7 prochains jours','',`<div class="events">${r.evs.map(eventCard).join('')}</div>`):''}
    <details class="card u13 recapmsg"><summary><strong>Voir le message qui sera partagé</strong></summary><pre>${esc(txt)}</pre></details>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Carburants et gaz : prix maximums fixés chaque mois par la préfecture ---------- */
const REG_ORDER=['sp95','gazole','petrole','melange','gaz12'];
const REG_EMOJI={sp95:'⛽',gazole:'🚚',petrole:'🪔',melange:'🛵',gaz12:'🔥'};
const regMonths=()=>[...new Set(REGLEMENTES.map(r=>r.mois))].sort();
// Prix en vigueur : le dernier mois publié qui n'est pas dans le futur.
function regCurrent(){
  const k=monthKey(TODAY), ms=regMonths().filter(m=>m<=k), cur=ms[ms.length-1], prev=ms[ms.length-2];
  if(!cur) return null;
  const at=(m,p)=>REGLEMENTES.find(r=>r.mois===m&&r.produit===p);
  const rows=REG_ORDER.map(p=>{ const r=at(cur,p); if(!r) return null; const b=prev&&at(prev,p); return Object.assign({delta:b?Math.round((r.prix-b.prix)*100)/100:null},r); }).filter(Boolean);
  return {mois:cur,rows,source:(rows.find(r=>r.source)||{}).source||''};
}
const regMax=prod=>{ const c=prod&&prod.reglemente&&regCurrent(); const r=c&&c.rows.find(x=>x.produit===prod.reglemente); return r?r.prix:null; };
const fmtDelta=d=>d===null?'':d===0?'<small class="muted">=</small>':`<small class="${d>0?'up':'down'}">${d>0?'+':'−'}${fmtPrice(Math.abs(d))}</small>`;
function fuelText(c){
  const L=[`⛽ *Prix des carburants à Mayotte – ${monthName(c.mois)}*`,'Prix maximums fixés par la préfecture :',''];
  c.rows.forEach(r=>L.push(`${REG_EMOJI[r.produit]||'•'} ${r.libelle} : *${fmtPrice(r.prix)}*${r.unite==='€/L'?' le litre':''}${r.delta?` (${r.delta>0?'+':'−'}${fmtPrice(Math.abs(r.delta))})`:''}`));
  L.push('','👉 Tous les prix de Mayotte : '+pageUrl('#/')+'prix');
  return L.join('\n');
}
function fuelCard(){
  const c=regCurrent(); if(!c) return '';
  return `<div class="card fuel u13"><div class="head"><div><h2>⛽ Carburants et gaz : ${monthName(c.mois)}</h2><p class="muted">Prix maximums fixés par la préfecture de Mayotte, en vigueur depuis le 1er ${MONTHS[+c.mois.slice(5)-1]}. Mis à jour chaque mois.</p></div></div>
    <ul class="fuellist">${c.rows.map(r=>`<li><span>${REG_EMOJI[r.produit]||''} ${esc(r.libelle)}</span><b>${fmtPrice(r.prix)}<small class="muted">${r.unite==='€/L'?' /L':''}</small></b>${fmtDelta(r.delta)}</li>`).join('')}</ul>
    <div class="bandbtns u10"><a class="btn btn-wa btn-sm" href="${waHref(fuelText(c))}" target="_blank" rel="noopener">Partager sur WhatsApp</a>${c.source?`<a class="link" href="${esc(c.source)}" target="_blank" rel="noopener">Source</a>`:''}</div>
    <p class="note">Une station ou un commerce vend plus cher que le maximum ? Signalez le prix : il sera marqué « au-dessus du prix maximum ».</p></div>`;
}

/* ---------- Observatoire des prix ---------- */
// Les membres relèvent le prix de produits courants ; un prix très éloigné des autres reste « à vérifier » tant qu'un autre membre ne l'a pas confirmé.
const PRICE_RULES={perDay:10,outlier:.6,staleDays:30,maxDays:60,rewardPerDay:5,points:2};
const priceDays=r=>Math.floor((TODAY-r.day)/DAY);
const confirmersOf=id=>new Set(CONFIRMS.filter(c=>c.releve===id).map(c=>c.owner));
const myConfirm=id=>me()&&CONFIRMS.find(c=>c.releve===id&&c.owner===me().id);
const fmtPrice=p=>p.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const median=a=>{ const s=[...a].sort((x,z)=>x-z), m=Math.floor(s.length/2); return s.length%2?s[m]:(s[m-1]+s[m])/2; };
// Dernier prix par magasin pour un produit (60 jours max), avec l'état « à vérifier ».
// Sites de courses en ligne (MagasinsPrix.enLigne) : leurs prix restent à part des prix en rayon.
const onlineMags=()=>MAGASINS_PRIX.filter(m=>m.enLigne).sort((a,z)=>a.ordre-z.ordre||a.nom.localeCompare(z.nom,'fr'));
const onlineMag=mag=>MAGASINS_PRIX.find(m=>m.enLigne&&key(m.nom)===key(mag))||null;
function priceRows(prodId,com='',online=false){
  const recent=RELEVES.filter(r=>r.produit===prodId&&!PRICE_HIDDEN[r.id]&&priceDays(r)<=PRICE_RULES.maxDays&&!!onlineMag(r.magasin)===online);
  const last={}; recent.forEach(r=>{ const k=key(r.magasin)+'|'+r.commune; if(!last[k]||last[k].day<r.day||(+last[k].day===+r.day&&last[k].at<r.at)) last[k]=r; });
  return Object.values(last).filter(r=>!com||r.commune===com).map(r=>{
    const others=recent.filter(x=>x.id!==r.id&&priceDays(x)<=PRICE_RULES.staleDays).map(x=>x.prix);
    const conf=confirmersOf(r.id); conf.delete(r.owner);
    const odd=others.length>=3&&Math.abs(r.prix-median(others))/median(others)>PRICE_RULES.outlier&&!conf.size;
    const max=regMax(PRODUITS.find(p=>p.id===prodId)), over=max!==null&&r.prix>max+.005;
    return Object.assign({},r,{odd,over,max,conf:conf.size,stale:priceDays(r)>PRICE_RULES.staleDays});
  }).sort((a,z)=>a.odd-z.odd||a.stale-z.stale||a.prix-z.prix);
}
const bestPrice=(prodId,com)=>priceRows(prodId,com).find(r=>!r.odd&&!r.stale);
function recapPanier(com){
  const L=['🧺 *Le panier malin de Mayotte*'+(com?' – '+comBy(com).name:''),'Les prix les plus bas relevés par la communauté Bonszahé :',''];
  PRODUITS.forEach(p=>{ const b=bestPrice(p.id,com); if(b) L.push(`${p.emoji} ${p.nom} (${p.format}) : *${fmtPrice(b.prix)}* chez ${b.magasin}`); });
  L.push('','👉 Tous les prix et comment en signaler : '+pageUrl('#/')+'prix');
  return L.join('\n');
}
function priceRow(r){
  const mine=me()&&r.owner===me().id, conf=myConfirm(r.id);
  return `<li class="pricerow${r.odd?' odd':''}${r.stale?' stale':''}"><div class="grow"><strong>${esc(r.magasin)}</strong><small>${r.commune?esc(comBy(r.commune).name)+' · ':''}${priceDays(r)?'il y a '+priceDays(r)+' j':'aujourd’hui'} · par ${esc(r.pseudo||'Membre')}${r.conf?` · ✓ confirmé ${r.conf} fois`:''}${r.odd?' · <span class="pill wait">À vérifier</span>':''}${r.over?` · <span class="pill no">⚠️ Au-dessus du prix maximum (${fmtPrice(r.max)})</span>`:''}</small></div>
    <b>${fmtPrice(r.prix)}</b>${mine?'':`<button class="btn btn-ghost btn-sm" data-confprix="${esc(r.id)}" aria-pressed="${!!conf}">${conf?'✓ Confirmé':'Je confirme'}</button>`}</li>`;
}
/* ---------- Page Prix à Mayotte (comparateur + panier malin + communauté) ---------- */
// Enseignes en boutons : magasins « vedette » du CMS (MagasinsPrix), triés par « ordre ».
const ENS_COLORS={'carrefour':'#1E5BB8','intermarchebaobab':'#D22B2B','sodifram':'#0E8A5F','hdhyperdiscount':'#E07A00','sodicash':'#5B3A8E','doukabe':'#E4502F','somaco':'#0B6E8A','distrimax':'#8A3B12','maoreshop':'#7A3FB5','chronocourse':'#B07A0A','cjumo':'#C2410C','bazardagoni':'#A16207','doukamagic':'#0F766E','somacoonline':'#0E7490','mayottetropic':'#15803D'};
const ENS_SHORT={'carrefour':'C','intermarchebaobab':'ITM','sodifram':'SDF','hdhyperdiscount':'HD','sodicash':'SC','doukabe':'DB','somaco':'SMC','distrimax':'DMX','maoreshop':'MS','chronocourse':'CC','cjumo':'CJ','bazardagoni':'BD','doukamagic':'DM','somacoonline':'SO','mayottetropic':'MT'};
const ENS_ALIAS={'intermarchebaobab':['baobab','intermarche'],'hdhyperdiscount':['hyperdiscount'],'doukabe':['doukabe']};
function enseignes(){
  const m={}; MAGASINS_PRIX.filter(x=>x.vedette&&x.enseigne&&!x.enLigne).forEach(x=>{ const k=key(x.enseigne); if(!m[k]) m[k]={k,nom:x.enseigne,ordre:x.ordre}; else m[k].ordre=Math.min(m[k].ordre,x.ordre); });
  return Object.values(m).sort((a,z)=>a.ordre-z.ordre||a.nom.localeCompare(z.nom,'fr'));
}
const ensColor=k=>ENS_COLORS[k]||['#1E5BB8','#0E8A5F','#D22B2B','#5B3A8E','#E07A00','#0B6E8A'][[...k].reduce((s,c)=>s+c.charCodeAt(0),0)%6];
const ensShort=(k,n)=>ENS_SHORT[k]||ensInitials(n);
const ensInitials=n=>{ const w=n.replace(/[^A-Za-zÀ-ÿ0-9 ]/g,' ').split(/\s+/).filter(Boolean); return (w.length>1&&w[0].length<=3?w[0]:w.slice(0,2).map(x=>x[0]).join('')).toUpperCase().slice(0,3); };
// Enseigne d'un relevé (le magasin est saisi librement par les membres).
function ensOf(mag){
  const k=key(mag); const m=MAGASINS_PRIX.find(x=>key(x.nom)===k); if(m&&m.enseigne) return key(m.enseigne);
  const e=enseignes().find(e=>k.includes(e.k)||(ENS_ALIAS[e.k]||[]).some(a=>k.includes(a))); return e?e.k:'';
}
const unitPrice=(p,prix)=>p.quantite>0?prix/p.quantite:null;
const unitLbl=p=>p.unite==='pièce'?'la pièce':p.unite==='L'?'le litre':'le kilo';
const fmtUnit=(p,prix)=>{ const u=unitPrice(p,prix); return u===null?'':`${fmtPrice(u)}/${p.unite==='pièce'?'pièce':p.unite}`; };
const PRIX_CATS={Alimentation:'🍚',Boissons:'💧',Hygiène:'🧼',Maison:'🧺',Carburant:'⛽'};
const prodCats=()=>[...new Set(PRODUITS.map(p=>p.cat).filter(Boolean))];
let prixState={q:'',ens:'',cat:'',mode:'rayon',site:''};
const prixCom=()=>communeFrom(new URLSearchParams((curH().split('?')[1])||'').get('c')||'')||'';
function drawPanier(){ const el=document.getElementById('panierBox'); if(el) el.innerHTML=panierBlock(prixCom()); }
// Meilleur prix « fiable » (ni à vérifier, ni ancien), éventuellement pour une enseigne.
const okRows=(p,com,ens)=>priceRows(p.id,com).filter(r=>!r.odd&&!r.stale&&(!ens||ensOf(r.magasin)===ens));
const bestIn=(p,com,ens)=>okRows(p,com,ens)[0]||null;
function prodImg(p,cls='pimg'){ return p.image?`<span class="${cls} hasimg"><img src="${esc(p.image)}" alt="" loading="lazy"></span>`:`<span class="${cls} pc-${key(p.cat)||'autre'}" aria-hidden="true">${p.emoji}</span>`; }
function prodCard(p,com){
  const all=bestIn(p,com,''), ens=prixState.ens, mine=ens?bestIn(p,com,ens):all;
  const nb=new Set(priceRows(p.id,com).map(r=>ensOf(r.magasin)||key(r.magasin))).size;
  const win=ens&&mine&&all&&mine.prix<=all.prix+.001;
  return `<button class="pcard" data-prixprod="${esc(p.id)}">${win?'<span class="pwin">Le moins cher</span>':''}${prodImg(p)}
    <strong>${esc(p.nom)}</strong><small class="muted">${esc(p.format)}</small>
    ${mine?`<span class="pbest"><b>${p.quantite?fmtUnit(p,mine.prix):fmtPrice(mine.prix)}</b><small>${p.quantite?fmtPrice(mine.prix)+' · ':''}${esc(mine.magasin)}</small></span>`
      :`<span class="pnone">${ens?'Pas encore de prix ici':'Aucun prix'} · <u>signaler</u></span>`}
    ${nb>1?`<small class="pcount">${nb} magasins comparés</small>`:''}</button>`;
}
function prixFiltered(){
  const q=norm(prixState.q.trim());
  return PRODUITS.filter(p=>(!prixState.cat||p.cat===prixState.cat)&&(!q||norm(p.nom+' '+p.format+' '+p.cat).includes(q)));
}
// Prix en ligne : meilleur prix d'un produit (hors rupture ; les sites « Pros » à part sauf si on les choisit).
const olRows=(p,site)=>priceRows(p.id,'',true).filter(r=>!r.odd&&!r.stale&&(!site||key(r.magasin)===site));
function olBest(p,site){
  const rows=olRows(p,site), avail=rows.filter(r=>r.stock!=='rupture'), pub=avail.filter(r=>site||!/pro/i.test((onlineMag(r.magasin)||{}).badge||''));
  const u=r=>p.quantite?r.prix/p.quantite:r.prix, pick=a=>a.slice().sort((x,z)=>u(x)-u(z))[0]||null;
  return {best:pick(pub)||pick(avail)||pick(rows),pro:site?null:pick(avail.filter(r=>!pub.includes(r)))};
}
const shortDay=d=>d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
const olShip=m=>m?(m.livraison||m.delai||'Livraison : à confirmer'):'';
function olBadge(m){ return m&&m.badge?`<span class="olbadge">${esc(m.badge)}</span>`:''; }
function olStock(r){ return r.stock==='rupture'?'<span class="olstock no">Rupture</span>':r.stock?'<span class="olstock">En stock</span>':''; }
function prodCardOnline(p){
  const {best,pro}=olBest(p,prixState.site); if(!best) return '';
  const m=onlineMag(best.magasin), nb=new Set(olRows(p,'').map(r=>key(r.magasin))).size;
  return `<button class="pcard olcard" data-prixprod="${esc(p.id)}">${prodImg(p)}${olStock(best)}
    <strong>${esc(p.nom)}</strong><small class="muted">${esc(p.format)}</small>
    <span class="pbest"><b>${p.quantite?fmtUnit(p,best.prix):fmtPrice(best.prix)}</b><small>${p.quantite?fmtPrice(best.prix)+' le paquet':''}</small></span>
    <span class="olsite">🛒 ${esc(best.magasin)}${olBadge(m)}</span>
    <span class="olship">🚚 ${esc(olShip(m))}</span>
    ${pro?`<small class="olpro">Pros : ${p.quantite?fmtUnit(p,pro.prix):fmtPrice(pro.prix)} chez ${esc(pro.magasin)}</small>`:''}
    <small class="oldate">Relevé le ${shortDay(best.day)}${nb>1?' · '+nb+' sites comparés':''}</small></button>`;
}
function drawPrixGrid(com){
  const el=document.getElementById('prixGrid'); if(!el) return;
  if(prixState.mode==='ligne'){
    const cards=prixFiltered().map(prodCardOnline).filter(Boolean);
    el.innerHTML=cards.length?cards.join(''):`<div class="u5">${empty(prixState.site?'Pas encore de prix relevé sur ce site':'Pas encore de prix en ligne pour cette recherche','Les prix des sites de courses en ligne sont ajoutés au fur et à mesure.')}</div>`;
    const c=document.getElementById('prixCount'); if(c) c.textContent=plural(cards.length,'produit','produits');
    return;
  }
  const list=prixFiltered();
  el.innerHTML=list.length?list.map(p=>prodCard(p,com)).join(''):`<div class="u5">${empty('Aucun produit trouvé','Essayez un autre mot, ou demandez-nous d’ajouter ce produit.',`<button class="btn btn-sun" data-demprod="${esc(prixState.q.trim())}">Demander ce produit</button>`)}</div>`;
  const c=document.getElementById('prixCount'); if(c) c.textContent=plural(list.length,'produit','produits');
}
// Panier malin : produits et quantités gardés dans le navigateur.
const PANIER_KEY='bonszahe:panier';
let PANIER=(()=>{ try{ return JSON.parse(localStorage.getItem(PANIER_KEY)||'{}')||{}; }catch(e){ return {}; } })();
const savePanier=()=>{ try{ localStorage.setItem(PANIER_KEY,JSON.stringify(PANIER)); }catch(e){} };
const PANIER_BASE=[['Riz','5 kg'],['Huile','1 L'],['Sucre','1 kg'],['Lait UHT','1 L'],['Œufs','plateau de 30'],['Mabawa (ailes de poulet)','1 kg'],['Pâtes','500 g']];
function panierBlock(com){
  const items=Object.entries(PANIER).map(([id,n])=>({p:PRODUITS.find(x=>x.id===id),n})).filter(x=>x.p&&x.n>0);
  if(!items.length) return `<div class="pempty"><p>Ajoutez vos produits habituels : on calcule le total magasin par magasin.</p><div class="bandbtns"><button class="btn btn-sun" data-panierbase="">🧺 Commencer avec le panier de base</button></div></div>`;
  const tot=enseignes().map(e=>{ let s=0,known=0; items.forEach(({p,n})=>{ const b=bestIn(p,com,e.k); if(b){ s+=b.prix*n; known++; } }); return {e,s,known}; }).filter(x=>x.known).sort((a,z)=>z.known-a.known||a.s-z.s);
  const full=tot.filter(x=>x.known===items.length), win=full.length?full.reduce((a,z)=>z.s<a.s?z:a):null, max=Math.max(...tot.map(x=>x.s),1);
  const save=win&&full.length>1?Math.max(...full.map(x=>x.s))-win.s:0;
  return `<ul class="plist">${items.map(({p,n})=>{ const b=bestIn(p,com,''); return `<li>${prodImg(p,'pimg sm')}<span class="grow"><strong>${esc(p.nom)}</strong><small class="muted">${esc(p.format)}${b?' · dès '+fmtPrice(b.prix):''}</small></span>
      <span class="qty"><button data-panierqty="${esc(p.id)}" data-d="-1" aria-label="Retirer un">−</button><b>${n}</b><button data-panierqty="${esc(p.id)}" data-d="1" aria-label="Ajouter un">+</button></span></li>`; }).join('')}</ul>
    ${tot.length?`<div class="ptot"><h3>Total de votre panier</h3>${tot.map(x=>`<div class="pbtot${win&&x===win?' win':''}"><span class="nm"><i style="background:${ensColor(x.e.k)}">${esc(ensShort(x.e.k,x.e.nom))}</i>${esc(x.e.nom)}</span><span class="tr"><i style="width:${Math.round(x.s/max*100)}%"></i></span><b>${fmtPrice(x.s)}</b><small>${x.known===items.length?'panier complet':x.known+'/'+items.length+' prix connus'}</small></div>`).join('')}
      ${save>0.009?`<p class="psave">💡 Vous économisez <b>${fmtPrice(save)}</b> chez ${esc(win.e.nom)}.</p>`:win?'':`<p class="note">Aucun magasin n’a encore tous les prix de votre panier : signalez les prix manquants pour compléter la comparaison.</p>`}</div>`
      :`<p class="note">Pas encore assez de prix pour comparer ce panier : signalez ceux que vous voyez en magasin.</p>`}
    <div class="bandbtns u10"><a class="btn btn-wa btn-sm" href="${waHref(recapPanier(com))}" target="_blank" rel="noopener">Partager le panier malin</a><button class="linkbtn link" data-panierclear="">Vider le panier</button></div>`;
}
// Missions : prix manquants ou anciens dans les enseignes suivies (rotation chaque semaine).
function missions(com){
  const ens=enseignes(), prods=PRODUITS.filter(p=>!p.reglemente&&p.quantite);
  const all=[]; prods.forEach(p=>ens.forEach(e=>{ if(!bestIn(p,com,e.k)) all.push({p,e}); }));
  const wk=Math.floor(TODAY/(7*DAY)); const start=all.length?wk%all.length:0;
  return [...all.slice(start),...all.slice(0,start)].filter((x,i,a)=>a.findIndex(y=>y.p===x.p)===i).slice(0,3);
}
function lastPrices(){
  return [...RELEVES].filter(r=>!PRICE_HIDDEN[r.id]&&!onlineMag(r.magasin)&&PRODUITS.some(p=>p.id===r.produit)).sort((a,z)=>z.at-a.at).slice(0,6);
}
function topReleveurs(){
  const mk=monthKey(TODAY), c={}; RELEVES.filter(r=>monthKey(r.at)===mk&&r.pseudo&&!onlineMag(r.magasin)).forEach(r=>c[r.pseudo]=(c[r.pseudo]||0)+1);
  return Object.entries(c).sort((a,z)=>z[1]-a[1]).slice(0,3);
}
function pagePrix(params){
  const com=communeFrom(params.get('c')||'')||'';
  const ens=enseignes(); if(prixState.ens&&!ens.some(e=>e.k===prixState.ens)) prixState.ens='';
  const ms=missions(com), lp=lastPrices(), top=topReleveurs();
  const ols=onlineMags(); if(!ols.length) prixState.mode='rayon';
  const online=prixState.mode==='ligne', site=online&&prixState.site?ols.find(m=>key(m.nom)===prixState.site)||null:null; if(online&&!site) prixState.site='';
  return `<div class="wrap prixpage">
    ${backBtn('#/')}<div class="pagehead"><h1>💰 Prix à Mayotte</h1><p class="muted">Le vrai prix au kilo, magasin par magasin. Comparez avant de faire vos courses.</p></div>
    <label class="field prixsearch">${ic('search')}<span class="sr">Chercher un produit</span><input id="prixQ" type="search" placeholder="Riz, huile, mabawa, lait…" value="${esc(prixState.q)}" autocomplete="off"></label>
    ${ols.length?`<div class="modesw u13" role="group" aria-label="Où acheter"><button data-prixmode="rayon" aria-pressed="${!online}">🏪 En rayon</button><button data-prixmode="ligne" class="ol" aria-pressed="${online}">🛒 En ligne</button></div>`:''}
    ${online?`<div class="head u13"><div><h2>Sites de courses en ligne</h2><p class="muted">Les sites où l’on commande et se fait livrer à Mayotte. Prix relevés par l’équipe Bonszahé sur les sites.</p></div></div>
    <div class="ensrow" role="group" aria-label="Choisir un site"><button class="ens" data-prixsite="" aria-pressed="${!prixState.site}"><i class="olall">Tous</i><small>Tous les sites</small></button>${ols.map(m=>{ const k=key(m.nom); return `<button class="ens" data-prixsite="${k}" aria-pressed="${prixState.site===k}"><i style="background:${ensColor(k)}">${esc(ensShort(k,m.nom))}<span class="enscart" aria-hidden="true">🛒</span>${m.badge&&m.badge!=='Place de marché'?`<span class="ensflag">${esc(m.badge)}</span>`:''}</i><small>${esc(m.nom)}</small></button>`; }).join('')}</div>
    ${site?`<div class="sitestrip"><i style="background:${ensColor(key(site.nom))}">${esc(ensShort(key(site.nom),site.nom))}</i><div class="grow"><strong>${esc(site.nom)}${olBadge(site)}</strong><dl><dt>Délai</dt><dd>${esc(site.delai||'à confirmer')}</dd><dt>Livraison</dt><dd>${esc(site.livraison||'à confirmer')}</dd><dt>Zones</dt><dd>${esc(site.zones||'à confirmer')}</dd></dl></div>${site.siteWeb?`<a class="btn btn-sm olgo" href="${esc(site.siteWeb)}" target="_blank" rel="noopener">Commander sur le site ↗</a>`:''}</div>`:''}`
    :`<div class="prixhero u13"><div><strong>Un prix en rayon ? Une photo suffit.</strong><small>Prenez l’étiquette ou le ticket en photo et indiquez le prix : chaque prix confirmé vous rapporte ${PRICE_RULES.points} points pour les récompenses du mois.</small></div><button class="btn btn-sun" data-prixform="">📷 Signaler un prix</button></div>
    <div class="head u13"><div><h2>Magasins</h2></div>${prixState.ens?`<button class="linkbtn link" data-prixens="">Tous les magasins</button>`:''}</div>
    <div class="ensrow" role="group" aria-label="Choisir un magasin">${ens.map(e=>`<button class="ens" data-prixens="${e.k}" aria-pressed="${prixState.ens===e.k}"><i style="background:${ensColor(e.k)}">${esc(ensShort(e.k,e.nom))}</i><small>${esc(e.nom)}</small></button>`).join('')}</div>`}
    <div class="chips u10" role="group" aria-label="Catégories"><button class="chip" data-prixcat="" aria-pressed="${!prixState.cat}">Tout</button>${prodCats().map(c=>`<button class="chip" data-prixcat="${esc(c)}" aria-pressed="${prixState.cat===c}">${PRIX_CATS[c]||'🛒'} ${esc(c)}</button>`).join('')}</div>
    <div class="filters u10">${online?'':`<label class="sel"><span>Commune</span><select id="prixCom">${selOpts([['','Toute l’île'],...[...COMMUNES].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(c=>[c.slug,c.name])],com)}</select></label>`}<p class="results" id="prixCount"></p></div>
    <div class="pgrid u10" id="prixGrid"></div>
    <div class="demband u13"><span>🛒 Un produit manque dans la liste ?</span><button class="btn btn-ghost btn-sm" data-demprod="">Demander un produit</button></div>
    ${online?`<p class="note u13">Prix relevés sur les sites de courses en ligne, à vérifier sur le site au moment de commander. Les frais de livraison s’ajoutent selon le site. Les prix de plus de ${PRICE_RULES.staleDays} jours ne servent plus à la comparaison.</p>`:`<div class="prixcols u18">
      <section class="card"><h2>🧺 Mon panier malin</h2><p class="muted">Vos courses habituelles : le total dans chaque magasin.</p><div id="panierBox">${panierBlock(com)}</div></section>
      <div class="stack">
        ${ms.length?`<section class="card"><h2>🎯 Missions de la semaine</h2><p class="muted">Ces prix manquent : relevez-les lors de vos courses.</p>${ms.map(({p,e})=>`<button class="mission" data-prixform="${esc(p.id)}"><span class="e">${p.emoji}</span><span class="grow"><strong>${esc(p.nom)} ${esc(p.format)}</strong><small>chez ${esc(e.nom)} · aucun prix récent</small></span><b>+${PRICE_RULES.points} pts</b></button>`).join('')}</section>`:''}
        ${lp.length?`<section class="card"><h2>Derniers prix relevés</h2><ul class="feed">${lp.map(r=>{ const p=PRODUITS.find(x=>x.id===r.produit), ok=confirmersOf(r.id).size>0; return `<li><span class="av">${esc((r.pseudo||'?').slice(0,2).toUpperCase())}</span><span class="grow"><strong>${esc(p.nom)} ${esc(p.format)} · ${fmtPrice(r.prix)}</strong><small class="muted">${esc(r.magasin)} · ${ago(r.at)}${r.photo?` · <button class="linkbtn link" data-prixphoto="${esc(r.id)}">📷 photo</button>`:''}</small></span><span class="${ok?'tagok':'tagwait'}">${ok?'✓ Confirmé':'À confirmer'}</span></li>`; }).join('')}</ul></section>`:''}
        ${top.length>1?`<section class="card"><h2>🏆 Top relevés du mois</h2><div class="relpodium">${top.map(([n,c],i)=>`<div>${MEDALS[i]}<b>${esc(n)}</b>${plural(c,'prix','prix')}</div>`).join('')}</div></section>`:''}
      </div>
    </div>
    ${fuelCard()}
    <p class="note u13">Prix relevés par l’équipe et la communauté, à vérifier en magasin. Un prix très différent des autres est marqué « À vérifier » jusqu’à ce qu’un autre membre le confirme. Les prix de plus de ${PRICE_RULES.staleDays} jours ne servent plus à la comparaison.</p>`}
    <div class="u8"></div>
  </div>`;
}
// Fiche produit : tous les magasins, au prix ou au kilo, et les autres formats du même produit.
function prixProdDialogOnline(p){
  const rows=priceRows(p.id,'',true).slice().sort((a,z)=>(a.stock==='rupture')-(z.stock==='rupture')||a.stale-z.stale||a.prix-z.prix);
  const first=rows.find(r=>!r.stale&&r.stock!=='rupture'&&!/pro/i.test((onlineMag(r.magasin)||{}).badge||''));
  openDialog(`<header><div class="pdhead">${prodImg(p,'pimg md')}<div><h2 id="dlgTitle">${esc(p.nom)}</h2><p class="u14 note">${esc(p.format)} · prix en ligne</p></div></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  ${rows.length?`<ul class="cmplist">${rows.map(r=>{ const m=onlineMag(r.magasin), k=key(r.magasin), win=r===first;
    return `<li class="cmp${win?' win':''}${r.stale||r.stock==='rupture'?' stale':''}"><i class="lg" style="background:${ensColor(k)}">${esc(ensShort(k,r.magasin))}</i><span class="grow"><strong>${esc(r.magasin)}${olBadge(m)}</strong><small class="muted">🚚 ${esc(olShip(m))}</small><small class="muted">Relevé le ${shortDay(r.day)}${r.stock==='rupture'?' · rupture de stock':r.stock?' · en stock':''}</small>${r.lien||(m&&m.siteWeb)?`<a class="link" href="${esc(r.lien||m.siteWeb)}" target="_blank" rel="noopener">Voir sur le site ↗</a>`:''}${win?'<span class="tagwin">Le moins cher</span>':''}</span>
      <span class="pr"><b>${p.quantite?fmtUnit(p,r.prix):fmtPrice(r.prix)}</b><small>${fmtPrice(r.prix)}</small></span></li>`; }).join('')}</ul>`
    :`<p class="muted">Aucun prix en ligne pour l’instant.</p>`}
  <p class="note u10">Les sites marqués « Pros » vendent aux professionnels. « Rappel » : un commercial rappelle pour valider la commande.</p>`);
}
function prixProdDialog(id,fam=false){
  const p=PRODUITS.find(x=>x.id===id); if(!p) return;
  if(prixState.mode==='ligne'&&curH().startsWith('#/prix')) return prixProdDialogOnline(p);
  const com=prixCom();
  const sib=PRODUITS.filter(x=>x.quantite&&key(x.nom)===key(p.nom));
  const prods=fam&&p.quantite?sib:[p];
  const rows=prods.flatMap(x=>priceRows(x.id,com).map(r=>Object.assign({p:x,u:unitPrice(x,r.prix)},r)));
  rows.sort((a,z)=>a.odd-z.odd||a.stale-z.stale||(fam?a.u-z.u:a.prix-z.prix));
  const ref=rows.find(r=>!r.odd&&!r.stale), refv=ref?(fam?ref.u:ref.prix):null;
  openDialog(`<header><div class="pdhead">${prodImg(p,'pimg md')}<div><h2 id="dlgTitle">${esc(p.nom)}</h2><p class="u14 note">${fam?'Tous formats confondus, au '+unitLbl(p).replace('le ',''):esc(p.format)}${regMax(p)!==null?' · maximum légal '+fmtPrice(regMax(p)):''}</p></div></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  ${sib.length>1?`<div class="seg fmtseg"><button data-prixfam="${esc(p.id)}" data-f="0" aria-pressed="${!fam}">Ce format</button><button data-prixfam="${esc(p.id)}" data-f="1" aria-pressed="${fam}">Tous formats (${unitLbl(p).replace('le ','au ').replace('la ','à la ')})</button></div>`:''}
  ${rows.length?`<ul class="cmplist">${rows.map(r=>{ const v=fam?r.u:r.prix, d=refv&&v>refv+.0001?Math.round((v/refv-1)*100):0, e=ensOf(r.magasin), mine=me()&&r.owner===me().id, conf=myConfirm(r.id), win=r===ref;
    return `<li class="cmp${win?' win':''}${r.odd?' odd':''}${r.stale?' stale':''}"><i class="lg" style="background:${e?ensColor(e):'#8a7a6a'}">${esc(e?ensShort(e,r.magasin):ensInitials(r.magasin))}</i><span class="grow"><strong>${esc(r.magasin)}</strong><small class="muted">${fam?esc(r.p.format)+' · ':''}${priceDays(r)?'il y a '+priceDays(r)+' j':'aujourd’hui'}${r.odd?' · à vérifier':''}${r.over?' · au-dessus du maximum':''}</small>${r.photo?`<button class="linkbtn link phbtn" data-prixphoto="${esc(r.id)}">📷 Voir la photo</button>`:''}${win?'<span class="tagwin">Le moins cher</span>':''}</span>
      <span class="pr"><b>${fam||p.quantite?fmtUnit(r.p,r.prix):fmtPrice(r.prix)}</b><small>${d?`<span class="plus">+${d} %</span> `:''}${fmtPrice(r.prix)}</small>${mine?'':`<button class="linkbtn link" data-confprix="${esc(r.id)}" aria-pressed="${!!conf}">${conf?'✓ Confirmé':'Je confirme'}</button>`}</span></li>`; }).join('')}</ul>`
    :`<p class="muted">Aucun prix pour l’instant. Vous l’avez vu en magasin ?</p>`}
  <div class="bandbtns u10"><button class="btn btn-sun" data-prixform="${esc(p.id)}">${ic('plus')}Signaler un prix</button><button class="btn btn-ghost" data-panieradd="${esc(p.id)}">${PANIER[p.id]?'✓ Dans mon panier':'🧺 Ajouter au panier'}</button></div>`);
}
/* ---------- Étape 2 : photos des prix et demandes de produits ---------- */
// Réduit la photo (1280 px max, JPEG) puis l'envoie dans la médiathèque Wix ; renvoie son adresse.
async function shrinkImage(file,max=1280,q=.72){
  const url=URL.createObjectURL(file);
  try{ const img=await new Promise((ok,ko)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=ko; i.src=url; });
    const k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)), c=document.createElement('canvas');
    c.width=Math.round(img.naturalWidth*k); c.height=Math.round(img.naturalHeight*k); c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    return await new Promise(ok=>c.toBlob(ok,'image/jpeg',q)); }finally{ URL.revokeObjectURL(url); }
}
async function uploadPhoto(file,prefix){
  if(!/^image\//.test(file.type)) throw new Error('not image');
  const blob=await shrinkImage(file); if(!blob||blob.size>4e6) throw new Error('too big');
  const name=`${prefix}-${isoDay(TODAY)}-${Math.random().toString(36).slice(2,8)}.jpg`;
  const g=await call('POST','/ricos/v1/ricos-document/generate-file-upload-url',{mimeType:'image/jpeg',fileName:name});
  const r=await fetch(g.uploadUrl,{method:'PUT',headers:{'Content-Type':'image/jpeg'},body:blob}); if(!r.ok) throw new Error('upload '+r.status);
  const j=await r.json(); const u=j&&j.file&&j.file.url; if(!/^https:\/\/static\.wixstatic\.com\//.test(u||'')) throw new Error('no url'); return u;
}
function photoDialog(id){
  const r=RELEVES.find(x=>x.id===id); if(!r||!r.photo) return; const p=PRODUITS.find(x=>x.id===r.produit);
  openDialog(`<header><div><h2 id="dlgTitle">📷 ${esc(p?p.nom+' '+p.format:'Photo du prix')}</h2><p class="u14 note">${fmtPrice(r.prix)} · ${esc(r.magasin)} · ${fmt(r.day)} · par ${esc(r.pseudo)}</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <img class="pricephoto" src="${esc(r.photo)}" alt="Photo du prix envoyée par ${esc(r.pseudo)}">`);
}
function demandeProduitDialog(q=''){
  if(!me()){ requireLogin('Connectez-vous pour demander l’ajout d’un produit.',()=>demandeProduitDialog(q)); return; }
  openDialog(`<header><div><h2 id="dlgTitle">Demander un produit</h2><p class="u14 note">Un produit du quotidien manque ? Dites-nous lequel : nous l’ajouterons après vérification.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="demProdForm">
    <label>Produit<input name="nom" required maxlength="80" value="${esc(q)}" placeholder="Ex. Lait en poudre, huile de palme…"></label>
    <div class="two"><label>Format<input name="format" maxlength="40" placeholder="Ex. 400 g, 5 L, paquet de 10"></label><label>Catégorie<select name="categorie">${['Alimentation','Boissons','Hygiène','Maison','Bébé','Autre'].map(c=>`<option>${c}</option>`).join('')}</select></label></div>
    <label>Magasin où vous l’achetez <small class="muted">(facultatif)</small><input name="magasin" maxlength="80"></label>
    <label>Commentaire <small class="muted">(facultatif)</small><textarea name="commentaire" maxlength="300" rows="2"></textarea></label>
    <button class="btn btn-primary" type="submit">Envoyer la demande</button>
  </form>`);
}
async function sendDemandeProduit(f){
  const d=Object.fromEntries(new FormData(f)); const nom=String(d.nom||'').trim(); if(!nom) return;
  if(DEM_PRODUITS.some(x=>x.statut==='En attente'&&key(x.nom)===key(nom)&&key(x.format)===key(d.format||''))){ dlg.close(); toast('Ce produit est déjà demandé : merci, nous nous en occupons.'); return; }
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
  const data={nom,format:String(d.format||'').trim(),categorie:d.categorie||'',magasin:String(d.magasin||'').trim(),commentaire:String(d.commentaire||'').trim(),pseudo:me().name||'',statut:'En attente'};
  try{ const r=await sendToWix('DemandesProduits',data); DEM_PRODUITS.unshift(Object.assign({id:r.dataItem&&r.dataItem.id,cat:data.categorie,comment:data.commentaire,owner:me().id,at:new Date()},data)); dlg.close(); refresh(); toast('Merci ! Votre demande est envoyée.'); }
  catch(ex){ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer la demande'; toast(ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); }
}
function prixDialog(prodId){
  if(!me()){ requireLogin('Connectez-vous pour signaler un prix : chaque relevé confirmé vous rapporte '+PRICE_RULES.points+' points.',()=>prixDialog(prodId)); return; }
  const shops=[...new Set([...MAGASINS_PRIX.filter(m=>!m.enLigne).map(m=>m.nom),...B.filter(isShop).map(b=>b.name)])].sort((a,z)=>a.localeCompare(z,'fr'));
  openDialog(`<header><div><h2 id="dlgTitle">Signaler un prix</h2><p class="u14 note">Le prix que vous avez vu en rayon ou sur le ticket de caisse.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="prixForm">
    <label>Produit<select name="produit" required>${PRODUITS.map(p=>`<option value="${esc(p.id)}"${p.id===prodId?' selected':''}>${p.emoji} ${esc(p.nom)} (${esc(p.format)})</option>`).join('')}</select></label>
    <label>Magasin<input name="magasin" list="prixShops" required maxlength="80" placeholder="Ex. Sodifram Kawéni, douka de mon quartier…"><datalist id="prixShops">${shops.map(s=>`<option value="${esc(s)}">`).join('')}</datalist></label>
    <div class="two"><label>Commune${communeSelect('commune','')}</label><label>Prix (€)<input name="prix" type="number" inputmode="decimal" min="0.05" max="9999" step="0.01" required placeholder="Ex. 8,90"></label></div>
    <label>Date du relevé<input name="date" type="date" required value="${isoDay(TODAY)}" max="${isoDay(TODAY)}"></label>
    <label class="photopick">📷 Photo de l’étiquette ou du ticket <small class="muted">(facultatif, recommandé)</small><input name="photo" type="file" accept="image/*" capture="environment"></label>
    <div class="photoprev" id="prixPrev" hidden></div>
    <p class="note">Avec une photo, votre prix est vérifié plus vite. Photographiez seulement l’étiquette ou le ticket, sans personne dessus.</p>
    <p class="note err" id="prixErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer le prix</button>
  </form>`);
  const f=document.getElementById('prixForm');
  f.photo.addEventListener('change',()=>{ const fl=f.photo.files[0], pv=document.getElementById('prixPrev'); if(!fl){ pv.hidden=true; pv.innerHTML=''; return; } pv.hidden=false; pv.innerHTML=`<img src="${URL.createObjectURL(fl)}" alt="Aperçu de la photo">`; });
  f.magasin.addEventListener('change',()=>{ const m=MAGASINS_PRIX.find(x=>key(x.nom)===key(f.magasin.value))||B.find(b=>key(b.name)===key(f.magasin.value)); const c=m&&(m.commune||''); if(c&&!f.commune.value) f.commune.value=c; });
}
async function sendPrix(f){
  const d=Object.fromEntries(new FormData(f)), err=document.getElementById('prixErr');
  const prix=Math.round(parseFloat(String(d.prix).replace(',','.'))*100)/100;
  if(!(prix>0&&prix<10000)){ err.textContent='Indiquez un prix valide.'; return; }
  const today=RELEVES.filter(r=>r.owner===me().id&&+r.at>=Date.now()-DAY).length;
  if(today>=PRICE_RULES.perDay){ err.textContent=`Vous avez déjà signalé ${PRICE_RULES.perDay} prix aujourd’hui : merci ! Revenez demain.`; return; }
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
  const data={produit:d.produit,magasin:String(d.magasin).trim(),commune:d.commune||'',prix,date:d.date,pseudo:me().name};
  try{
    const fl=f.photo&&f.photo.files[0];
    if(fl){ btn.textContent='Envoi de la photo…'; try{ data.photo=await uploadPhoto(fl,'prix'); }catch(px){ console.warn(px); err.textContent='La photo n’a pas pu être envoyée : le prix part sans photo.'; } btn.textContent='Envoi…'; }
    const r=await sendToWix('RelevesPrix',data);
    RELEVES.push({id:r.dataItem&&r.dataItem.id,produit:data.produit,magasin:data.magasin,commune:data.commune,prix,day:dateFrom(data.date)||TODAY,pseudo:data.pseudo,owner:me().id,at:new Date(),photo:data.photo||''});
    dlg.close(); refresh(); toast('Merci ! Votre prix est en ligne. Il vous rapportera '+PRICE_RULES.points+' points dès qu’un autre membre le confirmera.');
  }catch(ex){ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer le prix'; toast(ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); }
}
async function toggleConfirmPrix(id){
  const c=myConfirm(id);
  if(c){ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(c.id)}?dataCollectionId=ConfirmationsPrix`); CONFIRMS=CONFIRMS.filter(x=>x!==c); return false; }
  const r=await sendToWix('ConfirmationsPrix',{releve:id});
  CONFIRMS.push({id:r.dataItem&&r.dataItem.id,releve:id,owner:me().id,at:new Date()}); return true;
}
// Page Contrôle : prix à vérifier et relevés masqués.
function pricesAudit(){
  const odd=PRODUITS.flatMap(p=>priceRows(p.id).filter(r=>r.odd).map(r=>Object.assign({p},r)));
  const hidden=RELEVES.filter(r=>PRICE_HIDDEN[r.id]);
  const withPhoto=RELEVES.filter(r=>r.photo&&!PRICE_HIDDEN[r.id]&&!confirmersOf(r.id).size).sort((a,z)=>z.at-a.at);
  const dem=DEM_PRODUITS.filter(x=>x.statut==='En attente');
  return `<div class="head u13"><div><h2>📷 Prix avec photo à valider</h2><p class="muted">Valider confirme le prix (le membre gagne ses points) ; Masquer le retire.</p></div></div>
    ${withPhoto.length?`<div class="list">${withPhoto.map(r=>{ const p=PRODUITS.find(x=>x.id===r.produit); return `<div class="li"><a href="${esc(r.photo)}" target="_blank" rel="noopener"><img class="phthumb" src="${esc(r.photo)}" alt="Photo du prix"></a><div class="grow"><strong>${p?esc(p.nom+' '+p.format):'Produit'} : ${fmtPrice(r.prix)}</strong><small>${esc(r.magasin)} · par ${esc(r.pseudo)} · ${fmt(r.day)}</small></div>${r.owner===(me()&&me().id)?'':`<button class="btn btn-primary btn-sm" data-confprix="${esc(r.id)}">Valider</button>`}<button class="btn btn-ghost btn-sm" data-hideprix="${esc(r.id)}">Masquer</button></div>`; }).join('')}</div>`:'<p class="muted">Aucune photo en attente.</p>'}
    <div class="head u13"><div><h2>🛒 Produits demandés par les membres</h2><p class="muted">Pour en ajouter un : collection ProduitsSuivis du CMS, puis passez la demande à « Ajouté » dans DemandesProduits.</p></div></div>
    ${dem.length?`<div class="list">${dem.map(x=>`<div class="li"><div class="grow"><strong>${esc(x.nom)}${x.format?' · '+esc(x.format):''}</strong><small>${esc(x.cat)}${x.magasin?' · vu chez '+esc(x.magasin):''} · par ${esc(x.pseudo)} · ${ago(x.at)}${x.comment?'<br>'+esc(x.comment):''}</small></div></div>`).join('')}</div>`:'<p class="muted">Aucune demande en attente.</p>'}
    <div class="head u13"><div><h2>Prix à vérifier</h2><p class="muted">${RELEVES.length} relevé${RELEVES.length>1?'s':''} de prix au total. Un prix masqué n’apparaît plus nulle part.</p></div></div>
    ${odd.length?`<div class="list">${odd.map(r=>`<div class="li"><div class="grow"><strong>${r.p.emoji} ${esc(r.p.nom)} : ${fmtPrice(r.prix)}</strong><small>${esc(r.magasin)} · par ${esc(r.pseudo)} · ${fmt(r.day)}</small></div><button class="btn btn-ghost btn-sm" data-hideprix="${esc(r.id)}">Masquer</button></div>`).join('')}</div>`:'<p class="muted">Aucun prix suspect pour le moment.</p>'}
    ${hidden.length?`<details class="card u10"><summary><strong>${hidden.length} relevé${hidden.length>1?'s':''} masqué${hidden.length>1?'s':''}</strong></summary><div class="list u10">${hidden.map(r=>`<div class="li"><div class="grow"><strong>${fmtPrice(r.prix)} · ${esc(r.magasin)}</strong><small>par ${esc(r.pseudo)} · ${fmt(r.day)}</small></div><button class="btn btn-ghost btn-sm" data-showprix="${esc(r.id)}">Réafficher</button></div>`).join('')}</div></details>`:''}`;
}

/* Page Événements : « À l'affiche » (prochain événement + compte à rebours), calendrier du mois, mosaïque. */
const EV_TAGS=[[/concert|festival|jazz|danse|th[ée]âtre|spectacle|soir[ée]e|contes/i,'🎤 Sortie','sortie'],[/marche|course|\bkm\b|rando|trail|sport|fitness/i,'🏃 Sport','sport'],[/mangrove|plantation|visite|nature|propret[ée]|novembre vert|donnerie/i,'🌿 Nature','nature'],[/sant[ée]|diab/i,'❤️ Santé','sante'],[/shopping|march[ée]|momojou|braderie|vente/i,'🛍️ Shopping & fête','shop'],[/atelier|poterie|formation|caf[ée] of/i,'🎨 Atelier','atelier']];
const evTag=e=>{ const t=EV_TAGS.find(([re])=>re.test(e.title)); return t?{label:t[1],k:t[2]}:null; };
const evFree=e=>/gratuit/i.test(e.desc);
const evPills=e=>{ const t=evTag(e); return (t?`<span class="pill evt-${t.k}">${t.label}</span>`:'')+(evFree(e)?'<span class="pill evfree">Gratuit</span>':''); };
const evEnd=e=>e.end&&e.end>e.date?e.end:e.date;
const evOn=(e,d)=>e.date<=d&&evEnd(e)>=d;
const evWhere=e=>[e.place,e.commune?comBy(e.commune).name:e.communeName].filter(Boolean).join(', ');
const evWhen=e=>e.end&&e.end>e.date?`Du ${e.date.getDate()}${e.date.getMonth()!==e.end.getMonth()?' '+MONTHS[e.date.getMonth()]:''} au ${e.end.getDate()} ${MONTHS[e.end.getMonth()]}`:e.date.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'');
// Fichier agenda (.ics) : journée entière, pour l'ajouter au calendrier du téléphone.
function icsHref(e){
  const d=x=>isoDay(x).replace(/-/g,''), end=new Date(evEnd(e)); end.setDate(end.getDate()+1);
  const clean=t=>String(t||'').replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,' ');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bonszahe//FR','BEGIN:VEVENT',`UID:${e.id}@bonszahe.com`,`DTSTAMP:${d(TODAY)}T000000Z`,`DTSTART;VALUE=DATE:${d(e.date)}`,`DTEND;VALUE=DATE:${d(end)}`,`SUMMARY:${clean(e.title)}`,`LOCATION:${clean(evWhere(e))}`,`DESCRIPTION:${clean((e.time?e.time+' – ':'')+e.desc+(e.link?' '+e.link:''))}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
}
const icsBtn=(e,cls='btn btn-ghost btn-sm')=>`<a class="${cls}" href="${icsHref(e)}" download="${esc(slugify(e.title)||'evenement')}.ics">📅 Ajouter à mon agenda</a>`;
function evHero(e){
  const n=Math.round((e.date-TODAY)/DAY), live=evOn(e,TODAY);
  const cd=live?'<b>En cours</b>':n===0?'<b>Aujourd’hui</b>':n===1?'<b>Demain</b>':`<b>J-${n}</b>`;
  return `<div class="evhero"${e.img?` style="--evimg:url('${esc(e.img)}')"`:''}>
    <span class="evkick">★ À l’affiche</span>
    <div class="evcd">${cd}<small>${esc(evWhen(e))}</small></div>
    <h2>${esc(e.title)}</h2>
    <p>${[evWhere(e)&&'📍 '+esc(evWhere(e)),e.time&&'🕒 '+esc(e.time)].filter(Boolean).join(' · ')}</p>
    <div class="evhbtns">${e.link?`<a class="btn btn-sun btn-sm" href="${esc(e.link)}" target="_blank" rel="noopener">En savoir plus</a>`:''}<button class="btn btn-sm evglass" data-evt="${esc(e.id)}">Détails</button>${icsBtn(e,'btn btn-sm evglass')}</div>
  </div>`;
}
function evCalendar(list,mk,sel,com){
  const [y,m]=mk.split('-').map(Number), first=new Date(y,m-1,1), days=new Date(y,m,0).getDate(), pad=(first.getDay()+6)%7;
  const prev=monthKey(new Date(y,m-2,1)), next=monthKey(new Date(y,m,1));
  const q=k=>`#/evenements?m=${k}${com?'&c='+com:''}`;
  let cells=['L','M','M','J','V','S','D'].map(x=>`<span class="h">${x}</span>`).join('')+'<span></span>'.repeat(pad);
  for(let i=1;i<=days;i++){ const d=new Date(y,m-1,i), n=list.filter(e=>evOn(e,d)).length, k=isoDay(d);
    cells+=n?`<a class="c e${sel===k?' sel':''}${+d===+TODAY?' today':''}" href="${q(mk)}&d=${k}" aria-label="${i} ${MONTHS[m-1]} : ${n} événement${n>1?'s':''}">${i}<i>${'<b></b>'.repeat(Math.min(n,3))}</i></a>`:`<span class="c${+d===+TODAY?' today':''}${d<TODAY?' past':''}">${i}</span>`; }
  return `<div class="evcal"><div class="ch"><a class="iconbtn" href="${q(prev)}" aria-label="Mois précédent">‹</a><h2>${MONTHS[m-1].charAt(0).toUpperCase()+MONTHS[m-1].slice(1)} ${y}</h2><a class="iconbtn" href="${q(next)}" aria-label="Mois suivant">›</a></div><div class="g">${cells}</div></div>`;
}
const evTile=(e,big)=>`<button class="evtile${big?' big':''}" data-evt="${esc(e.id)}"><span class="when">${esc(evWhen(e))}${e.time&&e.time.length<14?' · '+esc(e.time):''}</span><strong>${esc(e.title)}</strong>${evWhere(e)?`<span class="where">📍 ${esc(evWhere(e))}</span>`:''}<span class="pills">${evPills(e)}</span></button>`;
function eventDialog(id){ const e=EVENTS.find(x=>x.id===id); if(!e) return;
  openDialog(`<header><div><h2 id="dlgTitle">${esc(e.title)}</h2><p class="u14 note">${esc(evWhen(e))}${e.time?' · '+esc(e.time):''}</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>${eventCard(e)}<div class="bandbtns u10">${icsBtn(e)}</div>`); }
/* ---------- Frise horizontale des prochains événements ---------- */
const evShortDay=d=>d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'');
// Frise horizontale qui défile : cartes alternées au-dessus / au-dessous de la ligne.
function evTimelineA(list){
  const items=list.slice(0,14);
  return `<section class="tla"><div class="head"><h2>La frise des prochaines semaines</h2><span class="muted">Faites glisser →</span></div>
    <div class="tla-track"><div class="tla-line" style="--w:${items.length*214+110}px"></div>
      <div class="tla-now"><span>Aujourd’hui</span></div>
      ${items.map((e,i)=>`<button class="tla-item ${i%2?'down':'up'}" data-evt="${esc(e.id)}"><span class="tla-dot"></span><span class="tla-card"><span class="tla-date">${esc(evShortDay(e.date))}</span><strong>${esc(e.title)}</strong><small>📍 ${esc(e.commune?comBy(e.commune).name:e.communeName||'Mayotte')}</small></span></button>`).join('')}
    </div></section>`;
}
/* ---------- Blog : articles Wix (collection « Articles ») + articles TRyholo, présentés en mosaïque et en rayons par thème ---------- */
// État des articles TRyholo : 'wait' (en cours), 'ok' (lus), 'embed' (format illisible : on affiche leur module tel quel), 'off'.
let HOLO_STATE='wait', HOLO_ARTS=[], WIX_ARTS=[];
function mergeBlog(){ ARTICLES=window.BZSEO?BZSEO.mergeArticles(WIX_ARTS,HOLO_ARTS):WIX_ARTS; }
async function loadHolo(){
  if(!window.BZSEO){ HOLO_STATE='off'; return; }
  try{
    // Sur bonszahe.com, la liste passe par notre serveur ; sur la copie Wix, on lit directement le script TRyholo.
    let list=null;
    if(PATHMODE){ const r=await fetch('/api/holo-articles'); const j=await r.json(); list=j.ok?j.articles:null; }
    else{ const r=await fetch(BZSEO.HOLO_SRC); list=BZSEO.holoParse(await r.text()); }
    if(list){ HOLO_ARTS=BZSEO.holoFrom(list,TODAY); HOLO_STATE='ok'; } else HOLO_STATE='embed';
  }catch(e){ console.warn('Articles TRyholo indisponibles',e); HOLO_STATE='embed'; }
  mergeBlog();
  const p=curH().slice(1).split(/[/?]/).filter(Boolean)[0]; if(p==='blog') refresh();
}
const artBy=slug=>ARTICLES.find(a=>a.slug===slug);
const artUrl=a=>pageUrl('#/blog/'+a.slug);
const artDate=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
const artMeta=a=>`<span>${artDate(a.date)}</span><i class="dot"></i><span>${BZSEO.readMin(a)} min de lecture</span>`;
const blogTheme=s=>BZSEO.themeBy(s)||BZSEO.themeBy('pratique');
const ART_CV={courses:'alimentation',fetes:'beaute','bons-plans':'shopping',commerces:'maison',diaspora:'high-tech',pratique:'loisirs'};
const artCv=a=>'cv-'+(ART_CV[a.theme]||'loisirs');
const artBiz=a=>(a.biz||[]).map(x=>B.find(b=>b.slug===slugify(x)||key(b.name)===key(x))).filter((b,i,l)=>b&&l.indexOf(b)===i);
// Tuile de la mosaïque : image (ou couverture colorée), thème, titre, date et temps de lecture.
function artTile(a,cls=''){
  const t=blogTheme(a.theme), big=cls.includes('big');
  return `<a class="atile ${cls}" href="#/blog/${esc(a.slug)}">
    <span class="acv cv ${artCv(a)}">${a.img?`<img src="${esc(a.img)}" alt="" loading="${big?'eager':'lazy'}" onerror="this.remove()">`:''}</span>
    <span class="atxt"><span class="ath">${t.emoji} ${esc(t.name)}</span><span class="att">${esc(a.title)}</span>${big&&(a.summary||a.text)?`<span class="aexc">${esc(BZSEO.artDesc(a))}</span>`:''}<span class="ameta">${artMeta(a)}</span></span>
  </a>`;
}
function artBento(l){
  const cls=['big','','','wide'];
  return `<div class="abento n${Math.min(l.length,4)}">${l.slice(0,4).map((a,i)=>artTile(a,cls[i])).join('')}</div>`;
}
let blogQ='';
function blogResults(theme){
  const q=norm(blogQ.trim()), t=theme&&BZSEO.themeBy(theme);
  if(!q&&!t){
    const themes=BZSEO.BLOG_THEMES.map(x=>({t:x,l:ARTICLES.filter(a=>a.theme===x.slug)})).filter(x=>x.l.length);
    return `${artBento(ARTICLES)}
      ${themes.length>1?`<div class="athemes">${themes.map(({t,l})=>`<a class="athc" href="#/blog?theme=${t.slug}"><span class="e">${t.emoji}</span><b>${esc(t.name)}</b><small>${l.length} article${l.length>1?'s':''}</small></a>`).join('')}</div>`:''}
      ${ARTICLES.length>4?themes.filter(x=>x.l.length>=2).map(({t,l})=>`<section class="arayon"><div class="asec"><h2>${t.emoji} ${esc(t.name)}</h2><a class="link" href="#/blog?theme=${t.slug}">Tout voir (${l.length})</a></div><div class="arail">${l.map(a=>artTile(a)).join('')}</div></section>`).join(''):''}`;
  }
  const list=ARTICLES.filter(a=>(!t||a.theme===t.slug)&&(!q||norm(a.title+' '+a.summary+' '+a.text+' '+blogTheme(a.theme).name).includes(q)));
  const what=[t?t.name:'',q?`« ${esc(blogQ.trim())} »`:''].filter(Boolean).join(' · ');
  return `<div class="acount"><span><b>${list.length} article${list.length>1?'s':''}</b> · ${what}</span><a class="link" href="#/blog" data-blogclear>Tout effacer</a></div>
    ${list.length?`<div class="agrid">${list.map(a=>artTile(a)).join('')}</div>`:empty('Aucun article trouvé','Essayez un autre mot ou un autre thème.','<a class="btn btn-primary" href="#/blog" data-blogclear>Voir tous les articles</a>')}`;
}
function pageBlog(params){
  const theme=BZSEO.themeBy(params.get('theme')||'')?params.get('theme'):'';
  if(params.has('q')) blogQ=params.get('q');
  const t=theme&&BZSEO.themeBy(theme);
  const wait=!ARTICLES.length&&HOLO_STATE==='wait';
  return `<div class="wrap blog">
    ${t?backBtn('#/blog','Tous les thèmes'):''}
    <div class="ahead"><div class="ahtxt"><span class="akick">${t?'Le blog · thème':'Le blog'}</span><h1>${t?`${t.emoji} ${esc(t.name)}`:'Acheter malin à Mayotte'}</h1><p class="muted">Guides, conseils et portraits des commerces de l’île, pour les habitants comme pour la diaspora.</p></div>
      ${ARTICLES.length?`<form class="field asearch" role="search" data-blogsearch>${ic('search')}<label class="sr" for="blogq">Rechercher un article</label><input id="blogq" type="search" placeholder="Rechercher : noël, prix, colis…" value="${esc(blogQ)}" autocomplete="off"></form>`:''}</div>
    <div id="blogRes" data-theme="${theme}">${wait?'<p class="muted u13">Chargement des articles…</p>':ARTICLES.length?blogResults(theme):''}</div>
    ${!ARTICLES.length&&!wait&&HOLO_STATE!=='embed'?empty('Les premiers articles arrivent bientôt','Guides pratiques, bons plans de saison et portraits des commerces de l’île : revenez très vite !','<a class="btn btn-primary" href="#/codes">Voir les bons plans du moment</a>'):''}
    ${HOLO_STATE==='embed'?'<div id="holo-blog" class="holoembed"></div>':''}
    <div class="u8"></div>
  </div>`;
}
// Module TRyholo d'origine, utilisé seulement si leur liste n'a pas pu être lue.
function mountHoloEmbed(){
  const box=document.getElementById('holo-blog'); if(!box||box.dataset.on) return; box.dataset.on='1';
  const s=document.createElement('script'); s.src=BZSEO.HOLO_SRC+'?t='+Date.now(); s.defer=true; document.body.appendChild(s);
}
function pageArticle(a){
  if(!a) return notFound('Article introuvable',HOLO_STATE==='wait'?'Chargement des articles…':'Cet article n’existe pas ou n’est plus en ligne.','<a class="btn btn-primary" href="#/blog">Voir tous les articles</a>','#/blog');
  const url=artUrl(a), biz=artBiz(a), t=blogTheme(a.theme);
  const more=[...ARTICLES.filter(x=>x!==a&&x.theme===a.theme),...ARTICLES.filter(x=>x!==a&&x.theme!==a.theme)].slice(0,3);
  return `<div class="aprog" aria-hidden="true"><i id="aprog"></i></div><div class="wrap">
    ${backBtn('#/blog','Tous les articles')}
    <article class="post">
      <header class="posthead">
        <a class="pill athpill" href="#/blog?theme=${t.slug}">${t.emoji} ${esc(t.name)}</a>
        <h1>${esc(a.title)}</h1>
        ${a.summary?`<p class="postlead">${esc(a.summary)}</p>`:''}
        <p class="ameta">${a.author?`<span>Par ${esc(a.author)}</span><i class="dot"></i>`:''}${artMeta(a)}</p>
      </header>
      ${a.img?`<figure class="postimg"><img src="${esc(a.img)}" alt="" onerror="this.parentNode.remove()"></figure>`:''}
      <div class="prose">${a.html||'<p class="muted">Le texte de cet article arrive bientôt.</p>'}</div>
      <div class="postshare"><span class="muted">Partager</span>
        <a class="btn btn-wa btn-sm" href="${waHref(`${a.title} 👉 ${url}`)}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn-ghost btn-sm" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a>
        <button class="btn btn-ghost btn-sm" data-copylink="${esc(url)}">${ic('copy')}Copier le lien</button></div>
      <div class="apromo"><div><h3>Les bons plans du moment</h3><p>${activeCodes().length} codes promo et offres des commerces de Mayotte, vérifiés par la communauté.</p></div><a class="btn btn-primary" href="#/codes">Voir les bons plans</a></div>
    </article>
    ${biz.length?`<section class="blogsec"><div class="head"><div><h2>Les entreprises de l’article</h2><p class="muted">Leurs codes promo et bons plans du moment.</p></div></div><div class="bizgrid">${biz.map(bizCard).join('')}</div></section>`:''}
    ${more.length?`<section class="blogsec"><div class="head"><div><h2>À lire aussi</h2></div><a class="link" href="#/blog">Tous les articles</a></div><div class="agrid">${more.map(x=>artTile(x)).join('')}</div></section>`:''}
    <div class="u8"></div>
  </div>`;
}
// Barre de progression de lecture
window.addEventListener('scroll',()=>{ const bar=document.getElementById('aprog'); if(!bar) return; const post=document.querySelector('.post'); if(!post) return;
  const r=post.getBoundingClientRect(), total=r.height-innerHeight*.6; bar.style.width=Math.max(0,Math.min(100,(-r.top+80)/Math.max(total,1)*100))+'%'; },{passive:true});
// Recherche instantanée
document.addEventListener('input',e=>{ if(e.target.id!=='blogq') return; blogQ=e.target.value; const res=document.getElementById('blogRes'); if(res) res.innerHTML=blogResults(res.dataset.theme); });
document.addEventListener('submit',e=>{ if(!e.target.matches('[data-blogsearch]')) return; e.preventDefault(); document.getElementById('blogq')?.blur(); });
document.addEventListener('click',e=>{ if(e.target.closest('[data-blogclear]')) blogQ=''; });

function pageEvents(params){
  const com=params.get('c')||'';
  const all=upcomingEvents();
  const list=all.filter(e=>!com||e.commune===com);
  const coms=[...new Set(all.map(e=>e.commune).filter(Boolean))].map(comBy).sort((a,z)=>a.name.localeCompare(z.name,'fr'));
  const hero=list[0];
  const mk=/^\d{4}-\d{2}$/.test(params.get('m')||'')?params.get('m'):monthKey(hero&&hero.date>TODAY?hero.date:TODAY);
  const selD=/^\d{4}-\d{2}-\d{2}$/.test(params.get('d')||'')?params.get('d'):'';
  const [y,m]=mk.split('-').map(Number), mStart=new Date(y,m-1,1), mEnd=new Date(y,m,0);
  const inMonth=list.filter(e=>e.date<=mEnd&&evEnd(e)>=mStart);
  const dayList=selD?list.filter(e=>evOn(e,dateFrom(selD))):[];
  const shown=selD?dayList:inMonth;
  const title=selD?dateFrom(selD).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'Tous les événements de '+MONTHS[m-1];
  return `<div class="wrap">
    ${all.length?'':backBtn('#/')}<div class="pagehead"><h1>Événements à Mayotte</h1><p class="muted">Marchés, fêtes, concerts, sorties nature et animations de l’île.</p></div>
    ${coms.length>1?`<div class="chips" role="group" aria-label="Filtrer par commune"><a class="chip" href="#/evenements?m=${mk}" aria-pressed="${!com}">Toutes les communes</a>${coms.map(c=>`<a class="chip" href="#/evenements?m=${mk}&c=${c.slug}" aria-pressed="${com===c.slug}">${esc(c.name)}</a>`).join('')}</div>`:''}
    ${list.length?`<div class="evtop u13">${evHero(hero)}${evCalendar(list,mk,selD,com)}</div>${list.length>1?evTimelineA(list):''}
    <div class="head evlisthead"><h2>${esc(title.charAt(0).toUpperCase()+title.slice(1))}</h2>${selD?`<a class="link" href="#/evenements?m=${mk}${com?'&c='+com:''}">Voir tout le mois</a>`:`<span class="muted">${plural(shown.length,'événement','événements')}</span>`}</div>
    ${shown.length?`<div class="evbento">${shown.map((e,i)=>evTile(e,i===0&&shown.length>2)).join('')}</div>`:`<p class="muted">Aucun événement ${selD?'ce jour-là':'ce mois-ci'}${com?' dans cette commune':''}. Touchez un jour marqué d’un point dans le calendrier.</p>`}`:
      empty('Aucun événement à venir pour l’instant','Vous organisez un marché, une vente privée ou une animation ? Faites-le savoir à la communauté.',`<button class="btn btn-primary" data-claim="">Annoncer un événement</button>`)}
    <div class="u8"></div>
  </div>`;
}

/* ---------- Carte interactive ---------- */
let mapSel='';
const bizIn = slug => B.filter(b=>b.commune===slug);
function centroid(poly){ let x=0,y=0; poly.forEach(p=>{x+=p[0];y+=p[1]}); return [x/poly.length,y/poly.length]; }
function mapWidget(){
  const zones=COMMUNES.map(c=>c.polys.map((poly,i)=>`<polygon class="zone${mapSel===c.slug?' on':''}" data-commune="${c.slug}" points="${poly.map(p=>p.join(',')).join(' ')}" ${i===0?`tabindex="0" role="button" aria-label="${esc(c.name)}, ${bizIn(c.slug).length} entreprise(s)" aria-pressed="${mapSel===c.slug}"`:'aria-hidden="true"'}><title>${esc(c.name)}</title></polygon>`).join('')).join('');
  const badges=COMMUNES.map(c=>{const n=bizIn(c.slug).length; if(!n) return ''; const [x,y]=centroid(c.polys[0]); return `<g class="badge" aria-hidden="true"><circle cx="${x}" cy="${y+46}" r="26"/><text x="${x}" y="${y+46}">${n}</text></g>`}).join('');
  return `<div class="mapwrap">
    <figure class="map"><img src="${MAP_SRC}" alt="Carte des 17 communes de Mayotte" width="1086" height="1448"><svg viewBox="0 0 1086 1448" role="group" aria-label="Communes de Mayotte">${zones}${badges}</svg></figure>
    <div class="mappanel" id="mapPanel" aria-live="polite">${mapPanel()}</div>
  </div>`;
}
function mapPanel(){
  const chips=`<div class="mapchips" role="group" aria-label="Choisir une commune">${[...COMMUNES].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(c=>`<button class="chip" data-commune="${c.slug}" aria-pressed="${mapSel===c.slug}">${esc(c.name)}${bizIn(c.slug).length?`<b>${bizIn(c.slug).length}</b>`:''}</button>`).join('')}</div>`;
  if(!mapSel){
    const online=B.filter(b=>!b.commune).length;
    return `<div><h3>Choisissez une commune</h3><p class="u14 muted">Touchez une commune sur la carte pour voir ses entreprises et leurs bons plans. Les pastilles jaunes indiquent le nombre d’entreprises référencées.</p></div>${chips}<p class="note">${online} entreprises vendent en ligne depuis l’extérieur de l’île et livrent à Mayotte.</p>`;
  }
  const c=comBy(mapSel), list=bizIn(mapSel), codes=activeCodes().filter(x=>bizBy(x.biz).commune===mapSel);
  const items=list.sort((a,z)=>dealsCount(z.slug)-dealsCount(a.slug)).map(b=>{const n=dealsCount(b.slug);return `<div class="li">${logo(b)}<a class="grow" href="#/entreprises/${b.slug}"><strong>${esc(b.name)}</strong><small>${esc(catBy(b.cat).name)}${n?', '+n+' bon'+(n>1?'s':'')+' plan'+(n>1?'s':''):''}</small></a><a class="btn btn-ghost btn-sm" href="#/entreprises/${b.slug}">Voir</a></div>`}).join('');
  return `<div><h3>${esc(c.name)}</h3><p class="u14 muted">${list.length?`${list.length} entreprise${list.length>1?'s':''} et ${codes.length} code${codes.length>1?'s':''} actif${codes.length>1?'s':''}`:'Aucune entreprise référencée pour l’instant'}</p></div>
  ${list.length?`<div class="list">${items}</div>`:empty(`Pas encore d’entreprise à ${esc(c.name)}`,'Vous en connaissez une ? Aidez-nous à compléter la carte.','<button class="btn btn-primary" data-claim="">Ajouter une entreprise</button>')}
  ${codes.length?`<a class="btn btn-sun" href="#/codes">Voir tous les codes promo</a>`:''}
  <details><summary class="u3 link">Changer de commune</summary><div class="u10">${chips}</div></details>`;
}
function selectCommune(slug){
  mapSel = mapSel===slug ? '' : slug;
  document.querySelectorAll('.map .zone').forEach(z=>{const on=z.dataset.commune===mapSel; z.classList.toggle('on',on); if(z.hasAttribute('tabindex')) z.setAttribute('aria-pressed',on);});
  const panel=document.getElementById('mapPanel'); if(panel) panel.innerHTML=mapPanel();
  if(mapSel && window.innerWidth<900 && panel) panel.scrollIntoView({behavior:'smooth',block:'start'});
}
/* ---------- Carte des magasins (OpenStreetMap + Leaflet) ---------- */
const isShop=b=>!!b.pos&&b.sale!=='en-ligne';
const storeOffers=b=>codesOf(b.slug).filter(c=>c.store).length;
const goLinks=(b,waze=true)=>`<a class="btn btn-primary btn-sm" href="https://www.google.com/maps/dir/?api=1&destination=${b.pos.lat},${b.pos.lng}" target="_blank" rel="noopener" data-track="itineraire" data-trackbiz="${b.slug}">${ic('pin')}Y aller</a>${waze?`<a class="btn btn-ghost btn-sm" href="https://waze.com/ul?ll=${b.pos.lat},${b.pos.lng}&navigate=yes" target="_blank" rel="noopener" data-track="itineraire" data-trackbiz="${b.slug}">Waze</a>`:''}`;
function kmBetween(a,z){ const R=6371,r=x=>x*Math.PI/180; const dLat=r(z.lat-a.lat),dLng=r(z.lng-a.lng);
  const h=Math.sin(dLat/2)**2+Math.cos(r(a.lat))*Math.cos(r(z.lat))*Math.sin(dLng/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
const fmtKm=km=>km<1?Math.max(10,Math.round(km*100)*10)+' m':km.toFixed(1).replace('.',',')+' km';
const LEAFLET='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const MAYOTTE_VIEW=[[-13.02,44.98],[-12.62,45.32]];
// Recadrages sans animation : Leaflet plante si la carte est retirée pendant un zoom animé.
const NOANIM={animate:false};
let leafletP=null;
function loadLeaflet(){
  if(window.L) return Promise.resolve(window.L);
  return leafletP||(leafletP=new Promise((ok,ko)=>{
    const css=document.createElement('link'); css.rel='stylesheet'; css.href=LEAFLET+'leaflet.min.css'; document.head.appendChild(css);
    const js=document.createElement('script'); js.src=LEAFLET+'leaflet.min.js'; js.onload=()=>ok(window.L); js.onerror=()=>{ leafletP=null; ko(new Error('Leaflet indisponible')); }; document.head.appendChild(js);
  }));
}
function baseMap(el,opts={}){
  const m=L.map(el,Object.assign({scrollWheelZoom:false},opts));
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
  m.fitBounds(MAYOTTE_VIEW,NOANIM); return m;
}
let mapState={com:'',focus:'',me:null}, storeMap=null, storeMarkers={}, meMarker=null;
function pageMap(params){
  mapState={com:params.get('c')||'',focus:params.get('b')||'',me:mapState.me,open:false};
  const shops=B.filter(isShop);
  const coms=new Set(shops.map(b=>b.commune).filter(Boolean));
  if(mapState.com) coms.add(mapState.com);
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>Carte des magasins</h1><p class="muted">Les boutiques de l’île, leurs offres en magasin et l’itinéraire pour y aller.</p></div>
    <div class="filters u13">
      <button class="btn btn-primary" id="nearMe" type="button">${ic('pin')}Autour de moi</button>
      <label class="sel"><span>Commune</span><select id="mapCom">${selOpts(communeOpts(coms),mapState.com)}</select></label>
      ${hoursKnown()>=SHOW_OPEN_FILTER?`<label class="check"><input type="checkbox" id="mapOpen"> Ouvert maintenant</label>`:''}
    </div>
    <p class="note" id="geoMsg" role="status"></p>
    <div class="storemap">
      <div class="leafwrap"><div id="storeMap" class="leaf" role="region" aria-label="Carte des magasins de Mayotte"></div></div>
      <div class="storelist"><p class="results" id="mapCount" aria-live="polite"></p><div class="list" id="mapList"></div></div>
    </div>
    <div class="u13" id="mapMissing"></div>
    <div class="u8"></div>
  </div>`;
}
const mapShops=()=>B.filter(b=>isShop(b)&&(!mapState.com||b.commune===mapState.com)&&(!mapState.open||isOpenNow(b)));
function drawMapList(){
  const list=mapShops().map(b=>({b,d:mapState.me?kmBetween(mapState.me,b.pos):null}));
  list.sort((x,z)=>x.d!=null?x.d-z.d:x.b.name.localeCompare(z.b.name,'fr'));
  const where=mapState.com?' à '+comBy(mapState.com).name:'';
  document.getElementById('mapCount').textContent=`${list.length} magasin${list.length>1?'s':''}${where}${mapState.me?', du plus proche au plus loin':''}`;
  document.getElementById('mapList').innerHTML=list.length?list.map(({b,d})=>{ const n=storeOffers(b), all=dealsCount(b.slug);
    return `<div class="li shop">${logo(b)}<div class="grow"><button class="linkbtn" data-focus="${b.slug}"><strong>${esc(b.name)}</strong></button><small>${openPill(b)}${[d!=null?fmtKm(d):'',b.commune?comBy(b.commune).name:'',n?n+' offre'+(n>1?'s':'')+' en magasin':all?all+' bon'+(all>1?'s':'')+' plan'+(all>1?'s':''):''].filter(Boolean).join(' · ')}</small></div><div class="shopacts"><a class="btn btn-ghost btn-sm" href="#/entreprises/${b.slug}">Voir</a>${goLinks(b,false)}</div></div>`; }).join(''):
    empty(mapState.com?`Pas encore de magasin placé à ${esc(comBy(mapState.com).name)}`:'Aucun magasin sur la carte pour l’instant','Les entreprises placent leur magasin depuis leur espace pro.','');
  const missing=B.filter(b=>!b.pos&&b.sale!=='en-ligne'&&(!mapState.com||b.commune===mapState.com));
  document.getElementById('mapMissing').innerHTML=missing.length?`<details class="card"><summary><strong>${missing.length} entreprise${missing.length>1?'s':''} pas encore placée${missing.length>1?'s':''} sur la carte</strong></summary>
    <div class="list u10">${missing.map(b=>`<a class="li" href="#/entreprises/${b.slug}">${logo(b)}<div class="grow"><strong>${esc(b.name)}</strong><small>${b.commune?esc(comBy(b.commune).name):'Commune à préciser'}</small></div></a>`).join('')}</div>
    <p class="note">Vous gérez l’une de ces entreprises ? Placez votre magasin depuis <a class="link" href="#/profil">Mon espace</a>, bouton « Modifier ma fiche ».</p></details>`:'';
}
function popupHtml(b){
  const n=storeOffers(b), all=dealsCount(b.slug);
  return `<div class="popup"><strong>${esc(b.name)}</strong><small>${esc(catBy(b.cat).name)}${b.addr?' · '+esc(b.addr):''}</small>${b.hours?`<small>${esc(b.hours)}</small>`:''}${openPill(b)}
    ${n||all?`<span class="pill ok">${n?n+' offre'+(n>1?'s':'')+' en magasin':all+' bon'+(all>1?'s':'')+' plan'+(all>1?'s':'')}</span>`:''}
    <div class="popacts"><a class="btn btn-ghost btn-sm" href="#/entreprises/${b.slug}">Voir la fiche</a>${goLinks(b)}</div></div>`;
}
function fitShops(){
  const pts=mapShops().map(b=>[b.pos.lat,b.pos.lng]); if(mapState.me) pts.push([mapState.me.lat,mapState.me.lng]);
  if(pts.length>1) storeMap.fitBounds(pts,{padding:[40,40],maxZoom:16,animate:false}); else if(pts.length===1) storeMap.setView(pts[0],15,NOANIM); else storeMap.fitBounds(MAYOTTE_VIEW,NOANIM);
}
function focusShop(slug){
  const b=bizBy(slug), m=storeMarkers[slug]; if(!b||!m||!storeMap) return;
  storeMap.setView([b.pos.lat,b.pos.lng],16,NOANIM); m.openPopup();
  document.getElementById('storeMap').scrollIntoView({behavior:'smooth',block:'center'});
}
async function drawMap(){
  drawMapList();
  const el=document.getElementById('storeMap'); if(!el) return;
  try{ await loadLeaflet(); }catch(e){ el.innerHTML='<p class="muted maperr">La carte ne peut pas s’afficher pour le moment. La liste des magasins reste disponible.</p>'; return; }
  if(!document.body.contains(el)) return;
  storeMap=dropMap(storeMap);
  storeMap=baseMap(el); storeMarkers={}; meMarker=null;
  B.filter(isShop).forEach(b=>{
    const hot=storeOffers(b)>0;
    const icon=L.divIcon({className:'pinicon',html:`<span class="pin${hot?' hot':''}">${logo(b)}</span>`,iconSize:[44,52],iconAnchor:[22,50],popupAnchor:[0,-46]});
    storeMarkers[b.slug]=L.marker([b.pos.lat,b.pos.lng],{icon,title:b.name,alt:b.name}).addTo(storeMap).bindPopup(popupHtml(b),{maxWidth:260});
  });
  if(mapState.me) showMe();
  fitShops();
  if(mapState.focus) focusShop(mapState.focus);
}
function showMe(){
  if(!storeMap||!mapState.me) return;
  if(meMarker) meMarker.remove();
  meMarker=L.circleMarker([mapState.me.lat,mapState.me.lng],{radius:9,color:'#fff',weight:3,fillColor:'#1FB5C9',fillOpacity:1}).addTo(storeMap).bindTooltip('Vous êtes ici');
}
function nearMe(btn){
  const msg=document.getElementById('geoMsg');
  if(!navigator.geolocation){ msg.textContent='Votre navigateur ne permet pas la localisation.'; return; }
  btn.disabled=true; msg.textContent='Recherche de votre position…';
  navigator.geolocation.getCurrentPosition(p=>{
    btn.disabled=false;
    mapState.me={lat:p.coords.latitude,lng:p.coords.longitude};
    const far=kmBetween(mapState.me,{lat:-12.83,lng:45.14})>60;
    msg.textContent=far?'Vous semblez être loin de Mayotte : les distances sont tout de même indiquées.':'Votre position sert uniquement à calculer les distances. Elle n’est pas enregistrée.';
    mapState.com=''; const sel=document.getElementById('mapCom'); if(sel) sel.value='';
    drawMapList(); showMe();
    if(storeMap){ const near=mapShops().map(b=>({b,d:kmBetween(mapState.me,b.pos)})).sort((a,z)=>a.d-z.d).slice(0,5).map(x=>[x.b.pos.lat,x.b.pos.lng]);
      storeMap.fitBounds([[mapState.me.lat,mapState.me.lng],...near],{padding:[40,40],maxZoom:16,animate:false}); }
  },err=>{
    btn.disabled=false;
    msg.textContent=err.code===1?'Localisation refusée. Autorisez-la dans les réglages de votre navigateur pour voir les magasins proches.':'Position introuvable pour le moment. Réessayez dans un instant.';
  },{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
}
// Petite carte pour placer son magasin (espace pro)
let posMap=null;
// Retire une carte avant que son conteneur quitte la page (sinon Leaflet plante pendant ses animations).
function dropMap(m){ if(!m) return null; try{ m.stop(); m.remove(); }catch(e){} return null; }
async function initPosPicker(start){
  const el=document.getElementById('posMap'); if(!el) return;
  try{ await loadLeaflet(); }catch(e){ el.innerHTML='<p class="muted maperr">Carte indisponible : collez la position GPS ci-dessous.</p>'; return; }
  if(!document.body.contains(el)) return;
  posMap=dropMap(posMap);
  posMap=baseMap(el); let mk=null;
  const input=document.getElementById('posInput');
  const set=(p,move)=>{ if(!inMayotte(p)){ toast('Ce point est en dehors de Mayotte.'); return; }
    if(!mk){ mk=L.marker([p.lat,p.lng],{draggable:true,title:'Votre magasin',alt:'Votre magasin',icon:L.divIcon({className:'pinicon',html:'<span class="pin hot"><span class="pindot"></span></span>',iconSize:[44,52],iconAnchor:[22,50]})}).addTo(posMap); mk.on('dragend',()=>set(mk.getLatLng(),false)); } else mk.setLatLng([p.lat,p.lng]);
    input.value=posStr({lat:p.lat,lng:p.lng}); if(move) posMap.setView([p.lat,p.lng],17,NOANIM); };
  posMap.on('click',e=>set(e.latlng,false));
  if(start) set(start,true);
  input.addEventListener('change',()=>{ const p=parsePos(input.value); if(p) set(p,true); else if(input.value.trim()) toast('Position non reconnue : format « -12.78, 45.22 », à Mayotte.'); });
  document.getElementById('posHere')?.addEventListener('click',()=>{
    if(!navigator.geolocation){ toast('Localisation indisponible sur cet appareil.'); return; }
    navigator.geolocation.getCurrentPosition(p=>set({lat:p.coords.latitude,lng:p.coords.longitude},true),()=>toast('Position introuvable. Placez le point à la main.'),{enableHighAccuracy:true,timeout:12000});
  });
  setTimeout(()=>posMap&&posMap.invalidateSize(),150);
}

/* ---------- Temps forts : pages spéciales (Noël, Ramadan, rentrée…) ---------- */
const tfBy=s=>TEMPS.find(t=>t.slug===s);
const tfActive=t=>t.start&&t.end&&TODAY>=t.start&&TODAY<=t.end;
const tfNow=()=>TEMPS.find(tfActive);
const tfSoon=()=>TEMPS.filter(t=>t.start&&t.start>TODAY&&(t.start-TODAY)/864e5<=21).sort((a,z)=>a.start-z.start)[0];
const dayMonth=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
function tfStatus(t){
  if(tfActive(t)) return `<span class="pill ok">En ce moment, jusqu’au ${dayMonth(t.end)}</span>`;
  if(t.start&&t.start>TODAY) return `<span class="pill">À partir du ${dayMonth(t.start)}</span>`;
  return `<span class="pill">Période terminée</span>`;
}
function tfBanner(){
  const t=tfNow()||tfSoon(); if(!t) return '';
  return `<a class="tfband${tfActive(t)?' on':''}" href="#/temps-forts/${t.slug}"><span class="tfemo">${esc(t.emoji)}</span><span class="grow"><strong>${tfActive(t)?esc(t.title)+' : les bons plans du moment':'Bientôt : '+esc(t.title)}</strong><small>${esc(t.desc)}</small></span>${ic('left','class="flip"')}</a>`;
}
function pageTempsForts(){
  return `<div class="wrap">
    ${backBtn('#/')}<div class="pagehead"><h1>Temps forts à Mayotte</h1><p class="muted">Les grandes périodes de l’année et leurs bons plans.</p></div>
    <div class="tfgrid u13">${TEMPS.map(t=>`<a class="tfcard" href="#/temps-forts/${t.slug}"><span class="tfemo">${esc(t.emoji)}</span><strong>${esc(t.title)}</strong><small>${esc(t.desc)}</small>${tfStatus(t)}</a>`).join('')||empty('Aucun temps fort pour l’instant','','')}</div>
    <div class="u8"></div>
  </div>`;
}
function pageTempsFort(slug){
  const t=tfBy(slug);
  if(!t) return notFound('Cette page n’existe pas','Ce temps fort n’existe pas ou plus.','<a class="btn btn-primary" href="#/temps-forts">Voir les temps forts</a>','#/temps-forts');
  const act=activeCodes();
  const tagged=act.filter(c=>c.tf.includes(slug)).sort((a,z)=>hotScore(z)-hotScore(a));
  const useful=act.filter(c=>!c.tf.includes(slug)&&t.cats.includes(bizBy(c.biz).cat)).sort((a,z)=>hotScore(z)-hotScore(a)).slice(0,12);
  const evs=t.start&&t.end?upcomingEvents().filter(e=>e.date<=t.end&&(e.end||e.date)>=t.start):[];
  return `<div class="wrap">
    ${backBtn('#/temps-forts')}
    <div class="tfhero"><span class="tfemo big">${esc(t.emoji)}</span><div><h1>${esc(t.title)}</h1><p>${esc(t.desc)}</p>${tfStatus(t)}</div></div>
    <div class="head u13"><div><h2>Offres spéciales ${esc(t.title)}</h2><p class="muted">Les bons plans publiés pour cette période.</p></div></div>
    ${tagged.length?`<div class="coupons">${tagged.map(c=>coupon(c)).join('')}</div>`:empty('Pas encore d’offre spéciale','Vous connaissez une promo pour cette période ? Partagez-la.',`<button class="btn btn-sun" data-propose="" data-tf="${t.slug}">${ic('plus')}Proposer une offre ${esc(t.title)}</button>`)}
    ${evs.length?`<div class="head u13"><h2>Événements pendant la période</h2></div><div class="events">${evs.map(eventCard).join('')}</div>`:''}
    ${useful.length?`<div class="head u13"><div><h2>Aussi utiles en ce moment</h2><p class="muted">Des bons plans dans les catégories de la période.</p></div></div><div class="coupons">${useful.map(c=>coupon(c)).join('')}</div>`:''}
    <div class="card u13"><h3>Vous êtes une entreprise ?</h3><p class="muted">Publiez une offre « ${esc(t.title)} » : elle apparaîtra sur cette page.</p><button class="btn btn-sun btn-sm" data-propose="" data-tf="${t.slug}">${ic('plus')}Publier une offre spéciale</button></div>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Alertes : être prévenu des nouveaux bons plans ---------- */
const ALERT_TYPES={mot:'Mot-clé',entreprise:'Entreprise',categorie:'Catégorie'};
function alertLabel(a){ return a.type==='entreprise'?(bizBy(a.valeur)||{name:a.label||a.valeur}).name:a.type==='categorie'?(catBy(a.valeur)||{name:a.valeur}).name:'« '+a.valeur+' »'; }
function alertMatch(a,c){
  if(a.type==='entreprise') return c.biz===a.valeur;
  if(a.type==='categorie') return bizBy(c.biz).cat===a.valeur;
  const b=bizBy(c.biz); return norm(b.name+' '+c.deal+' '+c.detail+' '+c.code+' '+catBy(b.cat).name).includes(norm(a.valeur));
}
const alertSeenKey=()=>'bonszahe:alertes-vu:'+me().id;
function alertSeen(){ let v=0; try{ v=+localStorage.getItem(alertSeenKey())||0; }catch(e){} if(!v){ v=Date.now(); try{ localStorage.setItem(alertSeenKey(),v); }catch(e){} } return v; }
function alertDeals(onlyNew){
  if(!me()||!MINE.alerts.length) return [];
  const seen=onlyNew?alertSeen():0;
  return activeCodes().filter(c=>c.by!==me().id&&+c.addedAt>seen&&MINE.alerts.some(a=>+c.addedAt>=+a.at-864e5&&alertMatch(a,c))).sort((a,z)=>z.addedAt-a.addedAt);
}
// Les alertes suivent aussi les nouveaux catalogues et arrivages.
function alertCatalogues(onlyNew){
  if(!me()||!MINE.alerts.length) return [];
  const seen=onlyNew?alertSeen():0;
  return activeCatalogues().filter(c=>+c.at>seen&&MINE.alerts.some(a=>+c.at>=+a.at-864e5&&(a.type==='entreprise'?c.biz===a.valeur:a.type==='categorie'?c.cat===a.valeur:norm(cataName(c)+' '+c.title+' '+c.desc).includes(norm(a.valeur)))));
}
const followed=(type,valeur)=>MINE.alerts.find(a=>a.type===type&&a.valeur===valeur);
const followBtn=(type,valeur,label,cls='btn btn-ghost')=>{ const on=!!(me()&&followed(type,valeur)); return `<button class="${cls}" data-follow="${type}" data-val="${esc(valeur)}" data-label="${esc(label)}" aria-pressed="${on}">🔔 ${on?'Alerte activée':label}</button>`; };
async function toggleFollow(type,valeur,label){
  const a=followed(type,valeur);
  if(a){ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(a.id)}?dataCollectionId=Alertes`); MINE.alerts=MINE.alerts.filter(x=>x!==a); return false; }
  if(MINE.alerts.length>=20) throw Object.assign(new Error('max'),{max:true});
  const r=await sendToWix('Alertes',{type,valeur,libelle:label});
  MINE.alerts.push({id:r.dataItem&&r.dataItem.id,type,valeur,label,at:new Date()}); return true;
}
function pageAlertes(){
  if(!me()) return `<div class="u16 wrap">${backBtn('#/profil')}<div class="pagehead"><h1>🔔 Mes alertes</h1><p class="muted">Connectez-vous pour être prévenu dès qu’un bon plan correspond à ce que vous cherchez.</p></div>${authBox()}<div class="u8"></div></div>`;
  const seen=alertSeen(), deals=alertDeals(false), catas=alertCatalogues(false), replies=dmReplyAlerts(true);
  const html=`<div class="wrap">
    ${backBtn('#/profil')}<div class="pagehead"><h1>🔔 Mes alertes</h1><p class="muted">Suivez un mot-clé, une entreprise ou une catégorie : les nouveaux bons plans, catalogues et arrivages qui correspondent apparaissent ici, et une pastille 🔔 vous prévient à votre prochaine visite.</p></div>
    <form class="form card" id="alertForm">
      <div class="two"><label>Je veux suivre<select name="type">${Object.entries(ALERT_TYPES).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label>
      <label class="af af-mot">Mot-clé<input name="mot" maxlength="40" placeholder="Ex. canapé, livraison, iPhone…"></label>
      <label class="af af-entreprise" hidden>Entreprise<select name="entreprise">${[...B].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(b=>`<option value="${b.slug}">${esc(b.name)}</option>`).join('')}</select></label>
      <label class="af af-categorie" hidden>Catégorie<select name="categorie">${CATS.map(c=>`<option value="${c.slug}">${c.name}</option>`).join('')}</select></label></div>
      <button class="btn btn-primary" type="submit">🔔 Créer l’alerte</button>
    </form>
    ${MINE.alerts.length?`<div class="chips u13 wrapchips">${MINE.alerts.map(a=>`<span class="chip on">${esc(ALERT_TYPES[a.type]||'')} : ${esc(alertLabel(a))}<button class="chipx" data-delalert="${esc(a.id)}" aria-label="Supprimer l’alerte">${ic('x')}</button></span>`).join('')}</div>`:''}
    <div class="head u13"><div><h2>Pour vous</h2><p class="muted">${MINE.alerts.length?'Les bons plans en ligne qui correspondent à vos alertes.':'Créez votre première alerte ci-dessus.'}</p></div></div>
    ${deals.length?`<div class="coupons">${deals.map(c=>(+c.addedAt>seen?coupon(c).replace('<article class="coupon','<article class="coupon isnew'):coupon(c))).join('')}</div>`:MINE.alerts.length?empty('Rien de nouveau pour l’instant','Vous serez prévenu dès qu’un bon plan correspondra.',''):''}
    ${replies.length?`<div class="head u13"><h2>💬 Nouvelles réponses à vos demandes</h2></div><div class="dmlist">${[...new Set(replies.map(c=>c.code.slice(3)))].map(id=>DEMANDES.find(d=>d.id===id)).filter(Boolean).map(d=>dmCard(d)).join('')}</div>`:''}
    ${catas.length?`<div class="head u13"><h2>Catalogues & arrivages</h2></div><div class="catalogs">${catas.map(c=>catalogueCard(c)).join('')}</div>`:''}
    <p class="note u13">Les notifications sur téléphone arriveront avec l’application Bonszahé.</p>
    <div class="u8"></div>
  </div>`;
  try{ localStorage.setItem(alertSeenKey(),Date.now()); }catch(e){}
  return html;
}

/* ---------- Radar des besoins : ce que cherchent les habitants ---------- */
// Recherches sans bon plan enregistrées de façon anonyme (mot, catégorie probable, identifiant aléatoire du navigateur).
const RADAR={days:30,minPeople:3};
function visitorId(){ try{ let v=localStorage.getItem('bonszahe:rid'); if(!v){ v=Math.random().toString(36).slice(2,12); localStorage.setItem('bonszahe:rid',v); } return v; }catch(e){ return ''; } }
function logEmptySearch(q,biz){
  const t=norm(q).replace(/\s+/g,' ').trim().slice(0,40); if(t.length<3) return;
  const k='bonszahe:rv:'+t; try{ if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,'1'); }catch(e){}
  const cats=[...new Set(biz.map(b=>b.cat))], cat=cats.length===1?cats[0]:(CATS.find(c=>t.includes(norm(c.name)))||{}).slug||'';
  const row={terme:t,categorie:cat,resultats:biz.length,visiteur:visitorId()};
  SEARCHES.push(Object.assign({at:new Date()},row));
  sendToWix('RecherchesVides',row).catch(()=>{});
}
// Tendances agrégées : seules les recherches et demandes faites par au moins 3 personnes différentes sont montrées.
function radarData(cats){
  const since=Date.now()-RADAR.days*DAY, inCat=c=>!cats||!c||cats.has(c);
  const terms={};
  SEARCHES.filter(s=>+s.at>=since&&inCat(s.categorie)).forEach(s=>{ (terms[s.terme]||(terms[s.terme]={terme:s.terme,people:new Set(),n:0})).people.add(s.visiteur||s.at); terms[s.terme].n++; });
  const top=Object.values(terms).filter(x=>x.people.size>=RADAR.minPeople).sort((a,z)=>z.people.size-a.people.size).slice(0,8);
  const dms=DEMANDES.filter(d=>+d.at>=since&&(!cats||cats.has(d.cat)));
  const achats=dms.filter(d=>d.type==='achat'), budgets=achats.map(d=>d.budget).filter(Boolean);
  const coms={}; achats.forEach(d=>{ if(d.commune) coms[d.commune]=(coms[d.commune]||0)+1; });
  const people=new Set(dms.map(d=>d.owner)).size;
  return {top,dms:people>=RADAR.minPeople?dms:[],achats:people>=RADAR.minPeople?achats:[],budget:budgets.length>=RADAR.minPeople?Math.round(budgets.reduce((a,b)=>a+b,0)/budgets.length):0,coms:Object.entries(coms).sort((a,z)=>z[1]-a[1]).slice(0,3).map(([c])=>comBy(c).name)};
}
function radarTips(r){
  const t=[];
  if(r.top.some(x=>x.terme.includes('livraison'))) t.push('Beaucoup de recherches autour de la livraison : un code « livraison offerte » attirerait l’attention.');
  if(r.top[0]) t.push(`« ${esc(r.top[0].terme)} » est très recherché sans bon plan en face : publiez une offre sur ce produit pour apparaître dans ces recherches.`);
  if(r.achats.length) t.push(`${r.achats.length} projet${r.achats.length>1?'s':''} d’achat ce mois-ci : répondez avec une offre, c’est le moyen le plus direct de gagner ces clients.`);
  if(r.coms.length) t.push(`Demandes surtout à ${r.coms.join(', ')} : précisez si vous livrez ces communes.`);
  return t;
}
function radarCard(cats,title='📡 Ce que cherchent les habitants'){
  const r=radarData(cats), tips=radarTips(r), any=r.top.length||r.dms.length;
  return `<div class="card radar"><h3>${title}</h3>
    <p class="muted">Les ${RADAR.days} derniers jours${cats?' dans votre catégorie':' sur toute l’île'}. Données anonymes, regroupées dès ${RADAR.minPeople} personnes différentes.</p>
    ${any?`${r.top.length?`<p class="u10"><strong>Recherches sans bon plan</strong></p><ul class="radarlist">${r.top.map(x=>`<li><span>${esc(x.terme)}</span><b>${x.people.size} personne${x.people.size>1?'s':''}</b></li>`).join('')}</ul>`:''}
      ${r.dms.length?`<p class="u10"><strong>Demandes publiées</strong> : ${r.dms.length} (dont ${r.achats.length} projet${r.achats.length>1?'s':''} d’achat)${r.budget?`, budget moyen ${fmtPrice(r.budget)}`:''}${r.coms.length?`, surtout ${esc(r.coms.join(', '))}`:''}.</p>`:''}
      ${tips.length?`<ul class="tips u10">${tips.map(x=>`<li>💡 ${x}</li>`).join('')}</ul>`:''}`
    :'<p class="note">Pas encore assez de recherches pour dégager une tendance. Le radar se remplira au fil des visites.</p>'}
  </div>`;
}

/* ---------- « Je cherche à acheter… » : les entreprises répondent ---------- */
const ACHAT_RULES={perWeek:3,days:30};
const DELAIS={urgent:'Urgent',semaine:'Cette semaine',mois:'Ce mois-ci'};
const myBizList=()=>me()?B.filter(b=>b.owners.includes(me().id)):[];
const achatOpen=d=>d.type==='achat'&&d.status==='ouverte';
function achatTags(d){
  if(d.type!=='achat') return '';
  return `<span class="pill achat">🛒 Projet d’achat</span>${d.budget?`<span class="pill">Budget : ${fmtPrice(d.budget)} max</span>`:''}${d.commune?`<span class="pill">${esc(comBy(d.commune).name)}</span>`:''}${DELAIS[d.delai]?`<span class="pill">${DELAIS[d.delai]}</span>`:''}${d.livraison?'<span class="pill">Livraison souhaitée</span>':''}`;
}
// Espace pro : les demandes d'achat ouvertes dans la catégorie de l'entreprise, sa commune d'abord.
function proLeads(owned){
  const cats=new Set(owned.map(b=>b.cat)), coms=new Set(owned.map(b=>b.commune).filter(Boolean));
  const list=DEMANDES.filter(d=>achatOpen(d)&&d.owner!==me().id&&(!d.cat||cats.has(d.cat))).sort((a,z)=>(coms.has(z.commune)-coms.has(a.commune))||z.at-a.at);
  const k='bonszahe:leads-vu:'+me().id; let seen=0; try{ seen=+localStorage.getItem(k)||0; localStorage.setItem(k,Date.now()); }catch(e){}
  const fresh=list.filter(d=>+d.at>seen).length;
  return `<div class="card leads"><h3>🛒 Clients qui cherchent à acheter${fresh?` <span class="pill soon">${fresh} nouvelle${fresh>1?'s':''}</span>`:''}</h3>
    <p class="muted">Des habitants décrivent ce qu’ils veulent acheter. Faites-leur une offre : prix, disponibilité, livraison.</p>
    ${list.length?`<div class="dmlist u10">${list.slice(0,6).map(d=>dmCard(d)).join('')}</div>${list.length>6?`<a class="link" href="#/demandes?f=achats">Voir les ${list.length} demandes</a>`:''}`:'<p class="note">Aucune demande d’achat dans votre catégorie pour le moment : vous serez prévenu ici.</p>'}
  </div>`;
}
function offerDialog(id){
  const d=DEMANDES.find(x=>x.id===id), mine=myBizList(); if(!d||!mine.length) return;
  const pick=mine.find(b=>b.cat===d.cat)||mine[0];
  openDialog(`<header><div><h2 id="dlgTitle">💼 Faire une offre</h2><p class="u14 note">« ${esc(d.text)} »${d.budget?` · budget ${fmtPrice(d.budget)} max`:''}</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="offerForm" data-dm="${esc(d.id)}">
    ${mine.length>1?`<label>Entreprise<select name="biz">${mine.map(b=>`<option value="${b.slug}"${b===pick?' selected':''}>${esc(b.name)}</option>`).join('')}</select></label>`:`<input type="hidden" name="biz" value="${pick.slug}">`}
    <div class="two"><label>Prix total (€)<input name="prix" type="number" min="0" step="0.01" required inputmode="decimal"></label>
    <label>Disponibilité<select name="dispo"><option>En stock</option><option>Sous une semaine</option><option>Sur commande</option></select></label></div>
    <label>Livraison<select name="livr"><option>Livraison incluse</option><option>Livraison en supplément</option><option>Retrait en magasin</option></select></label>
    <label>Message <span class="opt">(facultatif)</span><textarea name="msg" maxlength="250" rows="3" placeholder="Modèle, garantie, conditions…"></textarea></label>
    <p class="note">Votre offre est publiée dans la demande. Le client vous contactera depuis votre fiche Bonszahé.</p>
    <button class="btn btn-primary" type="submit">Publier mon offre</button>
  </form>`);
}
async function sendOffer(f){
  const d=DEMANDES.find(x=>x.id===f.dataset.dm), fd=Object.fromEntries(new FormData(f)), b=myBizList().find(x=>x.slug===fd.biz); if(!d||!b) return;
  const prix=Math.round(parseFloat(String(fd.prix).replace(',','.'))*100)/100; if(!(prix>=0)) return;
  const text=`💼 Offre de ${b.name} : ${fmtPrice(prix)} · ${fd.dispo} · ${fd.livr}${String(fd.msg||'').trim()?' — '+String(fd.msg).trim():''}`.slice(0,500);
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
  try{ const r=await sendToWix('Commentaires',{code:'dm:'+d.id,texte:text,pseudo:b.name});
    COMMENTS.push({id:r.dataItem&&r.dataItem.id,code:'dm:'+d.id,text,parent:'',name:b.name,owner:me().id,at:new Date()});
    dlg.close(); refresh(); toast('Offre publiée ! Le client est prévenu sur Bonszahé.'); }
  catch(err){ console.warn(err); btn.disabled=false; toast('Publication impossible. Réessayez.'); }
}
// Pastille 🔔 : nouvelles réponses aux demandes du membre.
function dmReplyAlerts(onlyNew){
  if(!me()) return [];
  const mine=new Set(DEMANDES.filter(d=>d.owner===me().id).map(d=>'dm:'+d.id)), seen=onlyNew?alertSeen():0;
  return COMMENTS.filter(c=>mine.has(c.code)&&c.owner!==me().id&&+c.at>seen&&!isHidden(c)).sort((a,z)=>z.at-a.at);
}

/* ---------- Demandes : « quelqu’un a un code pour… ? » ---------- */
let dmFilter='ouvertes';
const dmReplies=id=>countComments('dm:'+id);
function dmCard(d,link=true){
  const b=d.biz&&bizBy(d.biz), cat=d.cat&&catBy(d.cat), n=dmReplies(d.id);
  const inner=`<div class="dmhead"><strong>${esc(d.name)}</strong><small class="muted">· ${ago(d.at)}</small>${d.status==='resolue'?`<span class="pill ok">✓ ${d.type==='achat'?'Trouvé':'Résolue'}</span>`:d.status==='expiree'?'<span class="pill">Expirée</span>':''}</div>
    <p class="dmtext">${esc(d.text)}</p>
    <div class="dmtags">${achatTags(d)}${b?`<span class="pill">${esc(b.name)}</span>`:''}${cat?`<span class="pill">${esc(cat.name)}</span>`:''}<span class="dmn">${d.type==='achat'?'💼':'💬'} ${n} ${d.type==='achat'?'offre'+(n>1?'s':'')+' et réponse'+(n>1?'s':''):'réponse'+(n>1?'s':'')}</span></div>`;
  return link?`<a class="dm card" href="#/demandes/${encodeURIComponent(d.id)}">${inner}</a>`:`<div class="dm card">${inner}</div>`;
}
function pageDemandes(params){
  dmFilter=['toutes','achats','codes'].includes(params.get('f'))?params.get('f'):'ouvertes';
  const list=DEMANDES.filter(d=>dmFilter==='toutes'||(dmFilter==='achats'?achatOpen(d):dmFilter==='codes'?d.type==='code'&&d.status==='ouverte':d.status==='ouverte'));
  return `<div class="wrap">
    ${upcomingEvents().length?backBtn('#/'):''}<div class="pagehead"><h1>🙋 Demandes</h1><p class="muted">Vous cherchez un code promo, ou vous avez un achat à faire ? Décrivez votre besoin : la communauté et les entreprises de l’île vous répondent.</p></div>
    ${me()?`<form class="form card" id="demandeForm">
      <div class="seg full dmtype" role="radiogroup" aria-label="Type de demande"><label><input type="radio" name="type" value="code" checked> 🎟️ Je cherche un code</label><label><input type="radio" name="type" value="achat"> 🛒 Je cherche à acheter</label></div>
      <label>Votre demande<textarea name="texte" required maxlength="300" rows="3" placeholder="Ex. Quelqu’un a un code pour une livraison gratuite chez… ?"></textarea></label>
      <div class="achatfields" hidden>
        <div class="two"><label>Budget maximum (€) <span class="opt">(facultatif)</span><input name="budget" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 350"></label><label>Votre commune${communeSelect('commune','')}</label></div>
        <div class="two"><label>Délai<select name="delai">${Object.entries(DELAIS).map(([k,l])=>`<option value="${k}"${k==='semaine'?' selected':''}>${l}</option>`).join('')}</select></label><label class="check"><input type="checkbox" name="livraison" value="1"> Je souhaite être livré</label></div>
        <p class="note">Vos coordonnées restent privées : les entreprises répondent ici, et vous les contactez si une offre vous intéresse.</p>
      </div>
      <div class="two"><label>Entreprise <span class="opt">(facultatif)</span><select name="entreprise"><option value="">Aucune en particulier</option>${[...B].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(b=>`<option value="${b.slug}">${esc(b.name)}</option>`).join('')}</select></label>
      <label>Catégorie <span class="opt">(facultatif)</span><select name="categorie"><option value="">Toutes</option>${CATS.map(c=>`<option value="${c.slug}">${c.name}</option>`).join('')}</select></label></div>
      <button class="btn btn-primary" type="submit">Publier ma demande</button>
    </form>`:`<div class="card"><p class="muted">Connectez-vous pour publier une demande ou y répondre.</p><button class="btn btn-primary btn-sm" data-needlogin="demande">Se connecter</button></div>`}
    <div class="toolbar u13"><div class="seg full" role="group" aria-label="Filtrer les demandes"><a href="#/demandes" aria-pressed="${dmFilter==='ouvertes'}">Ouvertes</a><a href="#/demandes?f=achats" aria-pressed="${dmFilter==='achats'}">🛒 Achats</a><a href="#/demandes?f=codes" aria-pressed="${dmFilter==='codes'}">🎟️ Codes</a><a href="#/demandes?f=toutes" aria-pressed="${dmFilter==='toutes'}">Toutes</a></div></div>
    <div class="dmlist">${list.length?list.map(d=>dmCard(d)).join(''):empty('Aucune demande pour l’instant','Soyez le premier à demander un bon plan !','')}</div>
    <div class="u8"></div>
  </div>`;
}
function pageDemande(id){
  const d=DEMANDES.find(x=>x.id===id);
  if(!d) return notFound('Cette demande n’existe plus','Elle a peut-être été supprimée par son auteur.','<a class="btn btn-primary" href="#/demandes">Voir les demandes</a>','#/demandes');
  const mine=me()&&d.owner===me().id;
  return `<div class="wrap">
    ${backBtn('#/demandes')}
    <h1 class="pagetitle">Demande de ${esc(d.name)}</h1>
    <div class="dealpage"><div class="stack">
      ${dmCard(d,false)}
      ${d.type==='achat'&&mine?'<p class="note">Une offre vous intéresse ? Ouvrez la fiche de l’entreprise pour l’appeler ou lui écrire. Vos coordonnées ne sont jamais publiées.</p>':''}
      ${achatOpen(d)&&!mine&&myBizList().length?`<button class="btn btn-sun" data-offer="${esc(d.id)}">💼 Faire une offre</button>`:''}
      <div class="bandbtns">${mine?`${d.status!=='resolue'?`<button class="btn btn-primary btn-sm" data-dmresolve="${esc(d.id)}">${ic('check')}${d.type==='achat'?'J’ai trouvé':'Marquer comme résolue'}</button>`:''}<button class="btn btn-ghost btn-sm" data-dmdel="${esc(d.id)}">Supprimer</button>`:d.type==='achat'?'':`<button class="btn btn-sun btn-sm" data-propose="${d.biz||''}">${ic('plus')}J’ai un code : le partager</button>`}
        <a class="btn btn-wa btn-sm" href="${waHref(`🙋 ${d.text} — aidez sur Bonszahé 👉 ${pageUrl('#/')}demandes/${encodeURIComponent(d.id)}`)}" target="_blank" rel="noopener">Partager</a></div>
      ${commentsBlock({id:'dm:'+d.id,biz:d.biz})}
    </div></div>
    <div class="u7"></div>
  </div>`;
}
async function saveDemande(d,statut){
  await call('PUT',`/wix-data/v2/items/${encodeURIComponent(d.id)}`,{dataCollectionId:'Demandes',dataItem:{id:d.id,data:Object.assign({texte:d.text,entreprise:d.entId||'',categorie:d.cat||'',pseudo:d.name,statut,type:d.type},d.type==='achat'?{budget:d.budget||null,commune:d.commune,delai:d.delai,livraison:d.livraison}:{})}});
  d.status=statut;
}

/* ---------- Parrainage ---------- */
const inviteUrl=()=>`${pageUrl('#/')}invite/${encodeURIComponent(me().id)}?n=${encodeURIComponent(me().name)}`;
const filleulsOf=id=>PARRAINAGES.filter(p=>p.parrain===id).map(p=>Object.assign({active:pointsEngine().activeF.has(p.filleul)},p));
function pageInvite(id,params){
  const name=(params.get('n')||'').slice(0,40);
  if(!me()||me().id!==id){ try{ localStorage.setItem('bonszahe:parrain',JSON.stringify({id,at:Date.now()})); }catch(e){} }
  return `<div class="u16 wrap">
    <div class="pagehead invitehead"><span class="tfemo big">🤝</span><h1>${name?esc(name)+' vous invite sur Bonszahé':'Rejoignez Bonszahé'}</h1><p class="muted">Les codes promo et bons plans de Mayotte, partagés par les habitants. Créez votre compte gratuit : donnez du Moro 🔥, partagez vos codes et gagnez des récompenses chaque mois.</p></div>
    ${me()?`<div class="card"><p>Vous avez déjà un compte : merci d’être là ! 🎉</p><a class="btn btn-primary btn-sm" href="#/">Voir les bons plans</a></div>`:authBox()}
    <div class="u8"></div>
  </div>`;
}
async function recordReferral(createdAt){
  let p=null; try{ p=JSON.parse(localStorage.getItem('bonszahe:parrain')||'null'); }catch(e){}
  if(!p||!me()) return;
  try{ localStorage.removeItem('bonszahe:parrain'); }catch(e){}
  const u=me(); const isNew=createdAt&&Date.now()-new Date(createdAt)<3*864e5;
  if(p.id===u.id||!isNew||PARRAINAGES.some(x=>x.filleul===u.id)) return;
  try{ await sendToWix('Parrainages',{parrain:p.id,filleulNom:u.name}); PARRAINAGES.push({parrain:p.id,filleul:u.id,name:u.name,at:new Date()});
    setTimeout(()=>toast('🤝 Bienvenue ! Votre parrain gagnera ses points dès votre première contribution.'),900); }catch(e){ console.warn(e); }
}
function referralCard(){
  const f=filleulsOf(me().id), act=f.filter(x=>x.active).length;
  return `<div class="card refcard"><h3>🤝 Parrainage</h3>
    <p class="muted">Invitez vos proches : <strong>+15 points</strong> pour vous à chaque filleul actif (inscrit depuis 7 jours, avec un code publié, 3 avis ou un commentaire ; 5 filleuls récompensés par mois), et le badge Ambassadeur dès 3 filleuls actifs.</p>
    <div class="bandbtns"><a class="btn btn-wa btn-sm" href="${waHref(`Rejoins-moi sur Bonszahé, les bons plans et codes promo de Mayotte 🔥 👉 ${inviteUrl()}`)}" target="_blank" rel="noopener">Inviter sur WhatsApp</a><button class="btn btn-ghost btn-sm" data-copylink="${esc(inviteUrl())}">${ic('copy')}Copier mon lien</button></div>
    ${f.length?`<p class="u10"><strong>${f.length} filleul${f.length>1?'s':''}</strong>, dont ${act} actif${act>1?'s':''} : ${f.map(x=>`${esc(x.name||'Membre')}${x.active?' ✓':' (en attente)'}`).join(', ')}</p>`:''}
  </div>`;
}

/* ---------- Récompenses du mois ---------- */
const MONTHS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const monthKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
const monthName=k=>{ const [y,m]=k.split('-'); return MONTHS[+m-1]+' '+y; };
const monthPoints=(id,from,to)=>Math.max(0,pointsIn(id,from,to));
const monthRange=k=>{ const [y,m]=k.split('-').map(Number); return [new Date(y,m-1,1),new Date(y,m,1)]; };
const prevMonthKey=()=>monthKey(new Date(TODAY.getFullYear(),TODAY.getMonth()-1,1));
// Lots réservés aux comptes actifs depuis au moins 30 jours à la clôture du mois (7 jours pour le mois de lancement).
const LAUNCH_MONTH='2026-10';
const prizeDaysFor=k=>k<=LAUNCH_MONTH?RULES.trustDays:RULES.prizeDays;
const prizeEligible=(id,k)=>{ const f=pointsEngine().first[id]; return !!f&&monthRange(k)[1]-f>=prizeDaysFor(k)*DAY; };
function monthBoard(k=monthKey(TODAY)){
  const [from,to]=monthRange(k);
  // En cas d'égalité, le membre arrivé le premier à ce total passe devant.
  const reached=(id,total)=>{ let sum=0; const e=(pointsEngine().ev[id]||[]).filter(x=>x.at>=from&&x.at<to).sort((a,z)=>a.at-z.at); for(const x of e){ sum+=x.pts; if(sum>=total) return +x.at; } return Infinity; };
  const list=leaderboard().map(x=>Object.assign({},x,{month:monthPoints(x.id,from,to),eligible:prizeEligible(x.id,k)})).filter(x=>x.month>0);
  list.forEach(x=>x.reached=reached(x.id,x.month));
  list.sort((a,z)=>z.month-a.month||a.reached-z.reached);
  let rank=0; list.forEach(x=>{ if(x.eligible&&rank<3) x.prize=++rank; });
  return list;
}
const POINTS_RULES=`<ul>
  <li><strong>10 pts par code publié</strong>, crédités dès qu’un membre confirme qu’il fonctionne ou 48 h après la publication. 3 codes par jour au maximum rapportent des points ; un code déjà publié (doublon) ne rapporte rien.</li>
  <li><strong>−10 pts</strong> si un code est signalé comme ne fonctionnant pas par la communauté, ou retiré par l’entreprise moins de 7 jours après sa publication.</li>
  <li><strong>2 pts par Moro 🔥, 1 pt par « fonctionne » et par « j’aime » reçus</strong>, uniquement de la part de membres inscrits depuis au moins 7 jours. Un même membre peut vous faire gagner 5 pts par mois au maximum, et un commentaire rapporte au plus 5 « j’aime ».</li>
  <li><strong>1 pt par avis donné</strong> (Moro/Maji ou « ça marche »), 5 par jour au maximum, jamais sur vos propres codes.</li>
  <li><strong>1 pt par commentaire</strong> d’au moins 20 caractères, 5 par jour au maximum ; un commentaire recopié ne compte pas.</li>
  <li><strong>20 pts par concours ajouté</strong> sur la page Concours, crédités 48 h après sa publication s’il n’est ni signalé ni retiré. 3 concours par jour au maximum ; un concours déjà ajouté (même lien) ne rapporte rien.</li>
  <li><strong>2 pts par prix signalé</strong> sur la page Prix à Mayotte, dès qu’un autre membre le confirme (5 relevés récompensés par jour).</li>
  <li><strong>15 pts par filleul actif</strong> : inscrit depuis au moins 7 jours, avec un code publié, 3 avis ou un commentaire. 5 filleuls récompensés par mois au maximum.</li>
</ul>`;
const pointsHelp=()=>`<details class="ptshelp"><summary>Comment sont comptés les points ?</summary><div class="prose">${POINTS_RULES}</div></details>`;
function pageRecompenses(){
  const k=monthKey(TODAY), lots=RECOMPENSES.filter(r=>r.mois===k).sort((a,z)=>(a.rang||9)-(z.rang||9));
  const past=RECOMPENSES.filter(r=>r.mois<k&&r.gagnant).sort((a,z)=>z.mois.localeCompare(a.mois)||a.rang-z.rang).slice(0,6);
  const all=monthBoard(), board=all.slice(0,10), mine=me()?all.findIndex(x=>x.id===me().id):-1;
  const end=new Date(TODAY.getFullYear(),TODAY.getMonth()+1,0);
  const pk=prevMonthKey(), pv=VALIDATIONS[pk], hadPrev=monthBoard(pk).length>0;
  const meRow=mine>=0&&all[mine];
  return `<div class="wrap">
    ${backBtn('#/profil')}<div class="pagehead"><h1>🎁 Récompenses du mois</h1><p class="muted">Chaque mois, les 3 membres qui gagnent le plus de points remportent des lots offerts par les entreprises partenaires. Classement de ${monthName(k)}, clôture le ${dayMonth(end)} à minuit.</p></div>
    ${pv?`<div class="card winners"><h2>🏆 Les gagnants de ${monthName(pk)}</h2><p>${pv.noms.map((n,i)=>`${MEDALS[i]||'🎁'} <strong>${esc(n)}</strong>`).join(' · ')||'Aucun gagnant ce mois-ci.'}</p><p class="muted">Résultats vérifiés et validés par l’équipe Bonszahé. Bravo à toutes et à tous !</p></div>`:hadPrev&&TODAY.getDate()<=15?`<p class="authmsg">⏳ Les résultats de ${monthName(pk)} sont en cours de vérification par l’équipe Bonszahé. Les gagnants seront annoncés ici très bientôt.</p>`:''}
    <div class="head"><h2>Les lots de ${monthName(k)}</h2></div>
    ${lots.length?`<div class="lots">${lots.map(r=>{ const b=r.biz&&bizBy(r.biz); return `<div class="lot card">${r.img?`<img src="${esc(r.img)}" alt="" loading="lazy">`:''}<span class="lotrank">${MEDALS[(r.rang||1)-1]||'🎁'} ${r.rang?r.rang+(r.rang===1?'re':'e')+' place':'Lot'}</span><strong>${esc(r.titre)}</strong>${r.desc?`<small>${esc(r.desc)}</small>`:''}${b?`<a class="bizline" href="#/entreprises/${b.slug}">${logo(b)}<span>Offert par ${esc(b.name)}</span></a>`:''}</div>`; }).join('')}</div>`:
      `<div class="card"><p>Les lots de ce mois arrivent bientôt.</p><p class="muted">Vous êtes une entreprise ? Offrez un lot et gagnez en visibilité auprès de la communauté. <a class="link" href="#/contact">Contactez-nous</a>.</p></div>`}
    <div class="head u13"><div><h2>Classement provisoire de ${monthName(k)}</h2><p class="muted">Seuls les points gagnés ce mois-ci comptent. Le classement devient définitif après vérification par l’équipe Bonszahé.</p></div></div>
    ${board.length?`<ol class="ranking">${board.map((x,i)=>`<li class="${me()&&x.id===me().id?'me':''}"><span class="rk">${i+1}</span><div class="grow"><strong>${esc(x.name)}${x.prize?` ${MEDALS[x.prize-1]}`:''}</strong><small>${esc(levelOf(x.points).name)}${x.eligible?'':` · compte de moins de ${prizeDaysFor(k)} jours, pas encore éligible aux lots`}</small></div><b>${x.month} pts</b></li>`).join('')}</ol>`:empty('Le classement du mois démarre','Partagez un code ou donnez votre avis pour marquer vos premiers points.',`<button class="btn btn-sun" data-propose="">${ic('plus')}Proposer un code promo</button>`)}
    ${me()?`<p class="note">${meRow?`Vous êtes ${mine+1}${mine?'e':'er'} ce mois-ci avec ${meRow.month} points.${meRow.eligible?'':` Votre compte sera éligible aux lots après ${prizeDaysFor(k)} jours d’activité sur Bonszahé.`}`:EXCLUS[me().id]?'Votre compte ne participe pas au programme de points.':'Vous n’avez pas encore de points ce mois-ci.'}</p>`:''}
    ${pointsHelp()}
    ${past.length?`<div class="head u13"><h2>Les derniers gagnants</h2></div><div class="list">${past.map(r=>`<div class="li"><div class="grow"><strong>${esc(r.gagnant)}</strong><small>${monthName(r.mois)} · ${esc(r.titre)}</small></div><span class="pill ok">${MEDALS[(r.rang||1)-1]||'🎁'}</span></div>`).join('')}</div>`:''}
    <details class="card u13" id="reglement"><summary><strong>Règlement</strong></summary><div class="prose">
      <p>Les récompenses du mois sont organisées par ${EDITEUR.nom}, éditeur de Bonszahé. La participation est gratuite et sans obligation d’achat : il suffit d’avoir un compte membre.</p>
      <p>Les points sont ceux affichés sur Bonszahé, comptés du 1er au dernier jour du mois, selon le barème suivant :</p>
      ${POINTS_RULES}
      <p>Pour recevoir un lot, le compte doit être actif sur Bonszahé depuis au moins 30 jours à la clôture du mois (exceptionnellement 7 jours pour ${monthName(LAUNCH_MONTH)}, le mois de lancement). Les 3 membres éligibles qui ont le plus de points gagnent les lots dans l’ordre du classement. En cas d’égalité, le membre arrivé le premier à ce total l’emporte.</p>
      <p>Le classement affiché pendant le mois est provisoire. Après la clôture, l’équipe Bonszahé vérifie les points avant de valider les gagnants, qui sont contactés par e-mail et dont le pseudo est publié sur cette page.</p>
      <p>Bonszahé peut retirer les points obtenus de façon abusive et exclure du programme, sans préavis, tout membre qui triche : comptes multiples, votes arrangés entre membres, faux codes, doublons, commentaires recopiés ou sans intérêt. Un membre exclu ne gagne plus de points et ne peut pas recevoir de lot. Les lots ne sont ni échangeables ni remboursables.</p>
    </div></details>
    <div class="u8"></div>
  </div>`;
}

/* ---------- Contrôle du programme de points (réservé au propriétaire du site) ---------- */
function suspects(){
  const P=pointsEngine(), out={}, now=Date.now();
  const note=(id,txt)=>{ if(id&&!EXCLUS[id]) (out[id]||(out[id]=new Set())).add(txt); };
  Object.entries(P.flags).forEach(([id,set])=>set.forEach(t=>note(id,t)));
  Object.entries(P.raw).forEach(([pair,pts])=>{ const [a,b]=pair.split('>');
    if(pts>=3&&(P.raw[b+'>'+a]||0)>=3&&a<b){ note(a,'Votes croisés avec '+memberName(b)); note(b,'Votes croisés avec '+memberName(a)); }
    if(pts>=10) note(b,'Reçoit beaucoup de votes de '+memberName(a)); });
  Object.entries(P.fresh).forEach(([id,set])=>{ if(set.size>=3) note(id,`Soutenu par ${set.size} comptes récents`); });
  const acts={}; [...VOTES,...MOROS,...COMMENTS,...LIKES].forEach(x=>acts[x.owner]=(acts[x.owner]||0)+1); baseCodes.forEach(c=>{ if(c.by) acts[c.by]=(acts[c.by]||0)+1; });
  Object.entries(acts).forEach(([id,n])=>{ if(n>=15&&P.first[id]&&now-P.first[id]<RULES.trustDays*DAY) note(id,`Compte récent très actif (${n} actions)`); });
  return Object.entries(out).map(([id,set])=>({id,name:memberName(id),why:[...set],month:monthPoints(id,...monthRange(monthKey(TODAY)))})).sort((a,z)=>z.why.length-a.why.length||z.month-a.month);
}
function boardRows(list,withPrize,k){
  return list.length?`<ol class="ranking">${list.map((x,i)=>`<li><span class="rk">${i+1}</span><div class="grow"><strong>${esc(x.name)}${withPrize&&x.prize?` ${MEDALS[x.prize-1]}`:''}</strong><small>${x.eligible?'Éligible aux lots':`Compte de moins de ${prizeDaysFor(k)} jours`} · ${x.points} pts au total</small></div><b>${x.month} pts</b><button class="btn btn-ghost btn-sm" data-exclude="${esc(x.id)}">Exclure</button></li>`).join('')}</ol>`:'<p class="muted">Aucun point pour ce mois.</p>';
}
function pageControle(){
  if(!isAdmin()) return notFound('Cette page n’existe pas','Le lien est peut-être incomplet ou ancien.','<a class="btn btn-primary" href="#/">Retour à l’accueil</a>','#/');
  const k=monthKey(TODAY), pk=prevMonthKey(), pv=VALIDATIONS[pk], prev=monthBoard(pk), cur=monthBoard(k).slice(0,20), sus=suspects(), ex=Object.entries(EXCLUS);
  const win=prev.filter(x=>x.prize).sort((a,z)=>a.prize-z.prize);
  return `<div class="wrap">
    ${backBtn('#/profil')}<div class="pagehead"><h1>🛡️ Contrôle du programme de points</h1><p class="muted">Page visible par vous seul. Vérifiez les comportements suspects, excluez les tricheurs et validez les gagnants du mois avant de les annoncer.</p></div>
    <div class="card"><div class="head"><h2>Gagnants de ${monthName(pk)}</h2></div>
      ${pv?`<p>✅ Classement validé le ${fmt(pv.at)} : ${pv.noms.map((n,i)=>`${MEDALS[i]||''} <strong>${esc(n)}</strong>`).join(' · ')||'aucun gagnant'}.</p><button class="btn btn-ghost btn-sm" data-unvalidate="${esc(pk)}">Annuler la validation</button>`:
        `${win.length?`<p>Gagnants proposés (3 premiers comptes éligibles) : ${win.map(x=>`${MEDALS[x.prize-1]} <strong>${esc(x.name)}</strong> (${x.month} pts)`).join(' · ')}.</p><p class="muted">Excluez d’abord un tricheur si besoin : le suivant prend automatiquement sa place.</p><button class="btn btn-primary btn-sm" data-validate="${esc(pk)}">Valider et annoncer les gagnants</button>`:'<p class="muted">Aucun membre éligible pour ce mois.</p>'}`}
      <details class="u10"><summary>Classement complet de ${monthName(pk)}</summary>${boardRows(prev.slice(0,20),true,pk)}</details>
    </div>
    <div class="head u13"><div><h2>Activités à vérifier</h2><p class="muted">Signaux calculés automatiquement. Un signal n’est pas une preuve : regardez le profil avant d’exclure.</p></div></div>
    ${sus.length?`<div class="list">${sus.map(x=>`<div class="li"><div class="grow"><strong>${esc(x.name)}</strong><small>${x.why.map(esc).join(' · ')} · ${x.month} pts ce mois-ci</small></div><button class="btn btn-ghost btn-sm" data-exclude="${esc(x.id)}">Exclure</button></div>`).join('')}</div>`:'<p class="muted">Rien de suspect pour le moment. 👍</p>'}
    <div class="head u13"><h2>Classement provisoire de ${monthName(k)}</h2></div>
    ${boardRows(cur,true,k)}
    <div class="u13">${radarCard(null,'📡 Radar des besoins : toute l’île')}</div>
    ${concoursAudit()}
    ${pricesAudit()}
    ${hoursAudit()}
    <div class="head u13"><h2>Membres exclus</h2></div>
    ${ex.length?`<div class="list">${ex.map(([id,x])=>`<div class="li"><div class="grow"><strong>${esc(x.nom||memberName(id))}</strong><small>${esc(x.motif||'Sans motif')} · depuis le ${fmt(x.at)}</small></div><button class="btn btn-ghost btn-sm" data-reinstate="${esc(id)}">Réintégrer</button></div>`).join('')}</div>`:'<p class="muted">Aucun membre exclu.</p>'}
    <div class="u8"></div>
  </div>`;
}
function hoursAudit(){
  const known=B.filter(b=>parseHours(b.hours)), bad=B.filter(b=>b.hours&&!parseHours(b.hours)), none=B.filter(b=>!b.hours);
  return `<div class="head u13"><div><h2>Horaires des fiches</h2><p class="muted">${known.length} fiche${known.length>1?'s':''} sur ${B.length} affiche${known.length>1?'nt':''} « Ouvert / Fermé ». Le filtre « Ouvert maintenant » apparaît à partir de ${SHOW_OPEN_FILTER} fiches.</p></div></div>
    ${bad.length?`<div class="list">${bad.map(b=>`<a class="li" href="#/entreprises/${b.slug}"><div class="grow"><strong>${esc(b.name)}</strong><small>Horaires illisibles : « ${esc(b.hours)} » (format conseillé : Lun-Ven 8h-12h et 14h-17h · Sam 8h-12h)</small></div></a>`).join('')}</div>`:''}
    ${none.length?`<details class="card u10"><summary><strong>${none.length} fiche${none.length>1?'s':''} sans horaires</strong></summary><p class="muted u10">${none.map(b=>esc(b.name)).join(', ')}</p><p class="note">À compléter dans le CMS (champ « horaires ») ou par l’entreprise depuis « Modifier ma fiche ».</p></details>`:''}`;
}
function excludeDialog(id){
  openDialog(`<header><div><h2 id="dlgTitle">Exclure ${esc(memberName(id))} ?</h2><p class="u14 note">Ses points sont retirés, ses votes ne comptent plus et il ne peut plus gagner de lot. Vous pourrez le réintégrer à tout moment.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="excludeForm" data-id="${esc(id)}">
    <label for="exm">Motif (pour vous)</label><input id="exm" name="motif" maxlength="200" placeholder="Ex. : comptes multiples, votes arrangés…">
    <button class="btn btn-primary" type="submit">Exclure du programme</button>
  </form>`);
}
async function excludeMember(id,motif){
  const nom=memberName(id);
  const r=await sendToWix('Exclusions',{membre:id,nom,motif});
  EXCLUS[id]={row:r.dataItem&&r.dataItem.id,nom,motif,at:new Date()};
}
async function reinstateMember(id){
  const x=EXCLUS[id]; if(!x) return;
  await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(x.row)}?dataCollectionId=Exclusions`);
  delete EXCLUS[id];
}
async function validateMonth(k){
  const win=monthBoard(k).filter(x=>x.prize).sort((a,z)=>a.prize-z.prize);
  const r=await sendToWix('ValidationsClassement',{mois:k,gagnants:win.map(x=>x.id).join(','),noms:win.map(x=>x.name).join(' | ')});
  VALIDATIONS[k]={row:r.dataItem&&r.dataItem.id,ids:win.map(x=>x.id),noms:win.map(x=>x.name),at:new Date()};
}
async function unvalidateMonth(k){
  const v=VALIDATIONS[k]; if(!v) return;
  await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(v.row)}?dataCollectionId=ValidationsClassement`);
  delete VALIDATIONS[k];
}

/* ---------- Retrait d'un code par l'entreprise qui gère la fiche ---------- */
const RETRAIT_MOTIFS=['Le code a expiré','Le code est faux ou mal recopié','L’offre est terminée','Doublon d’un autre code','Autre raison'];
function retireDialog(id){
  const c=allCodes().find(x=>x.id===id); if(!c) return;
  const b=ownerOf(c.biz); if(!b){ toast('Seule l’entreprise qui gère la fiche peut retirer ce code.'); return; }
  openDialog(`<header><div><h2 id="dlgTitle">Retirer ce code ?</h2><p class="u14 note">${c.code?'<strong>'+esc(c.code)+'</strong>':dealKind(c)} · ${esc(c.deal)} · ${esc(b.name)}</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="retireForm" data-id="${esc(c.id)}">
    <label>Pourquoi le retirer ?<select name="motif" required>${RETRAIT_MOTIFS.map(m=>`<option>${esc(m)}</option>`).join('')}</select></label>
    <p class="note">Le code disparaît du site pour tous les visiteurs. Pour le remplacer, publiez ensuite la bonne offre depuis votre espace pro.</p>
    <button class="btn btn-primary" type="submit">Retirer le code</button>
  </form>`);
}
async function retireCode(f){
  const c=allCodes().find(x=>x.id===f.dataset.id); const b=c&&ownerOf(c.biz); if(!b) return;
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Retrait…';
  try{
    await sendToWix('RetraitsCodes',{code:c.id,codeTexte:dealKind(c),entreprise:b.id,motif:new FormData(f).get('motif'),membreId:me().id,membreNom:me().name||''});
    const base=baseCodes.find(x=>x.id===c.id); if(base) base.status='retire';
    dlg.close(); toast('Code retiré : il n’apparaît plus sur Bonszahé.'); refresh();
  }catch(err){ console.warn(err); btn.disabled=false; btn.textContent='Retirer le code'; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Retrait impossible pour le moment. Réessayez.'); }
}

/* ---------- Boîte à idées : les entreprises et les membres proposent des fonctionnalités ---------- */
const IDEAS={
  pro:['Mettre mon offre en avant sur l’accueil','Être prévenu quand un client copie mon code','Statistiques par code et export','Carte ou programme de fidélité','Réservation ou commande via Bonszahé','Prévenir mes abonnés d’une nouvelle offre','Codes à usage unique ou en nombre limité','Plusieurs comptes pour mon équipe'],
  membre:['Alertes sur mon téléphone','Application mobile','Plus d’entreprises dans ma commune','Avis et notes sur les magasins','Cashback ou carte de fidélité','Comparer les prix entre magasins']
};
function ideaBanner(src){
  const pro=src==='pro';
  return `<div class="card ideacard">
    <div class="ideahead"><span class="ideaicon" aria-hidden="true">💡</span><div><h3>${pro?'Quelles fonctionnalités souhaitez-vous ?':'Une idée pour améliorer Bonszahé ?'}</h3>
    <p class="muted">${pro?'Bonszahé se construit avec les entreprises de Mayotte. Dites-nous ce qui vous aiderait à attirer plus de clients : nous lisons chaque idée.':'Une fonctionnalité qui vous manque, un souci rencontré ? Dites-le-nous, nous lisons chaque message.'}</p></div></div>
    <button class="btn btn-sun btn-sm" data-suggest="${src}">${ic('plus')}Proposer une idée</button>
  </div>`;
}
function suggestDialog(src){
  if(!requireLogin('Connectez-vous pour proposer une idée.',()=>suggestDialog(src))) return;
  const pro=src==='pro', u=me(), b=B.find(x=>x.owners.includes(u.id));
  openDialog(`<header><div><h2 id="dlgTitle">${pro?'Quelles fonctionnalités souhaitez-vous ?':'Une idée pour Bonszahé ?'}</h2><p class="u14 note">${pro?'Cochez ce qui vous serait utile et/ou décrivez votre idée.':'Cochez une idée ou écrivez la vôtre.'}</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="suggestForm" data-src="${pro?'pro':'membre'}">
    <fieldset class="ideapicks"><legend>Idées qui m’intéressent</legend>${IDEAS[pro?'pro':'membre'].map(i=>`<label class="check"><input type="checkbox" name="idee" value="${esc(i)}"> ${esc(i)}</label>`).join('')}</fieldset>
    <label>Type<select name="type"><option>Nouvelle fonctionnalité</option><option>Amélioration</option><option>Problème rencontré</option><option>Autre</option></select></label>
    <label>Votre idée ou votre message <span class="opt">(facultatif si vous avez coché une idée)</span><textarea name="message" maxlength="1000" rows="4" placeholder="${pro?'Ex. : pouvoir publier une offre réservée aux clients fidèles…':'Ex. : être prévenu quand mon magasin préféré publie un code…'}"></textarea></label>
    <label class="check"><input type="checkbox" name="recontact" checked> Bonszahé peut me recontacter à ${esc(u.email)}${pro&&b?` (${esc(b.name)})`:''}</label>
    <p class="note err" id="ideaErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer mon idée</button>
  </form>`);
}
async function sendIdea(f){
  const fd=new FormData(f), u=me(); if(!u) return;
  const picks=fd.getAll('idee'), text=String(fd.get('message')||'').trim(), err=document.getElementById('ideaErr');
  if(!picks.length&&!text){ err.textContent='Cochez au moins une idée ou écrivez un message.'; return; }
  const pro=f.dataset.src==='pro', b=pro?B.find(x=>x.owners.includes(u.id)):null;
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
  try{
    await sendToWix('Suggestions',Object.assign({type:fd.get('type'),idees:picks.join(' ; '),message:text,source:pro?'pro':'membre',membreId:u.id,membreNom:u.name||'',email:u.email||'',recontact:!!fd.get('recontact'),statut:'Nouvelle'},b?{entreprise:b.id,entrepriseNom:b.name}:{}));
    dlgBody.innerHTML=`<header><div><h2 id="dlgTitle">🙏 Merci pour votre idée&nbsp;!</h2></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
    <div class="ideathanks"><p>Votre message est bien arrivé chez Bonszahé.</p><p>Notre équipe va étudier votre demande avec attention : les idées qui reviennent le plus souvent et qui rendent service au plus grand nombre seront intégrées aux prochaines évolutions du site.</p>
    <button class="btn btn-primary" data-close>Fermer</button></div>`;
  }catch(ex){ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer mon idée'; err.textContent=ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez.'; }
}

/* ---------- Navigation : bouton retour, page introuvable, position de défilement ---------- */
const navStack=[]; let navBack=false; const scrollMemo={};
function trackNav(h){
  navBack=navStack.length>1&&navStack[navStack.length-2]===h;
  if(navBack) navStack.pop(); else if(navStack[navStack.length-1]!==h) navStack.push(h);
}
const backBtn=(fallback,label='Retour')=>`<a class="back" href="${fallback}" data-back>${ic('left')}${label}</a>`;
const notFound=(t,txt,cta,fallback)=>`<div class="wrap">${backBtn(fallback)}<h1 class="sr">${t}</h1><div class="u20">${empty(t,txt,cta)}</div><div class="u8"></div></div>`;

// Barre du bas : « Agenda » tant qu'il y a des événements à venir, sinon « Demandes ».
const TAB_AGENDA=['#/evenements','evenements','Agenda','<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'];
const TAB_DEMANDES=['#/demandes','demandes','Demandes','<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>'];
function syncTabbar(){
  const a=document.querySelector('.bottomnav a[data-nav="evenements"],.bottomnav a[data-nav="demandes"]'); if(!a) return;
  const [href,nav,label,icon]=upcomingEvents().length?TAB_AGENDA:TAB_DEMANDES;
  if(a.dataset.nav===nav) return;
  a.setAttribute('href',href); a.dataset.nav=nav;
  a.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${label}`;
}

/* ---------- Concours (Instagram, Facebook, TikTok…) ---------- */
// Collection Wix « Concours » : ajoutés par les membres (publiés tout de suite), retirés par l'administrateur.
// Bonszahé n'organise pas ces concours : chaque fiche renvoie vers la publication officielle.
// « ParticipationsConcours » : étapes cochées par chaque membre (privé).
const CC_POINTS=20, CC_MASK=2;
const CC_NETS={instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',snapchat:'Snapchat',autre:'Réseau social'};
function ccNetOf(url){
  const h=hostOf(url||'');
  if(/(^|\.)instagram\.com$|(^|\.)instagr\.am$/.test(h)) return 'instagram';
  if(/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.watch$|(^|\.)fb\.me$/.test(h)) return 'facebook';
  if(/(^|\.)tiktok\.com$/.test(h)) return 'tiktok';
  if(/(^|\.)snapchat\.com$/.test(h)) return 'snapchat';
  return 'autre';
}
const ccKey=url=>String(url||'').toLowerCase().replace(/^https?:\/\/(www\.|m\.)?/,'').replace(/[?#].*$/,'').replace(/\/+$/,'');
function ccFrom(x,idToSlug){
  const link=/^https:\/\//.test(x.lien||'')?x.lien:'', game=/^https:\/\//.test(x.lienJeu||'')?x.lienJeu:'';
  const steps=String(x.etapes||'').split(/\r?\n/).map(s=>s.replace(/^[\s\-•*\d.)]+/,'').trim()).filter(Boolean).slice(0,8);
  return {id:x._id,lot:String(x.lot||'').slice(0,90),link,game,net:CC_NETS[x.reseau]?x.reseau:ccNetOf(link),biz:idToSlug[refId(x.entreprise)]||'',org:String(x.organisateur||'').slice(0,60),
    end:dateFrom(x.dateFin),draw:dateFrom(x.dateTirage),steps,cond:String(x.conditions||'').slice(0,240),status:key(x.statut).includes('retir')?'retire':'publie',
    official:x.officiel===true&&x._owner===ADMIN_ID,by:x._owner||'',byName:x.contributeurNom||'',at:stamp(x._createdDate),raw:x};
}
const ccReports=id=>CC_REPORTS.filter(r=>r.concours===id);
const ccHidden=c=>{ const r=ccReports(c.id), b=c.biz&&bizBy(c.biz); return r.some(x=>x.owner===ADMIN_ID||(b&&b.owners.includes(x.owner)))||new Set(r.map(x=>x.owner)).size>=CC_MASK; };
const ccLive=c=>c&&c.link&&c.lot&&c.end&&c.end>=TODAY&&c.status!=='retire'&&!ccHidden(c);
const activeConcours=()=>CONCOURS.filter(ccLive).sort((a,z)=>a.end-z.end||z.at-a.at);
const ccBy=id=>CONCOURS.find(c=>c.id===id);
const ccLeft=c=>Math.round((c.end-TODAY)/DAY);
const ccLeftLabel=c=>{ const n=ccLeft(c); return n<=0?'Dernier jour':n===1?'Fin demain':`Fin dans ${n} j`; };
const ccLeftCls=c=>ccLeft(c)<=1?'no':ccLeft(c)<=3?'wait':'ok';
const ccDay=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}).replace(/\./g,'');
const ccLot=c=>esc(c.lot).replace(/ (€|%)/g,'&nbsp;$1');
const ccOrg=c=>c.biz?bizBy(c.biz).name:(c.org||'Organisateur à confirmer');
const ccBonus=s=>/^bonus\b/i.test(s);
// Progression du membre : étapes cochées, et « participé » quand toutes les étapes obligatoires le sont.
function ccMine(c){
  const m=MINE.cc&&MINE.cc[c.id]; const done=new Set(m?m.done:[]);
  const need=c.steps.map((s,i)=>i).filter(i=>!ccBonus(c.steps[i]));
  const participe=m?(c.steps.length?need.length>0&&need.every(i=>done.has(i)):!!m.participe):false;
  return {row:m&&m.row,done,participe,started:!!m&&(done.size>0||!!m.participe),need};
}
// Bouton principal : le jeu sur le site de l'entreprise s'il y en a un, sinon la publication.
const ccGo=(c,cls)=>c.game?`<a class="btn btn-primary ccgo ${cls}" href="${esc(c.game)}" target="_blank" rel="noopener nofollow">Jouer sur ${esc(hostOf(c.game))} ${ic('ext')}</a>`:`<a class="btn btn-primary ccgo ${cls}" href="${esc(c.link)}" target="_blank" rel="noopener nofollow">Participer sur ${esc(CC_NETS[c.net])} ${ic('ext')}</a>`;
const ccNetPill=c=>`<span class="pill ccnet ccnet-${c.net}">${CC_NETS[c.net]}</span>`;
function ccStatus(c){
  if(!me()) return '';
  const m=ccMine(c); if(m.participe) return '<span class="pill ok">Participé ✓</span>';
  if(m.started&&c.steps.length){ const left=m.need.filter(i=>!m.done.has(i)).length; return left?`<span class="pill wait">${plural(left,'étape restante','étapes restantes')}</span>`:''; }
  return '';
}
function ccCard(c){
  const m=me()?ccMine(c):null;
  const pct=m&&c.steps.length?Math.round(c.steps.filter((s,i)=>m.done.has(i)).length/c.steps.length*100):0;
  return `<article class="cccard${c.official?' ccoff':''}">
    <div class="cctop">${c.official?'<span class="pill ccoffpill">Concours officiel Bonszahé</span>':ccNetPill(c)}<span class="pill ${ccLeftCls(c)}">${ccLeftLabel(c)}</span></div>
    <h3><a href="#/concours/${encodeURIComponent(c.id)}">${ccLot(c)}</a></h3>
    <p class="muted ccmeta">${esc(ccOrg(c))} · fin ${ccDay(c.end)}${c.draw?` · tirage ${ccDay(c.draw)}`:''}</p>
    ${m&&m.started&&c.steps.length?`<div class="ccbar" aria-hidden="true"><span style="width:${pct}%"></span></div>`:''}
    <div class="ccacts">${ccStatus(c)}<a class="btn btn-primary btn-sm" href="#/concours/${encodeURIComponent(c.id)}">${m&&m.participe?'Voir':'Participer'}</a></div>
  </article>`;
}
const ccAddBtn=(cls='btn btn-sun')=>`<button class="${cls}" data-ccadd="">${ic('plus')}Ajouter un concours <span class="ccpts">+${CC_POINTS} pts</span></button>`;
// Rappel : journée entière le dernier jour du concours.
function ccIcs(c){
  const d=x=>isoDay(x).replace(/-/g,''), end=new Date(c.end); end.setDate(end.getDate()+1);
  const clean=t=>String(t||'').replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,' ');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bonszahe//FR','BEGIN:VEVENT',`UID:concours-${c.id}@bonszahe.com`,`DTSTAMP:${d(TODAY)}T000000Z`,`DTSTART;VALUE=DATE:${d(c.end)}`,`DTEND;VALUE=DATE:${d(end)}`,
    `SUMMARY:${clean('Dernier jour pour participer : '+c.lot)}`,`DESCRIPTION:${clean(ccOrg(c)+' · '+c.link)}`,'BEGIN:VALARM','TRIGGER:-PT12H','ACTION:DISPLAY',`DESCRIPTION:${clean('Concours : '+c.lot)}`,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
}
// Pastille sur « Profil » : concours suivis, pas terminés, qui finissent aujourd'hui ou demain.
const ccAlerts=()=>me()?activeConcours().filter(c=>{ const m=ccMine(c); return m.started&&!m.participe&&ccLeft(c)<=1; }):[];

function pageConcours(params){
  const net=CC_NETS[params.get('r')]?params.get('r'):'', soon=params.get('fin')==='3';
  const all=activeConcours(), official=all.filter(c=>c.official);
  const list=all.filter(c=>!c.official&&(!net||c.net===net)&&(!soon||ccLeft(c)<=3));
  const chip=(href,label,on)=>`<a class="chip" href="#/concours${href}" aria-pressed="${on}">${label}</a>`;
  return `<div class="wrap">
    <div class="pagehead"><h1>🎉 Concours à Mayotte</h1><p class="muted">Les concours Instagram, Facebook et TikTok des entreprises de l’île, triés par date de fin. Bonszahé n’organise pas ces concours : chaque fiche renvoie vers la publication officielle.</p></div>
    <div class="cchead">${ccAddBtn()}${me()?`<a class="btn btn-ghost" href="#/profil">Mes concours</a>`:''}</div>
    ${official.length?`<div class="ccgrid ccofficial">${official.map(ccCard).join('')}</div>`:''}
    <div class="chips" role="group" aria-label="Filtrer les concours">
      ${chip('','Tous',!net&&!soon)}${['instagram','facebook','tiktok'].map(n=>chip('?r='+n,CC_NETS[n],net===n)).join('')}${chip('?fin=3','Fin dans 3 jours ou moins',soon)}
    </div>
    ${list.length?`<div class="ccgrid">${list.map(ccCard).join('')}</div>`:
      `<div class="u5">${empty(all.length?'Aucun concours pour ce filtre':'Aucun concours en cours pour le moment','Vous avez vu un concours sur Instagram, Facebook ou TikTok ? Ajoutez-le : toute l’île pourra participer, et vous gagnez des points.',ccAddBtn())}</div>`}
    <div class="band community u13">
      <div><h2>Un concours vu sur les réseaux ?</h2><p>Ajoutez le lien de la publication, le lot et la date de fin. Il est publié tout de suite avec votre pseudo, et vous rapporte ${CC_POINTS} points 48 h plus tard s’il n’est pas signalé.</p></div>
      <div class="bandbtns">${ccAddBtn('btn btn-primary')}<a class="btn btn-ghost" href="#/classement">${ic('badge')}Voir le classement</a></div>
    </div>
    <div class="u8"></div>
  </div>`;
}
function pageConcoursDetail(id){
  const c=ccBy(id);
  if(!c||!ccLive(c)) return notFound('Ce concours est terminé','Il a pris fin ou a été retiré. Découvrez les concours encore en cours.','<a class="btn btn-primary" href="#/concours">Voir les concours</a>','#/concours');
  const b=c.biz&&bizBy(c.biz), m=me()?ccMine(c):{done:new Set(),participe:false,need:[]};
  const doneN=c.steps.filter((s,i)=>m.done.has(i)).length, pct=c.steps.length?Math.round(doneN/c.steps.length*100):0;
  const netName=CC_NETS[c.net];
  return `<div class="wrap ccpage">
    ${backBtn('#/concours','Concours')}
    <div class="cctop">${c.official?'<span class="pill ccoffpill">Concours officiel Bonszahé</span>':ccNetPill(c)}<span class="pill ${ccLeftCls(c)}">${ccLeftLabel(c)}</span><span class="muted">fin le ${ccDay(c.end)}${c.draw?` · tirage le ${ccDay(c.draw)}`:''}</span></div>
    <h1 class="cctitle">${ccLot(c)}</h1>
    <div class="ccgrid2">
      <div class="stack">
        <div class="card ccorg">${b?logo(b):''}<div class="grow"><small class="muted">Organisé par</small><strong>${esc(ccOrg(c))}</strong></div>${b?`<a class="link" href="#/entreprises/${b.slug}">Voir la fiche</a>`:''}</div>
        ${ccGo(c,'ccmob')}
        ${c.steps.length?`<div class="card">
          <div class="head"><h2 class="cch2">Ma progression</h2><span class="muted">${doneN} / ${c.steps.length} étape${c.steps.length>1?'s':''}</span></div>
          <div class="ccbar big" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
          <div class="ccsteps">${c.steps.map((s,i)=>`<button class="ccstep" data-ccstep="${esc(c.id)}" data-i="${i}" aria-pressed="${m.done.has(i)}"><span class="ccbox">${m.done.has(i)?ic('check'):''}</span><span>${esc(s)}</span></button>`).join('')}</div>
          <p class="note">${me()?(m.participe?'Bravo, vous avez fait toutes les étapes. Bonne chance pour le tirage !':'Cochez chaque étape une fois faite sur '+netName+' : vous la retrouvez dans « Mes concours ».'):'Connectez-vous pour cocher les étapes et suivre vos participations.'}</p>
        </div>`:`<div class="card"><h2 class="cch2">Pour participer</h2><p class="muted u10">Les étapes sont indiquées sur la publication ${esc(netName)}.</p>
          <button class="btn ${m.participe?'btn-ghost':'btn-sun'} btn-sm u10" data-ccdone="${esc(c.id)}" aria-pressed="${m.participe}">${m.participe?ic('check')+'J’ai participé':'Marquer comme « J’ai participé »'}</button></div>`}
        ${c.cond?`<p class="ccnote">${esc(c.cond)}</p>`:''}
      </div>
      <div class="stack ccside">
        ${ccGo(c,'')}
        ${c.game?`<a class="btn btn-ghost" href="${esc(c.link)}" target="_blank" rel="noopener nofollow">Voir la publication ${esc(netName)} ${ic('ext')}</a>`:''}
        <a class="btn btn-ghost" href="${ccIcs(c)}" download="concours-${esc(slugify(c.lot)||'bonszahe')}.ics">${ic('clock')}Me rappeler le dernier jour</a>
        <a class="btn btn-wa" href="${waHref(`🎉 Concours à Mayotte : ${c.lot} (${ccOrg(c)}), jusqu’au ${ccDay(c.end)} 👉 ${location.origin}/concours/${encodeURIComponent(c.id)}`)}" target="_blank" rel="noopener">Partager sur WhatsApp</a>
        <button class="linkbtn link" data-ccreport="${esc(c.id)}">Signaler : concours terminé ou faux</button>
        <p class="note">Bonszahé n’organise pas ce concours et n’est pas lié à ${esc(netName)}. ${c.game?'Les liens mènent à la publication et au jeu officiels.':'Le lien mène à la publication officielle.'}${c.byName?` Ajouté par <strong>${esc(c.byName)}</strong> le ${fmt(c.at)}.`:''}</p>
      </div>
    </div>
    <div class="u8"></div>
  </div>`;
}
function homeConcours(){
  const list=activeConcours(); if(!list.length) return '';
  const soon=list.some(c=>ccLeft(c)<=7);
  return `<section class="block ccband">
    <div class="wrap">
      <div class="head"><div><h2>🎉 Concours : ${soon?'dernière chance':'en ce moment'}</h2><p class="muted">${soon?'Ils se terminent bientôt. Participez avant le tirage.':'Les concours des entreprises de l’île sur les réseaux.'}</p></div><a class="link" href="#/concours">Tout voir</a></div>
      <div class="rail ccrail">${list.slice(0,6).map(ccCard).join('')}</div>
    </div>
  </section>`;
}
function myConcoursBlock(){
  const act=activeConcours(), mine=act.filter(c=>ccMine(c).started), done=mine.filter(c=>ccMine(c).participe).length;
  const added=CONCOURS.filter(c=>c.by===me().id).length;
  return `<div id="mes-concours">
    <div class="head"><h2>Mes concours</h2><a class="link" href="#/concours">Tous les concours</a></div>
    <div class="stats four ccstats">
      <div class="stat"><b>${mine.length}</b><span>Suivis</span></div>
      <div class="stat"><b>${done}</b><span>Participés</span></div>
      <div class="stat"><b>${added}</b><span>Ajoutés</span></div>
      <div class="stat"><b>${act.length}</b><span>En cours</span></div>
    </div>
    ${mine.length?`<div class="ccgrid u10">${mine.map(ccCard).join('')}</div>`:`<p class="muted u10">Cochez les étapes d’un concours pour le retrouver ici, avec un rappel avant la fin.</p>`}
    <div class="u10">${ccAddBtn('btn btn-sun btn-sm')}</div>
  </div>`;
}
function concoursAudit(){
  const list=CONCOURS.filter(c=>c.status!=='retire'&&c.end&&c.end>=inDays(-30)).sort((a,z)=>z.at-a.at);
  return `<div class="head u13"><div><h2>Concours</h2><p class="muted">${activeConcours().length} en ligne. Un concours est masqué après ${CC_MASK} signalements de membres différents, ou un seul de votre part ou de l’entreprise.</p></div></div>
    ${list.length?`<div class="list">${list.map(c=>`<div class="li"><div class="grow"><a class="link" href="#/concours/${encodeURIComponent(c.id)}"><strong>${esc(c.lot)}</strong></a><small>${esc(ccOrg(c))} · ${CC_NETS[c.net]} · fin ${ccDay(c.end)} · ajouté par ${esc(c.byName||memberName(c.by))}${ccReports(c.id).length?` · ⚠️ ${ccReports(c.id).length} signalement(s) : ${ccReports(c.id).map(r=>esc(r.motif||'sans motif')).join(', ')}`:''}${ccLive(c)?'':' · masqué ou terminé'}</small></div><button class="btn btn-ghost btn-sm" data-ccretire="${esc(c.id)}">Retirer</button></div>`).join('')}</div>`:'<p class="muted">Aucun concours pour le moment.</p>'}`;
}
function concoursDialog(){
  if(!requireLogin('Connectez-vous pour ajouter un concours : il sera publié avec votre pseudo et vous rapportera des points.',()=>concoursDialog())) return;
  const min=isoDay(TODAY);
  openDialog(`<header><div><h2 id="dlgTitle">Ajouter un concours</h2><p class="u14 note">Publié tout de suite sous le pseudo <strong>${esc(me().name)}</strong>. ${CC_POINTS} points 48 h plus tard, s’il n’est pas signalé.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="concoursForm">
    <label>Lien de la publication<input name="lien" type="url" required placeholder="https://www.instagram.com/p/…" inputmode="url"></label>
    <label>Lien du jeu <span class="opt">(si on joue sur un site, facultatif)</span><input name="lienJeu" type="url" placeholder="https://…" inputmode="url"></label>
    <label>Lot à gagner<input name="lot" required maxlength="90" placeholder="Ex. Un bon d’achat de 100 €"></label>
    <label>Organisé par<select name="biz"><option value="">Une entreprise qui n’est pas dans l’annuaire</option>${[...B].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(x=>`<option value="${x.slug}">${esc(x.name)}</option>`).join('')}</select></label>
    <label class="ccorgfield">Nom de l’organisateur <span class="opt">(si pas dans la liste)</span><input name="org" maxlength="60" placeholder="Ex. le nom du compte Instagram"></label>
    <div class="two">
      <label>Date de fin<input name="fin" type="date" required min="${min}"></label>
      <label>Date du tirage <span class="opt">(facultatif)</span><input name="tirage" type="date" min="${min}"></label>
    </div>
    <label>Étapes pour participer <span class="opt">(une par ligne)</span><textarea name="etapes" rows="4" placeholder="S’abonner au compte&#10;Aimer la publication&#10;Identifier 2 amis en commentaire&#10;Bonus : partager en story"></textarea></label>
    <label>Conditions <span class="opt">(facultatif)</span><input name="cond" maxlength="240" placeholder="Ex. Réservé à Mayotte, 18 ans et plus"></label>
    <button class="btn btn-primary" type="submit">Publier le concours</button>
  </form>`);
}
function ccReportDialog(id){
  const c=ccBy(id); if(!c) return;
  openDialog(`<header><div><h2 id="dlgTitle">Signaler ce concours</h2><p class="u14 note">${esc(c.lot)}. Il est masqué après ${CC_MASK} signalements de membres différents.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="ccReportForm" data-id="${esc(id)}">
    <div class="radios">${['Concours terminé','Faux concours ou arnaque','Lien qui ne marche pas','Autre problème'].map((m,i)=>`<label class="radio"><input type="radio" name="motif" value="${m}"${i?'':' checked'}> ${m}</label>`).join('')}</div>
    <button class="btn btn-primary" type="submit">Envoyer le signalement</button>
  </form>`);
}
async function ccSave(c,done,participe){
  const data={concours:c.id,etapes:[...done].sort((a,z)=>a-z).join(','),participe:!!participe};
  const cur=MINE.cc[c.id];
  MINE.cc[c.id]={row:cur&&cur.row,done:[...done],participe:!!participe};
  try{
    if(cur&&cur.row) await call('PUT',`/wix-data/v2/items/${encodeURIComponent(cur.row)}`,{dataCollectionId:'ParticipationsConcours',dataItem:{id:cur.row,data}});
    else{ const r=await sendToWix('ParticipationsConcours',data); MINE.cc[c.id].row=r.dataItem&&r.dataItem.id; }
  }catch(err){ if(cur) MINE.cc[c.id]=cur; else delete MINE.cc[c.id]; throw err; }
}

/* ---------- Routeur ---------- */
const app=document.getElementById('app');
let lastDeal='';
function route(){
  routedH=curH();
  const h=routedH.slice(1)||'/';
  const [path,qs]=h.split('?');
  const parts=path.split('/').filter(Boolean);
  const params=new URLSearchParams(qs||'');
  const p=parts[0]||'home';
  let html='', nav=p, title='Bonszahé — Acheter malin à Mayotte';
  if(p==='home') html=pageHome();
  else if(p==='entreprises' && parts[1]){ html=pageBusiness(parts[1]); nav='entreprises'; const b=B.find(x=>x.slug===parts[1]); if(b){ title=`${b.name} : codes promo et bons plans | Bonszahé`; track('vue',parts[1]); } }
  else if(p==='bon-plan'&&parts[1]){ const id=decodeURIComponent(parts[1]); if(id!==lastDeal){ lastDeal=id; replyTo=''; } html=pageDeal(id); nav='tendances'; const c=baseCodes.find(x=>x.id===id); if(c) title=`${c.deal} chez ${bizBy(c.biz).name} | Bonszahé`; }
  else if(p==='alertes'){ html=pageAlertes(); nav='profil'; title='Mes alertes | Bonszahé'; }
  else if(p==='demandes'&&parts[1]){ const id=decodeURIComponent(parts[1]); if(id!==lastDeal){ lastDeal=id; replyTo=''; } html=pageDemande(id); nav='demandes'; title='Demande de bon plan | Bonszahé'; }
  else if(p==='demandes'){ html=pageDemandes(params); title='Demandes de bons plans | Bonszahé'; }
  else if(p==='invite'&&parts[1]){ html=pageInvite(decodeURIComponent(parts[1]),params); nav='profil'; title='Invitation | Bonszahé'; }
  else if(p==='recompenses'){ html=pageRecompenses(); nav='profil'; title='Récompenses du mois | Bonszahé'; }
  else if(p==='prix'){ html=pagePrix(params); nav='home'; title='Prix à Mayotte : comparez les prix des produits du quotidien | Bonszahé'; }
  else if(p==='semaine'){ html=pageSemaine(); nav='home'; title='Les bons plans de la semaine à Mayotte | Bonszahé'; }
  else if(p==='catalogues'){ html=pageCatalogues(params); nav='home'; title='Catalogues & arrivages des magasins de Mayotte | Bonszahé'; }
  else if(p==='controle'){ html=pageControle(); nav='profil'; title='Contrôle | Bonszahé'; }
  else if(p==='temps-forts'&&parts[1]){ html=pageTempsFort(parts[1]); nav='home'; const t=tfBy(parts[1]); if(t) title=`${t.title} : les bons plans à Mayotte | Bonszahé`; }
  else if(p==='temps-forts'){ html=pageTempsForts(); nav='home'; title='Temps forts à Mayotte | Bonszahé'; }
  else if(p==='a-propos'){ html=pageAbout(); title='À propos | Bonszahé'; }
  else if(p==='contact'){ html=pageContact(); title='Contact | Bonszahé'; }
  else if(p==='mentions-legales'){ html=pageMentions(); title='Mentions légales | Bonszahé'; }
  else if(p==='confidentialite'){ html=pagePrivacy(); title='Politique de confidentialité | Bonszahé'; }
  else if(p==='tendances'){ html=pageTrends(params); title='Tendances : les bons plans qui chauffent | Bonszahé'; }
  else if(p==='concours'&&parts[1]){ const id=decodeURIComponent(parts[1]); html=pageConcoursDetail(id); nav='home'; const c=ccBy(id); if(c) title=`Concours : ${c.lot} | Bonszahé`; }
  else if(p==='concours'){ html=pageConcours(params); nav='home'; title='Concours à Mayotte : Instagram, Facebook, TikTok | Bonszahé'; }
  else if(p==='evenements'){ html=pageEvents(params); title='Événements à Mayotte | Bonszahé'; }
  else if(p==='blog'&&!parts[1]&&(params.get('post')||new URLSearchParams(location.search).get('post'))){ const sl=params.get('post')||new URLSearchParams(location.search).get('post'); history.replaceState(null,'',PATHMODE?'/blog/'+encodeURIComponent(sl):location.pathname+'#/blog/'+encodeURIComponent(sl)); return route(); }
  else if(p==='blog'&&parts[1]){ const a=artBy(decodeURIComponent(parts[1])); html=pageArticle(a); nav='blog'; title=a?`${a.title} | Bonszahé`:'Article introuvable | Bonszahé'; }
  else if(p==='blog'){ html=pageBlog(params); title='Le blog Bonszahé | Bonszahé'; }
  else if(p==='classement'){ html=pageRanking(); nav='profil'; title='Classement de la communauté | Bonszahé'; }
  else if(p==='entreprises') html=pageDirectory(params);
  else if(p==='codes') html=pageCodes(params);
  else if(p==='categories') html=pageCategories();
  else if(p==='carte'){ html=pageMap(params); title='Carte des magasins de Mayotte | Bonszahé'; }
  else if(p==='recherche') html=pageSearch(params);
  else if(p==='favoris') html=pageFavs();
  else if(p==='profil') html=pageProfile();
  else if(p==='home') { html=pageHome(); nav='home'; }
  else { html=notFound('Cette page n’existe pas','Le lien est peut-être incomplet ou ancien.','<a class="btn btn-primary" href="#/">Retour à l’accueil</a>','#/'); nav=''; title='Page introuvable | Bonszahé'; }
  storeMap=dropMap(storeMap); meMarker=null;
  app.innerHTML=html;
  applySeo(path,params,title);
  if(p==='entreprises'&&!parts[1]) drawDirectory();
  if(p==='codes') drawCodes();
  if(p==='prix') drawPrixGrid(communeFrom(params.get('c')||'')||'');
  syncTabbar();
  document.querySelectorAll('[data-nav]').forEach(a=>{ a.getAttribute('data-nav')===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'); });
  document.getElementById('loginBtn').textContent=me()?me().name:'Connexion';
  const nAlert=p==='alertes'?0:alertDeals(true).length+alertCatalogues(true).length+dmReplyAlerts(true).length+ccAlerts().length;
  document.querySelectorAll('#loginBtn,.bottomnav a[data-nav="profil"]').forEach(el=>nAlert?el.setAttribute('data-alert',nAlert>9?'9+':nAlert):el.removeAttribute('data-alert'));
  if(p==='profil') drawPro();
  if(p==='carte') drawMap();
  if(p==='blog'&&!parts[1]&&HOLO_STATE==='embed') mountHoloEmbed();
  if(!quietRender){ pageIn(); reveal(app); }
  checkRewards();
  window.scrollTo(0,!quietRender&&navBack&&scrollMemo[curH()]||0);
  // Événements : après le choix d'un jour ou d'un mois, on reste sur le calendrier au lieu de remonter en haut.
  if(p==='evenements'&&!quietRender&&!navBack&&(params.get('d')||params.get('m'))){ const el=document.querySelector(params.get('d')?'.evlisthead':'.evcal'); if(el) window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-90); }
  if(p==='recherche'&&!params.get('q')) document.getElementById('sq')?.focus();
}
// Référencement : titre, description, adresse canonique, aperçus de partage et données structurées de la page.
const INDEXABLE_HOST=location.hostname==='bonszahe.com';
function applySeo(path,params,fallbackTitle){
  if(!window.BZSEO){ document.title=fallbackTitle; return; }
  let m; try{ m=BZSEO.meta(path||'/',params,{biz:B,codes:activeCodes(),tf:TEMPS,arts:ARTICLES},{today:TODAY,withoutBody:true}); }catch(e){ console.warn(e); document.title=fallbackTitle; return; }
  document.title=m.title;
  const set=(sel,attr,val)=>{ const el=document.head.querySelector(sel); if(el) el.setAttribute(attr,val); };
  set('meta[name="description"]','content',m.desc);
  set('meta[name="robots"]','content',INDEXABLE_HOST?m.robots:'noindex,follow');
  set('link[rel="canonical"]','href',m.canonical);
  set('meta[property="og:title"]','content',m.title); set('meta[name="twitter:title"]','content',m.title);
  set('meta[property="og:description"]','content',m.desc); set('meta[name="twitter:description"]','content',m.desc);
  set('meta[property="og:url"]','content',m.canonical); set('meta[property="og:type"]','content',m.type);
  set('meta[property="og:image"]','content',m.image); set('meta[name="twitter:image"]','content',m.image);
  const ld=document.getElementById('ld'); if(ld) ld.textContent=JSON.stringify(m.ld);
}
function refresh(){ const y=window.scrollY; quietRender=true; try{ route(); }finally{ quietRender=false; } window.scrollTo(0,y); }
function onNav(){ trackNav(curH()); if(dlg.open){ dlgByNav=true; dlg.close(); } route(); }
function go(h){ if(!PATHMODE){ if(location.hash===h) onNav(); else location.hash=h; return; } if(h!==curH()) history.pushState(null,'',toUrl(h)); onNav(); }
window.addEventListener('hashchange',()=>{ if(PATHMODE){ if(!location.hash.startsWith('#/')) return; history.replaceState(null,'',location.hash.slice(1)); } onNav(); });
if(PATHMODE){
  // Liens internes en vraies adresses (lisibles par Google) et navigation sans rechargement.
  const fixA=a=>a.setAttribute('href',a.getAttribute('href').slice(1));
  const fixAll=root=>root.querySelectorAll('a[href^="#/"]').forEach(fixA);
  fixAll(document);
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='attributes'){ if(m.target.matches('a[href^="#/"]')) fixA(m.target); return; }
    m.addedNodes.forEach(n=>{ if(n.nodeType!==1) return; if(n.matches('a[href^="#/"]')) fixA(n); fixAll(n); });
  })).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  window.addEventListener('popstate',()=>{ if(curH()!==routedH) onNav(); });
}
let scrollT; window.addEventListener('scroll',()=>{ clearTimeout(scrollT); scrollT=setTimeout(()=>{ scrollMemo[curH()]=window.scrollY; },120); },{passive:true});

/* ---------- Animations (légères, coupées si « réduire les animations ») ---------- */
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let quietRender=false; // vrai pendant refresh() : pas d'animation d'entrée quand on reste sur la même page
// Apparition douce des cartes au défilement
const revealObs='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{ if(!en.isIntersecting) return;
  const el=en.target; revealObs.unobserve(el); el.classList.add('in'); setTimeout(()=>el.classList.remove('rv','in'),700); }),{rootMargin:'0px 0px -6% 0px'}):null;
function reveal(root){
  if(CALM||!revealObs) return;
  let k=0;
  root.querySelectorAll('.coupon,.biz,.event,.cat,.prow,.ranking li,.bdg,.dm,.tfcard,.lot,.commucard').forEach(el=>{
    if(el.closest('dialog')) return;
    el.classList.add('rv'); el.style.setProperty('--d',Math.min(k++,5)*60+'ms'); revealObs.observe(el);
  });
}
// Fondu court au changement de page
function pageIn(){ if(CALM) return; app.classList.remove('pagein'); void app.offsetWidth; app.classList.add('pagein'); }
// Moro / Maji : la flamme grossit et des 🔥 s'envolent, ou une goutte tombe
function heatFx(id,dir){
  if(CALM) return;
  document.querySelectorAll(`.hb[data-moro="${CSS.escape(id)}"][data-dir="${dir}"]`).forEach(b=>{
    const box=b.closest('.heat'); if(!box) return;
    b.classList.add('pop'); box.querySelector('.hv b')?.classList.add('bump');
    const x=b.offsetLeft+b.offsetWidth/2, n=dir==='moro'?6:1;
    for(let i=0;i<n;i++){
      const p=document.createElement('span'); p.className='fx fx-'+dir; p.textContent=dir==='moro'?'🔥':'💧'; p.setAttribute('aria-hidden','true');
      p.style.left=x+'px'; p.style.setProperty('--x',(dir==='moro'?Math.round(Math.random()*56-28):0)+'px'); p.style.animationDelay=i*45+'ms';
      box.appendChild(p); setTimeout(()=>p.remove(),1100);
    }
  });
}
// Confettis quand on gagne un badge ou un niveau
function confetti(){
  if(CALM) return;
  const wrap=document.createElement('div'); wrap.className='confetti'; wrap.setAttribute('aria-hidden','true');
  const colors=['#E4502F','#FFB23F','#1FB5C9','#3B8F2C','#D9365E'];
  for(let i=0;i<36;i++){ const c=document.createElement('i');
    c.style.left=Math.random()*100+'%'; c.style.background=colors[i%colors.length];
    c.style.animationDuration=(1.4+Math.random()*1.1)+'s'; c.style.animationDelay=Math.random()*.25+'s'; c.style.setProperty('--r',Math.round(Math.random()*720-360)+'deg');
    wrap.appendChild(c); }
  document.body.appendChild(wrap); setTimeout(()=>wrap.remove(),2800);
}
function checkRewards(){
  const u=me(); if(!u||dataSource!=='wix') return;
  const s=statsFor(u.id), lv=levelOf(s.points).name;
  const got=BADGES.filter(bd=>{ const [v,g]=bd.val(s); return v>=g; }).map(bd=>bd.name);
  const k='bonszahe:rw:'+u.id; let prev=null;
  try{ prev=JSON.parse(localStorage.getItem(k)||'null'); }catch(e){}
  try{ localStorage.setItem(k,JSON.stringify({lv,b:got})); }catch(e){}
  if(!prev) return;
  const nb=got.filter(x=>!prev.b.includes(x));
  if(nb.length){ confetti(); toast('🎉 Nouveau badge : '+nb[0]); }
  else if(prev.lv!==lv&&LEVELS.findIndex(l=>l[1]===lv)>LEVELS.findIndex(l=>l[1]===prev.lv)){ confetti(); toast('🎉 Nouveau niveau : '+lv); }
}

/* ---------- Interactions ---------- */
const toastEl=document.getElementById('toast'); let tt;
function toast(msg){ toastEl.textContent=msg; toastEl.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>toastEl.classList.remove('show'),2600); }

async function copy(text){
  try{ await navigator.clipboard.writeText(text); return true; }
  catch(e){ const t=document.createElement('textarea'); t.value=text; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.select(); let ok=false; try{ok=document.execCommand('copy')}catch(_){} t.remove(); return ok; }
}

const dlg=document.getElementById('dlg'), dlgBody=document.getElementById('dlgBody');
let dlgByNav=false;
function openDialog(html){ dlgBody.innerHTML=html; if(!dlg.open){ dlg.showModal(); try{ history.pushState({bzDlg:1},''); }catch(e){} } dlgBody.querySelector('input,select,textarea')?.focus(); }
window.addEventListener('popstate',()=>{ if(dlg.open&&!(history.state&&history.state.bzDlg)){ dlgByNav=true; dlg.close(); } });

let proposeTF='';
function proposeDialog(slug,type){
  if(!requireLogin(type==='offre'?'Connectez-vous pour partager une offre : elle sera publiée avec votre pseudo.':'Connectez-vous pour partager un code : il sera publié avec votre pseudo et vous rapportera des points.',()=>proposeDialog(slug,type))) return;
  const b=slug&&bizBy(slug);
  const t=new Date(); const min=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
  openDialog(`<header><div><h2 id="dlgTitle">Proposer un code promo</h2><p class="u14 note">Publié tout de suite sous le pseudo <strong>${esc(me().name)}</strong>. La communauté confirme ensuite s’il fonctionne.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <form class="form" id="proposeForm">
    ${b?`<div class="for">${logo(b)}<div><small class="muted">Pour l’entreprise</small><br><strong>${esc(b.name)}</strong></div><input type="hidden" name="biz" value="${b.slug}"></div>`:
      `<label>Entreprise<select name="biz" required><option value="">Choisir une entreprise</option>${[...B].sort((a,z)=>a.name.localeCompare(z.name,'fr')).map(x=>`<option value="${x.slug}">${esc(x.name)}</option>`).join('')}</select></label>`}
    <div class="seg typeseg" role="radiogroup" aria-label="Type d’offre"><label><input type="radio" name="type" value="code" checked> Code promo</label><label><input type="radio" name="type" value="magasin"> Offre en magasin</label><label><input type="radio" name="type" value="offre"> Offre sans code</label></div>
    <div class="two">
      <label class="codefield">Code<input class="u22" name="code" required placeholder="Ex. MAYOTTE20" maxlength="30"></label>
      <label>Avantage<input name="deal" required placeholder="-15 %, livraison offerte…" maxlength="60"></label>
    </div>
    <label>Détail <span class="opt">(facultatif)</span><input name="detail" placeholder="Ex. 20 % sur tout le site" maxlength="120"></label>
    <label>Conditions <span class="opt">(facultatif)</span><textarea name="cond" placeholder="Montant minimum, produits exclus…"></textarea></label>
    ${TEMPS.length?`<label>Temps fort <span class="opt">(facultatif)</span><select name="tf"><option value="">Aucun</option>${TEMPS.map(t=>`<option value="${t.slug}"${proposeTF===t.slug?' selected':''}>${esc(t.emoji)} ${esc(t.title)}</option>`).join('')}</select></label>`:''}
    <div class="two">
      <label class="expfield">Date d’expiration<span class="opt" hidden> (facultatif si inconnue)</span><input name="exp" type="date" required min="${min}"></label>
      <label>Lien de l’offre <span class="opt">(facultatif)</span><input name="link" type="url" placeholder="https://"></label>
    </div>
    <button class="btn btn-primary" type="submit">Publier le code</button>
  </form>`);
  if(type==='offre'){ const r=document.querySelector('#proposeForm input[name=type][value=offre]'); if(r){ r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); } document.getElementById('dlgTitle').textContent='Proposer une offre sans code'; }
}
/* ---------- Revendication d'une fiche entreprise ---------- */
// Fournisseurs d'e-mail grand public : jamais considérés comme « domaine officiel ».
const GENERIC_MAIL=/^(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|me|mac|aol|orange|wanadoo|sfr|neuf|free|laposte|bbox|gmx|proton|protonmail)\./;
const hostOf=u=>{ try{ return new URL(/^https?:/i.test(u)?u:'https://'+u).hostname.replace(/^www\./,'').toLowerCase(); }catch(e){ return ''; } };
const rootOf=h=>h.split('.').slice(-2).join('.');
function emailMatchesBiz(email,b){
  const d=(String(email).split('@')[1]||'').toLowerCase(); if(!d||GENERIC_MAIL.test(d)) return false;
  const official=[hostOf(b.web||''),(String(b.email||'').split('@')[1]||'').toLowerCase()].filter(x=>x&&!GENERIC_MAIL.test(x));
  return official.some(o=>rootOf(o)===rootOf(d));
}
// SIRET : 14 chiffres + clé de Luhn (exception La Poste : somme des chiffres multiple de 5).
function siretValid(v){
  const s=String(v).replace(/\s/g,''); if(!/^\d{14}$/.test(s)) return false;
  if(s.startsWith('356000000')) return [...s].reduce((a,c)=>a+ +c,0)%5===0;
  let sum=0; for(let i=0;i<14;i++){ let n=+s[13-i]; if(i%2){ n*=2; if(n>9) n-=9; } sum+=n; } return sum%10===0;
}
function claimDialog(slug){
  if(!requireLogin('Connectez-vous (ou créez un compte avec l’e-mail de votre entreprise) pour revendiquer une fiche.',()=>claimDialog(slug))) return;
  const b=slug&&bizBy(slug); const u=me();
  if(b&&b.owners.includes(u.id)){ toast('Vous gérez déjà cette fiche : retrouvez-la dans Mon espace.'); return; }
  const pending=MINE.claims.find(c=>c.status==='Nouvelle'&&(!b||c.entreprise===b.id));
  openDialog(`<header><div><h2 id="dlgTitle">${b?'Revendiquer '+esc(b.name):'Ajouter ou revendiquer mon entreprise'}</h2><p class="u14 note">Nous vérifions que vous représentez bien l’entreprise avant d’ouvrir votre espace pro.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  ${pending?`<p class="authmsg">Vous avez déjà une demande en cours${b?' pour cette entreprise':''}. Vous pouvez en envoyer une nouvelle si besoin.</p>`:''}
  <form class="form" id="claimForm">
    ${b?`<input type="hidden" name="biz" value="${b.slug}">`:
      `<label>Entreprise<select name="biz" required><option value="">Choisir votre entreprise</option>${[...B].sort((x,z)=>x.name.localeCompare(z.name,'fr')).map(x=>`<option value="${x.slug}">${esc(x.name)}</option>`).join('')}<option value="__new__">Mon entreprise n’est pas dans la liste</option></select></label>
      <label class="newbiz" hidden>Nom de l’entreprise<input name="name" maxlength="80"></label>`}
    <div class="two"><label>Votre nom<input name="contact" required autocomplete="name" maxlength="80"></label><label>Téléphone<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label></div>
    <label>Numéro SIRET <span class="opt">(14 chiffres)</span><input name="siret" required inputmode="numeric" maxlength="17" placeholder="123 456 789 00012"></label>
    <p class="note">Compte utilisé : <strong>${esc(u.email)}</strong>. Si cet e-mail utilise le domaine de votre entreprise (ex. contact@votre-site.yt), la vérification est plus rapide.</p>
    <label>Message <span class="opt">(facultatif)</span><textarea name="msg" maxlength="500" placeholder="Votre rôle dans l’entreprise, vos promotions…"></textarea></label>
    <p class="note err" id="claimErr" role="alert"></p>
    <button class="btn btn-primary" type="submit">Envoyer la demande</button>
  </form>`);
}

document.addEventListener('click',e=>{ const z=e.target.closest('.map .zone'); if(z){ selectCommune(z.dataset.commune); } });
document.addEventListener('keydown',e=>{ const z=e.target.closest&&e.target.closest('.map .zone'); if(z&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); selectCommune(z.dataset.commune); } });
async function vote(id,dir){
  const mv=myVote(id);
  if(mv&&mv.dir===dir){
    await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(mv.id)}?dataCollectionId=Votes`);
    VOTES=VOTES.filter(v=>v.id!==mv.id); return 'retire';
  }
  if(mv){
    await call('PUT',`/wix-data/v2/items/${encodeURIComponent(mv.id)}`,{dataCollectionId:'Votes',dataItem:{data:{code:id,sens:dir}}});
    mv.dir=dir; mv.at=new Date(); return dir;
  }
  const r=await sendToWix('Votes',{code:id,sens:dir});
  VOTES.push({id:r.dataItem&&r.dataItem.id,code:id,dir,owner:me().id,at:new Date()});
  return dir;
}
async function moroVote(id,dir){
  const mv=myMoro(id);
  if(mv&&mv.dir===dir){
    await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(mv.id)}?dataCollectionId=Moro`);
    MOROS=MOROS.filter(v=>v.id!==mv.id); return 'retire';
  }
  if(mv){
    await call('PUT',`/wix-data/v2/items/${encodeURIComponent(mv.id)}`,{dataCollectionId:'Moro',dataItem:{data:{code:id,sens:dir}}});
    mv.dir=dir; mv.at=new Date(); return dir;
  }
  const r=await sendToWix('Moro',{code:id,sens:dir});
  MOROS.push({id:r.dataItem&&r.dataItem.id,code:id,dir,owner:me().id,at:new Date()});
  return dir;
}
async function reloadAll(){ try{ await loadData(); await loadMine(); }catch(e){ console.warn(e); } refresh(); }

document.addEventListener('click',async e=>{
  const t=e.target.closest('button,a'); if(!t) return;
  if(t.hasAttribute('data-back')&&navStack.length>1){ e.preventDefault(); history.back(); return; }
  if(t.dataset.install!==undefined){ e.preventDefault(); installApp(); return; }
  if(t.dataset.suggest!==undefined){ e.preventDefault(); suggestDialog(t.dataset.suggest||(B.some(b=>me()&&b.owners.includes(me().id))?'pro':'membre')); return; }
  if(t.dataset.track){ track(t.dataset.track,t.dataset.trackbiz); return; }
  if(t.dataset.caisse){ caisseDialog(t.dataset.caisse); track('caisse',t.dataset.copybiz,t.dataset.caisse); return; }
  if(t.dataset.copy!==undefined){
    const ok=await copy(t.dataset.copy);
    if(!t.classList.contains('copied')){ const old=t.innerHTML; t.innerHTML=ic('check')+'Copié !'; t.classList.add('copied'); setTimeout(()=>{ t.innerHTML=old; t.classList.remove('copied'); },1800); }
    if(ok&&!CALM&&navigator.vibrate) try{ navigator.vibrate(25); }catch(_){}
    toast(ok?`Code ${t.dataset.copy} copié`:`Copiez le code : ${t.dataset.copy}`);
    if(t.dataset.copybiz) track('copie',t.dataset.copybiz,t.dataset.copyid);
  }
  else if(t.dataset.vote){
    const id=t.dataset.vote, dir=t.dataset.dir;
    if(!requireLogin('Connectez-vous pour donner votre avis : chaque avis vous rapporte 1 point.',()=>refresh())) return;
    t.disabled=true;
    try{
      const res=await vote(id,dir); refresh();
      toast(res==='up'?'Merci ! Votre avis aide la communauté.':res==='down'?'Merci, le code est signalé. Il disparaît s’il est signalé plusieurs fois.':'Avis retiré');
    }catch(err){ console.warn(err); t.disabled=false; toast('Avis non enregistré. Réessayez dans un instant.'); }
  }
  else if(t.dataset.moro){
    const id=t.dataset.moro, dir=t.dataset.dir;
    if(!requireLogin('Connectez-vous pour donner du Moro 🔥 ou du Maji 💧 aux bons plans.',()=>refresh())) return;
    t.disabled=true;
    try{
      const res=await moroVote(id,dir); refresh(); if(res==='moro'||res==='maji') heatFx(id,res);
      toast(res==='moro'?'🔥 Moro ! Le bon plan chauffe.':res==='maji'?'💧 Maji, le bon plan refroidit.':'Avis retiré');
    }catch(err){ console.warn(err); t.disabled=false; toast('Avis non enregistré. Réessayez dans un instant.'); }
  }
  else if(t.dataset.like){
    if(!requireLogin('Connectez-vous pour aimer les commentaires.',()=>refresh())) return;
    t.disabled=true;
    try{ await toggleLike(t.dataset.like); refresh(); }catch(err){ console.warn(err); t.disabled=false; toast('Action impossible. Réessayez.'); }
  }
  else if(t.dataset.reply!==undefined){
    if(t.dataset.reply&&!requireLogin('Connectez-vous pour répondre.',()=>refresh())) return;
    replyTo=t.dataset.reply; refresh();
    const ta=replyTo&&document.querySelector(`#cm-${CSS.escape(replyTo)} textarea`); if(ta) ta.focus();
  }
  else if(t.dataset.delcomment){
    if(!confirm('Supprimer ce commentaire ?')) return;
    try{ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(t.dataset.delcomment)}?dataCollectionId=Commentaires`); COMMENTS=COMMENTS.filter(x=>x.id!==t.dataset.delcomment); refresh(); toast('Commentaire supprimé'); }
    catch(err){ console.warn(err); toast('Suppression impossible. Réessayez.'); }
  }
  else if(t.dataset.report){
    if(!requireLogin('Connectez-vous pour signaler un commentaire.',()=>reportDialog(t.dataset.report))) return;
    reportDialog(t.dataset.report);
  }
  else if(t.dataset.csort){ commentSort=t.dataset.csort; refresh(); }
  else if(t.dataset.needlogin){ requireLogin(t.dataset.needlogin==='demande'?'Connectez-vous pour publier une demande ou y répondre.':'Connectez-vous pour commenter : chaque commentaire vous rapporte 1 point.',()=>refresh()); }
  else if(t.dataset.copytext){ const ok=await copy(t.dataset.copytext); toast(ok?'Message copié : collez-le dans WhatsApp, Facebook ou Instagram !':'Copie impossible : sélectionnez le message ci-dessous.'); }
  else if(t.dataset.copylink){ const ok=await copy(t.dataset.copylink); toast(ok?'Lien copié : collez-le où vous voulez !':'Copiez le lien : '+t.dataset.copylink); }
  else if(t.dataset.fav){
    e.preventDefault();
    const s=t.dataset.fav; const i=S.favs.indexOf(s);
    if(i>=0){S.favs.splice(i,1); toast('Retiré des favoris');} else {S.favs.push(s); toast('Ajouté aux favoris');}
    save(); refresh();
  }
  else if(t.dataset.commune){ selectCommune(t.dataset.commune); }
  else if(t.dataset.evt){ eventDialog(t.dataset.evt); }
  else if(t.dataset.ccadd!==undefined){ concoursDialog(); }
  else if(t.dataset.ccreport){ if(!requireLogin('Connectez-vous pour signaler un concours.',()=>ccReportDialog(t.dataset.ccreport))) return; ccReportDialog(t.dataset.ccreport); }
  else if(t.dataset.ccstep||t.dataset.ccdone){
    const c=ccBy(t.dataset.ccstep||t.dataset.ccdone); if(!c) return;
    if(!requireLogin('Connectez-vous pour suivre vos participations aux concours.',()=>refresh())) return;
    const m=ccMine(c), done=new Set(m.done); let part=!!(MINE.cc[c.id]&&MINE.cc[c.id].participe);
    if(t.dataset.ccstep){ const i=+t.dataset.i; done.has(i)?done.delete(i):done.add(i); part=c.steps.length?m.need.length>0&&m.need.every(x=>done.has(x)):part; }
    else part=!part;
    t.disabled=true;
    try{ await ccSave(c,done,part); refresh(); if(part&&!m.participe) toast('🎉 Bravo, vous avez participé ! Bonne chance pour le tirage.'); }
    catch(err){ console.warn(err); t.disabled=false; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Enregistrement impossible. Réessayez.'); }
  }
  else if(t.dataset.ccretire&&isAdmin()){
    const c=ccBy(t.dataset.ccretire); if(!c||!confirm('Retirer ce concours du site ?')) return;
    t.disabled=true;
    const data={}; Object.keys(c.raw).forEach(k=>{ if(k[0]!=='_') data[k]=c.raw[k]; }); data.statut='Retiré';
    try{ await call('PUT',`/wix-data/v2/items/${encodeURIComponent(c.id)}`,{dataCollectionId:'Concours',dataItem:{id:c.id,data}}); c.status='retire'; c.raw.statut='Retiré'; PTS=null; refresh(); toast('Concours retiré.'); }
    catch(err){ console.warn(err); t.disabled=false; toast('Retrait impossible. Réessayez.'); }
  }
  else if(t.dataset.proposeoffer!==undefined){ proposeTF=''; proposeDialog(t.dataset.proposeoffer,'offre'); }
  else if(t.dataset.propose!==undefined){ proposeTF=t.dataset.tf||''; proposeDialog(t.dataset.propose); }
  else if(t.dataset.claim!==undefined){ claimDialog(t.dataset.claim); }
  else if(t.dataset.editbiz){ editBizDialog(t.dataset.editbiz); }
  else if(t.dataset.retire){ retireDialog(t.dataset.retire); }
  else if(t.dataset.exclude&&isAdmin()){ excludeDialog(t.dataset.exclude); }
  else if((t.dataset.reinstate||t.dataset.validate||t.dataset.unvalidate)&&isAdmin()){
    t.disabled=true;
    try{
      if(t.dataset.reinstate){ await reinstateMember(t.dataset.reinstate); toast('Membre réintégré au programme de points.'); }
      else if(t.dataset.validate){ await validateMonth(t.dataset.validate); toast('🏆 Gagnants validés : ils sont annoncés sur la page Récompenses.'); }
      else{ await unvalidateMonth(t.dataset.unvalidate); toast('Validation annulée.'); }
      refresh();
    }catch(err){ console.warn(err); t.disabled=false; toast('Enregistrement impossible. Réessayez.'); }
  }
  else if(t.dataset.properiod){ proDays=+t.dataset.properiod; drawPro(); }
  else if(t.dataset.focus){ focusShop(t.dataset.focus); }
  else if(t.dataset.follow){
    const type=t.dataset.follow, val=t.dataset.val, label=t.dataset.label;
    if(!requireLogin('Connectez-vous pour créer une alerte et être prévenu des nouveaux bons plans.',()=>refresh())) return;
    t.disabled=true;
    try{ const on=await toggleFollow(type,val,type==='entreprise'?(bizBy(val)||{}).name||val:val); refresh(); toast(on?'🔔 Alerte créée : vous serez prévenu des nouveaux bons plans.':'Alerte supprimée'); }
    catch(err){ console.warn(err); t.disabled=false; toast(err.max?'Vous avez déjà 20 alertes : supprimez-en une.':'Action impossible. Réessayez.'); }
  }
  else if(t.dataset.delalert){
    t.disabled=true;
    try{ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(t.dataset.delalert)}?dataCollectionId=Alertes`); MINE.alerts=MINE.alerts.filter(a=>a.id!==t.dataset.delalert); refresh(); toast('Alerte supprimée'); }
    catch(err){ console.warn(err); t.disabled=false; toast('Suppression impossible. Réessayez.'); }
  }
  else if(t.dataset.dmresolve){
    const d=DEMANDES.find(x=>x.id===t.dataset.dmresolve); if(!d) return; t.disabled=true;
    try{ await saveDemande(d,'resolue'); refresh(); toast('✓ Demande marquée comme résolue. Merci à la communauté !'); }catch(err){ console.warn(err); t.disabled=false; toast('Action impossible. Réessayez.'); }
  }
  else if(t.dataset.dmdel){
    if(!confirm('Supprimer cette demande ?')) return; t.disabled=true;
    try{ await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(t.dataset.dmdel)}?dataCollectionId=Demandes`); DEMANDES=DEMANDES.filter(x=>x.id!==t.dataset.dmdel); go('#/demandes'); toast('Demande supprimée'); }
    catch(err){ console.warn(err); t.disabled=false; toast('Suppression impossible. Réessayez.'); }
  }
  else if(t.id==='nearMe'){ nearMe(t); }
  else if(t.dataset.proevent){ proEventDialog(t.dataset.proevent); }
  else if(t.dataset.offer){ offerDialog(t.dataset.offer); }
  else if(t.dataset.prixform!==undefined){ prixDialog(t.dataset.prixform); }
  else if(t.dataset.prixmode){ prixState.mode=t.dataset.prixmode==='ligne'?'ligne':'rayon'; prixState.site=''; refresh(); }
  else if(t.dataset.prixsite!==undefined){ prixState.site=prixState.site===t.dataset.prixsite?'':t.dataset.prixsite; refresh(); }
  else if(t.dataset.prixens!==undefined){ prixState.ens=prixState.ens===t.dataset.prixens?'':t.dataset.prixens; refresh(); }
  else if(t.dataset.prixcat!==undefined){ prixState.cat=t.dataset.prixcat; document.querySelectorAll('[data-prixcat]').forEach(b=>b.setAttribute('aria-pressed',b===t)); drawPrixGrid(prixCom()); }
  else if(t.dataset.prixprod){ prixProdDialog(t.dataset.prixprod); }
  else if(t.dataset.prixphoto){ photoDialog(t.dataset.prixphoto); }
  else if(t.dataset.demprod!==undefined){ demandeProduitDialog(t.dataset.demprod); }
  else if(t.dataset.prixfam){ prixProdDialog(t.dataset.prixfam,t.dataset.f==='1'); }
  else if(t.dataset.panierbase!==undefined){ PANIER_BASE.forEach(([n,f])=>{ const p=PRODUITS.find(x=>x.nom===n&&x.format===f); if(p&&!PANIER[p.id]) PANIER[p.id]=1; }); savePanier(); drawPanier(); }
  else if(t.dataset.panierqty){ const id=t.dataset.panierqty; PANIER[id]=Math.max(0,Math.min(99,(PANIER[id]||0)+(+t.dataset.d))); if(!PANIER[id]) delete PANIER[id]; savePanier(); drawPanier(); }
  else if(t.dataset.panieradd){ const id=t.dataset.panieradd; if(PANIER[id]) delete PANIER[id]; else PANIER[id]=1; savePanier(); t.textContent=PANIER[id]?'✓ Dans mon panier':'🧺 Ajouter au panier'; drawPanier(); }
  else if(t.dataset.panierclear!==undefined){ PANIER={}; savePanier(); drawPanier(); }
  else if(t.dataset.confprix){ if(!me()){ requireLogin('Connectez-vous pour confirmer un prix.',()=>refresh()); return; } t.disabled=true; try{ const on=await toggleConfirmPrix(t.dataset.confprix); refresh(); toast(on?'Merci, prix confirmé !':'Confirmation retirée.'); }catch(err){ console.warn(err); t.disabled=false; toast('Action impossible. Réessayez.'); } }
  else if((t.dataset.hideprix||t.dataset.showprix)&&isAdmin()){ t.disabled=true; try{ if(t.dataset.hideprix){ const r=await sendToWix('MasquagesPrix',{releve:t.dataset.hideprix,motif:'Prix incorrect'}); PRICE_HIDDEN[t.dataset.hideprix]=r.dataItem&&r.dataItem.id; } else { const id=t.dataset.showprix; await call('DELETE',`/wix-data/v2/items/${encodeURIComponent(PRICE_HIDDEN[id])}?dataCollectionId=MasquagesPrix`); delete PRICE_HIDDEN[id]; } refresh(); }catch(err){ console.warn(err); t.disabled=false; toast('Action impossible. Réessayez.'); } }
  else if(t.dataset.procatalog){ proCatalogDialog(t.dataset.procatalog); }
  else if(t.id==='codeReset'){ go('#/codes'); }
  else if(t.id==='dirReset'){ go('#/entreprises'); }
  else if(t.hasAttribute('data-close')){ dlg.close(); }
  else if(t.dataset.toast){ e.preventDefault(); toast(t.dataset.toast); }
  else if(t.dataset.authmode){ authMode=t.dataset.authmode; pendingState=null; redrawAuth(); }
  else if(t.hasAttribute('data-forgot')){
    const email=(t.closest('form').querySelector('[name=email]')||{}).value||'';
    if(!email){ toast('Saisissez d’abord votre e-mail'); return; }
    try{
      await call('POST','/_api/iam/recovery/v1/send-email',{email,redirect:{url:location.origin+'/',clientId:AUTH_CLIENT_ID}},await getAuthVisitorToken());
      toast('E-mail de réinitialisation envoyé');
    }catch(err){ console.warn(err); toast('Envoi impossible. Vérifiez l’adresse e-mail.'); }
  }
  else if(t.dataset.dircat!==undefined){ dirState.cat=t.dataset.dircat; document.querySelectorAll('[data-dircat]').forEach(b=>b.setAttribute('aria-pressed',b===t)); drawDirectory(); }
  else if(t.dataset.codetype!==undefined){ codeState.type=t.dataset.codetype; document.querySelectorAll('[data-codetype]').forEach(b=>b.setAttribute('aria-pressed',b===t)); drawCodes(); }
  else if(t.dataset.codecat!==undefined){ codeState.cat=t.dataset.codecat; document.querySelectorAll('[data-codecat]').forEach(b=>b.setAttribute('aria-pressed',b===t)); drawCodes(); }
  else if(t.id==='logout'){ logout(); route(); toast('Vous êtes déconnecté'); }
});
dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });
dlg.addEventListener('close',()=>{ posMap=dropMap(posMap); if(!dlgByNav&&history.state&&history.state.bzDlg) history.back(); dlgByNav=false; });

document.addEventListener('change',e=>{
  if(e.target.name==='type'&&e.target.closest('#proposeForm')){ const pf=document.getElementById('proposeForm'), cf=pf.querySelector('.codefield'), ef=pf.querySelector('.expfield'), st=e.target.value!=='code', off=e.target.value==='offre';
    cf.hidden=st; cf.querySelector('input').required=!st; ef.querySelector('input').required=!off; ef.querySelector('.opt').hidden=!off;
    pf.querySelector('button[type=submit]').textContent=off?'Publier l’offre':'Publier le code'; }
  const id=e.target.id;
  if(e.target.name==='type'&&e.target.closest('#demandeForm')){ const a=e.target.value==='achat', f=e.target.closest('form'); f.querySelector('.achatfields').hidden=!a; f.texte.placeholder=a?'Ex. Une machine à laver 7 kg, livrée à Sada':'Ex. Quelqu’un a un code pour une livraison gratuite chez… ?'; }
  if(e.target.name==='type'&&e.target.closest('#alertForm')){ document.querySelectorAll('#alertForm .af').forEach(l=>l.hidden=!l.classList.contains('af-'+e.target.value)); }
  if(id==='codeSort'){ codeState.sort=e.target.value; drawCodes(); }
  if(id==='codeCom'){ codeState.com=e.target.value; drawCodes(); }
  if(id==='codeVer'){ codeState.verified=e.target.checked; drawCodes(); }
  if(id==='dirCom'){ dirState.com=e.target.value; drawDirectory(); }
  if(id==='dirSort'){ dirState.sort=e.target.value; drawDirectory(); }
  if(id==='dirDeals'){ dirState.deals=e.target.checked; drawDirectory(); }
  if(id==='prixCom'){ go('#/prix'+(e.target.value?'?c='+e.target.value:'')); }
  if(id==='dirOpen'){ dirState.open=e.target.checked; drawDirectory(); }
  if(id==='mapOpen'){ mapState.open=e.target.checked; drawMapList(); if(storeMap) fitShops(); }
  if(id==='mapCom'){ mapState.com=e.target.value; drawMapList(); if(storeMap) fitShops(); }
  if(e.target.name==='typeVente'&&e.target.closest('#editBizForm')){ const box=document.getElementById('posBox'); box.hidden=e.target.value==='en-ligne'; if(!box.hidden&&posMap) setTimeout(()=>posMap.invalidateSize(),50); }
  if(e.target.name==='biz'&&e.target.closest('#claimForm')){ const nb=document.querySelector('#claimForm .newbiz'); if(nb){ nb.hidden=e.target.value!=='__new__'; nb.querySelector('input').required=!nb.hidden; } }
});
document.addEventListener('input',e=>{
  if(e.target.id==='dirQ'){ dirState.q=e.target.value; drawDirectory(); }
  if(e.target.id==='codeQ'){ codeState.q=e.target.value; drawCodes(); }
  if(e.target.id==='prixQ'){ prixState.q=e.target.value; drawPrixGrid(prixCom()); }
});

async function afterAuth(res,btn,label){
  try{
    const st=await handleAuthState(res);
    if(st==='ok'){
      const inDlg=dlg.open; if(inDlg) dlg.close();
      toast(`Bienvenue ${me().name} !`);
      const next=afterLogin; afterLogin=null;
      route(); if(inDlg&&next) next();
    }
    else if(st==='verify') redrawAuth();
    else if(st==='approval') redrawAuth('Votre compte doit être approuvé par Bonszahé. Vous recevrez un e-mail.');
    else throw new Error('state '+res.state);
  }catch(err){ console.warn(err); const el=document.getElementById('authErr'); if(el) el.textContent=authError(err); btn.disabled=false; btn.textContent=label; }
}

document.addEventListener('submit',async e=>{
  const f=e.target;
  if(f.matches('[data-search]')){ e.preventDefault(); const q=f.querySelector('input').value.trim(); go('#/recherche'+(q?'?q='+encodeURIComponent(q):'')); }
  else if(f.id==='authForm'){
    e.preventDefault(); const d=Object.fromEntries(new FormData(f));
    const btn=f.querySelector('button[type=submit]'); const label=btn.textContent; btn.disabled=true; btn.textContent='Connexion…';
    const err=document.getElementById('authErr'); if(err) err.textContent='';
    try{
      const visitor=await getAuthVisitorToken();
      const captcha_tokens=await captchaTokens(authMode==='register'?'SIGNUP':'LOGIN');
      const res=authMode==='register'
        ? await call('POST','/_api/iam/authentication/v2/register',{loginId:{email:d.email.trim()},password:d.password,profile:{nickname:d.nick.trim()},captcha_tokens},visitor)
        : await call('POST','/_api/iam/authentication/v2/login',{loginId:{email:d.email.trim()},password:d.password,captcha_tokens},visitor);
      rcVisibleToken='';
      await afterAuth(res,btn,label);
    }catch(ex){
      console.warn(ex);
      // Un jeton de case cochée ne sert qu'une fois : on remet la case à zéro.
      if(rcVisibleToken){ rcVisibleToken=''; try{ window.grecaptcha.enterprise.reset(); }catch(_){} }
      // Captcha invisible refusé (ou case déjà expirée) : on affiche la case « Je ne suis pas un robot ».
      if(isCaptchaError(ex)) showVisibleCaptcha().catch(()=>{});
      if(err) err.textContent=authError(ex); btn.disabled=false; btn.textContent=label;
    }
  }
  else if(f.id==='verifyForm'){
    e.preventDefault(); const d=Object.fromEntries(new FormData(f));
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Vérification…';
    try{
      const res=await call('POST','/_api/iam/verification/v1/auth/verify',{code:d.code.trim(),stateToken:pendingState},await getAuthVisitorToken());
      pendingState=null;
      await afterAuth(res,btn,'Valider');
    }catch(ex){ console.warn(ex); const el=document.getElementById('authErr'); if(el) el.textContent=authError(ex); btn.disabled=false; btn.textContent='Valider'; }
  }
  else if(f.id==='concoursForm'){
    e.preventDefault(); if(!me()) return;
    const d=Object.fromEntries(new FormData(f));
    const lienJeu=String(d.lienJeu||'').trim();
    if(lienJeu&&!/^https:\/\//.test(lienJeu)){ toast('Le lien du jeu doit commencer par https://.'); return; }
    const lien=String(d.lien||'').trim(), lot=String(d.lot||'').trim().slice(0,90), org=String(d.org||'').trim().slice(0,60);
    if(!/^https:\/\//.test(lien)){ toast('Collez le lien complet de la publication (il commence par https://).'); return; }
    if(!d.biz&&!org){ toast('Indiquez qui organise le concours.'); return; }
    if(d.tirage&&d.tirage<d.fin){ toast('La date du tirage ne peut pas être avant la date de fin.'); return; }
    const dup=activeConcours().find(c=>ccKey(c.link)===ccKey(lien)); if(dup){ dlg.close(); toast('Ce concours est déjà sur Bonszahé. Merci !'); go('#/concours/'+encodeURIComponent(dup.id)); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Publication…';
    const data={lot,lien,lienJeu,reseau:ccNetOf(lien),entreprise:d.biz?(bizId[d.biz]||''):'',organisateur:d.biz?'':org,dateFin:d.fin,dateTirage:d.tirage||'',etapes:String(d.etapes||'').trim().slice(0,800),conditions:String(d.cond||'').trim(),statut:'Publié',officiel:false,contributeurId:me().id,contributeurNom:me().name};
    try{
      const r=await sendToWix('Concours',data); const it=r.dataItem||{};
      const c=ccFrom(Object.assign({},data,{_id:it.id||('tmp'+Date.now()),_owner:me().id,_createdDate:new Date().toISOString()}),Object.fromEntries(Object.entries(bizId).map(([s,i])=>[i,s])));
      CONCOURS.push(c); PTS=null; dlg.close(); toast('Merci ! Le concours est en ligne.'); go('#/concours/'+encodeURIComponent(c.id));
    }catch(err){ console.warn(err); btn.disabled=false; btn.textContent='Publier le concours'; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); }
  }
  else if(f.id==='ccReportForm'){
    e.preventDefault(); if(!me()) return;
    const id=f.dataset.id, motif=String(new FormData(f).get('motif')||'');
    if(CC_REPORTS.some(r=>r.concours===id&&r.owner===me().id)){ dlg.close(); toast('Vous avez déjà signalé ce concours. Merci !'); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
    try{ const r=await sendToWix('Signalements',{concours:id,motif}); CC_REPORTS.push({id:r.dataItem&&r.dataItem.id,concours:id,motif,owner:me().id,at:new Date()}); PTS=null; dlg.close(); toast('Merci, le concours est signalé.'); refresh(); }
    catch(err){ console.warn(err); btn.disabled=false; toast('Signalement impossible. Réessayez.'); }
  }
  else if(f.id==='proposeForm'){
    e.preventDefault(); if(!me()) return;
    const d=Object.fromEntries(new FormData(f));
    const store=d.type==='magasin', offre=d.type==='offre';
    const p={biz:d.biz,code:store||offre?'':(d.code||'').trim().toUpperCase(),deal:d.deal.trim(),detail:(d.detail||'').trim(),cond:d.cond.trim(),exp:d.exp||'',link:d.link.trim()};
    if(offre&&activeCodes().some(c=>c.offre&&c.biz===p.biz&&textKey(c.deal)===textKey(p.deal))){ toast('Cette offre est déjà en ligne pour cette entreprise. Merci !'); return; }
    if(!store&&activeCodes().some(c=>c.biz===p.biz&&c.code.toUpperCase()===p.code)){ toast('Ce code est déjà en ligne pour cette entreprise. Merci !'); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Publication…';
    sendToWix('PropositionsCodes',{code:p.code,typeOffre:offre?'offre':store?'magasin':'code',entreprise:bizId[p.biz]||p.biz,avantage:p.deal,detail:p.detail,conditions:p.cond,dateExpiration:p.exp,lienOffre:p.link,tempsForts:d.tf||'',statut:'En attente',contributeurId:me().id,contributeurNom:me().name})
      .then(()=>{ dlg.close(); toast(offre?'Merci ! Votre offre est publiée dans quelques secondes.':'Merci ! Votre code est publié dans quelques secondes.'); setTimeout(reloadAll,5000); })
      .catch(err=>{ console.warn(err); btn.disabled=false; btn.textContent='Publier le code'; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); });
  }
  else if(f.dataset.commentform){
    e.preventDefault(); if(!me()) return;
    const text=(new FormData(f).get('text')||'').toString().trim().slice(0,500); if(!text) return;
    const parent=f.dataset.parent||'';
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
    try{
      const r=await sendToWix('Commentaires',Object.assign({code:f.dataset.commentform,texte:text,pseudo:me().name},parent?{parent}:{}));
      COMMENTS.push({id:r.dataItem&&r.dataItem.id,code:f.dataset.commentform,text,parent,name:me().name,owner:me().id,at:new Date()});
      replyTo=''; refresh(); toast(parent?'Réponse publiée':'Commentaire publié, merci !');
    }catch(err){ console.warn(err); btn.disabled=false; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Publication impossible. Réessayez.'); }
  }
  else if(f.id==='contactForm'){
    e.preventDefault(); const d=Object.fromEntries(new FormData(f));
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
    try{ await sendToWix('MessagesContact',{nom:d.nom.trim(),email:d.email.trim(),sujet:d.sujet,message:d.message.trim(),traite:false}); f.outerHTML='<p class="authmsg">Merci, votre message est bien envoyé. Nous vous répondons par e-mail.</p>'; }
    catch(err){ console.warn(err); btn.disabled=false; btn.textContent='Envoyer'; toast('Envoi impossible pour le moment. Réessayez dans un instant.'); }
  }
  else if(f.id==='excludeForm'){
    e.preventDefault(); if(!isAdmin()) return;
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
    try{ await excludeMember(f.dataset.id,(new FormData(f).get('motif')||'').toString().trim().slice(0,200)); dlg.close(); refresh(); toast('Membre exclu du programme de points.'); }
    catch(err){ console.warn(err); btn.disabled=false; toast('Exclusion impossible. Réessayez.'); }
  }
  else if(f.id==='reportForm'){
    e.preventDefault(); const cid=f.dataset.cid; const motif=(new FormData(f).get('motif')||'Autre').toString();
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
    try{ const r=await sendToWix('Signalements',{commentaire:cid,motif}); REPORTS.push({id:r.dataItem&&r.dataItem.id,comment:cid,owner:me().id,at:new Date()}); dlg.close(); refresh(); toast('Merci, le commentaire est signalé.'); }
    catch(err){ console.warn(err); btn.disabled=false; toast('Signalement impossible. Réessayez.'); }
  }
  else if(f.id==='alertForm'){
    e.preventDefault(); if(!me()) return;
    const d=Object.fromEntries(new FormData(f)); const val=String(d[d.type]||'').trim().slice(0,40);
    if(!val){ toast('Indiquez ce que vous voulez suivre.'); return; }
    if(followed(d.type,d.type==='mot'?val:val)){ toast('Cette alerte existe déjà.'); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true;
    try{ await toggleFollow(d.type,val,d.type==='entreprise'?(bizBy(val)||{}).name||val:d.type==='categorie'?(catBy(val)||{}).name||val:val); refresh(); toast('🔔 Alerte créée'); }
    catch(err){ console.warn(err); btn.disabled=false; toast(err.max?'Vous avez déjà 20 alertes : supprimez-en une.':'Création impossible. Réessayez.'); }
  }
  else if(f.id==='demandeForm'){
    e.preventDefault(); if(!me()) return;
    const d=Object.fromEntries(new FormData(f)); const texte=String(d.texte||'').trim().slice(0,300); if(!texte) return;
    const achat=d.type==='achat';
    if(achat&&DEMANDES.filter(x=>x.owner===me().id&&x.type==='achat'&&Date.now()-x.at<7*DAY).length>=ACHAT_RULES.perWeek){ toast(`Vous avez déjà publié ${ACHAT_RULES.perWeek} demandes d’achat cette semaine.`); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Publication…';
    const ent=d.entreprise?(bizId[d.entreprise]||''):'';
    const extra=achat?{type:'achat',budget:+d.budget||null,commune:d.commune||'',delai:d.delai||'',livraison:!!d.livraison}:{type:'code'};
    try{ const r=await sendToWix('Demandes',Object.assign({texte,entreprise:ent,categorie:d.categorie||'',pseudo:me().name,statut:'ouverte'},extra));
      const id=r.dataItem&&r.dataItem.id; DEMANDES.unshift({id,text:texte,entId:ent,biz:d.entreprise||'',cat:d.categorie||'',name:me().name,status:'ouverte',owner:me().id,at:new Date(),type:extra.type,budget:+d.budget||0,commune:d.commune||'',delai:d.delai||'',livraison:!!d.livraison});
      go('#/demandes/'+encodeURIComponent(id)); toast('Demande publiée ! La communauté va vous répondre.'); }
    catch(err){ console.warn(err); btn.disabled=false; btn.textContent='Publier ma demande'; toast(err.status===401||err.status===403?'Session expirée : reconnectez-vous.':'Publication impossible. Réessayez.'); }
  }
  else if(f.id==='editBizForm'){
    e.preventDefault(); const b=ownerOf(f.dataset.biz); if(!b) return;
    const d=Object.fromEntries(new FormData(f)); const t=k=>String(d[k]||'').trim();
    const online=d.typeVente==='en-ligne'; const pos=online?null:parsePos(t('position'));
    if(!online&&t('position')&&!pos){ document.getElementById('editErr').textContent='Position GPS non reconnue : placez le point sur la carte ou utilisez le format « -12.78, 45.22 ».'; return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
    sendToWix('ModificationsFiches',{typeVente:d.typeVente||'',position:posStr(pos),nomEntreprise:b.name,entreprise:b.id,statut:'En attente',description:t('description'),adresse:t('adresse'),commune:d.commune?comBy(d.commune).name:'',telephone:t('telephone'),siteWeb:t('siteWeb'),email:t('email'),horaires:t('horaires'),membreId:me().id,membreNom:me().name})
      .then(()=>{ dlg.close(); toast('Merci ! Vos modifications seront en ligne après vérification.'); loadMine().then(()=>{ if(curH().startsWith('#/profil')) refresh(); }); })
      .catch(ex=>{ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer les modifications'; toast(ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); });
  }
  else if(f.id==='proEventForm'){
    e.preventDefault(); const b=ownerOf(f.dataset.biz); if(!b) return;
    const d=Object.fromEntries(new FormData(f)); const t=k=>String(d[k]||'').trim();
    if(d.dateFin&&d.dateFin<d.date){ document.getElementById('evErr').textContent='La date de fin doit être après la date de début.'; return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
    sendToWix('EvenementsProposes',Object.assign({titre:t('titre'),date:d.date,heure:t('heure'),commune:d.commune?comBy(d.commune).name:'',lieu:t('lieu'),description:t('description'),lien:t('lien'),entreprise:b.id,membreId:me().id,membreNom:me().name},d.dateFin?{dateFin:d.dateFin}:{}))
      .then(()=>{ dlg.close(); toast('Merci ! Votre événement sera publié après vérification.'); loadMine().then(()=>{ if(curH().startsWith('#/profil')) refresh(); }); })
      .catch(ex=>{ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer l’événement'; toast(ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); });
  }
  else if(f.id==='offerForm'){ e.preventDefault(); sendOffer(f); }
  else if(f.id==='prixForm'){ e.preventDefault(); sendPrix(f); }
  else if(f.id==='demProdForm'){ e.preventDefault(); sendDemandeProduit(f); }
  else if(f.id==='proCatalogForm'){
    e.preventDefault(); const b=ownerOf(f.dataset.biz); if(!b) return;
    const d=Object.fromEntries(new FormData(f)); const t=k=>String(d[k]||'').trim();
    if(d.debut&&d.fin&&d.fin<d.debut){ document.getElementById('catErr').textContent='La date de fin doit être après la date de début.'; return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
    sendToWix('CataloguesProposes',Object.assign({type:d.type==='Arrivage'?'Arrivage':'Catalogue',titre:t('titre'),lien:t('lien'),couvertureLien:t('couvertureLien'),description:t('description'),entreprise:b.id,nomEntreprise:b.name,membreId:me().id,membreNom:me().name},d.debut?{debut:d.debut}:{},d.fin?{fin:d.fin}:{}))
      .then(()=>{ dlg.close(); toast('Merci ! Votre catalogue sera publié après vérification.'); })
      .catch(ex=>{ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer pour publication'; toast(ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'); });
  }
  else if(f.id==='retireForm'){ e.preventDefault(); retireCode(f); }
  else if(f.id==='suggestForm'){ e.preventDefault(); sendIdea(f); }
  else if(f.id==='claimForm'){
    e.preventDefault(); if(!me()) return;
    const d=Object.fromEntries(new FormData(f)); const err=document.getElementById('claimErr');
    const isNew=d.biz==='__new__'; const b=isNew?null:B.find(x=>x.slug===d.biz);
    const name=isNew?(d.name||'').trim():(b&&b.name);
    if(!name){ err.textContent='Indiquez le nom de votre entreprise.'; return; }
    const siret=String(d.siret||'').replace(/\s/g,'');
    if(!siretValid(siret)){ err.textContent='Ce numéro SIRET n’est pas valide : vérifiez les 14 chiffres.'; return; }
    const u=me(); const domaine=!!b&&emailMatchesBiz(u.email,b); const dejaGeree=!!b&&b.owners.length>0&&!b.owners.includes(u.id);
    const indices=[domaine?'✅ E-mail du domaine officiel':'— E-mail hors domaine officiel',u.verified?'✅ E-mail du compte vérifié':'— E-mail du compte non vérifié',dejaGeree?'⚠️ Fiche déjà gérée par un autre compte':'',isNew?'🆕 Entreprise absente de Bonszahé : fiche à créer':''].filter(Boolean).join(' · ');
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Envoi…';
    sendToWix('DemandesEntreprises',Object.assign({nomEntreprise:name,contact:d.contact,telephone:d.phone,email:u.email,siret,message:d.msg||'',membreId:u.id,emailDomaine:domaine,emailVerifie:!!u.verified,dejaGeree,indices,statut:'Nouvelle'},b?{entreprise:b.id}:{}))
      .then(()=>{ dlg.close(); toast('Demande envoyée. Votre espace pro s’ouvrira dès sa validation.'); loadMine().then(()=>{ if(curH().startsWith('#/profil')) refresh(); }); })
      .catch(ex=>{ console.warn(ex); btn.disabled=false; btn.textContent='Envoyer la demande'; err.textContent=ex.status===401||ex.status===403?'Session expirée : reconnectez-vous.':'Envoi impossible pour le moment. Réessayez dans un instant.'; });
  }
});

app.innerHTML=`<div class="wrap skel" aria-busy="true"><p class="sr">Chargement des bons plans…</p><div class="sk sk-title"></div><div class="sk sk-line"></div><div class="sk sk-search"></div><div class="skgrid">${'<div class="sk sk-card"></div>'.repeat(3)}</div></div>`;
/* ---------- Application installable (écran d'accueil du téléphone) ---------- */
let installEvt=null;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const canInstall=()=>!isStandalone()&&(!!installEvt||isIOS());
function syncInstall(){ document.querySelectorAll('footer [data-install]').forEach(a=>a.hidden=!canInstall()); }
function installCard(){
  if(!canInstall()) return '';
  return `<div class="card installcard"><img src="https://bonszahe.com/icons/icon-192.png" alt="" width="56" height="56"><div class="grow"><h3>Bonszahé sur votre écran d’accueil</h3><p class="muted">Ouvrez les bons plans en un geste, comme une application. Gratuit, sans passer par un store.</p></div><button class="btn btn-primary btn-sm" data-install="">📲 Installer</button></div>`;
}
async function installApp(){
  if(installEvt){ installEvt.prompt(); const r=await installEvt.userChoice.catch(()=>null); installEvt=null; syncInstall(); if(r&&r.outcome==='accepted') toast('🎉 Bonszahé est installé sur votre téléphone !'); refresh(); return; }
  openDialog(`<header><div><h2 id="dlgTitle">📲 Installer Bonszahé sur iPhone</h2><p class="u14 note">Deux gestes dans Safari, et Bonszahé s’ouvre comme une application.</p></div><button class="iconbtn" data-close aria-label="Fermer">${ic('x')}</button></header>
  <ol class="steps"><li>Touchez le bouton <strong>Partager</strong> <span aria-hidden="true">⬆️</span> en bas de l’écran.</li><li>Choisissez <strong>« Sur l’écran d’accueil »</strong>, puis <strong>Ajouter</strong>.</li></ol>
  <p class="note">Sur Android, utilisez Chrome : le bouton Installer apparaît directement.</p>
  <button class="btn btn-primary" data-close>J’ai compris</button>`);
}
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); installEvt=e; syncInstall(); if(curH().startsWith('#/profil')) refresh(); });
window.addEventListener('appinstalled',()=>{ installEvt=null; syncInstall(); });
window.addEventListener('offline',()=>toast('📶 Vous êtes hors connexion : les bons plans affichés peuvent ne pas être à jour.'));
window.addEventListener('online',()=>{ toast('Connexion retrouvée ✅'); reloadAll(); });
if('serviceWorker' in navigator&&location.protocol==='https:') navigator.serviceWorker.register('/sw.js').catch(()=>{});
syncInstall();
trackVisit();

loadHolo();
loadData().then(resumeRedirectLogin).then(loadMine).catch(err=>{ console.warn('CMS Wix indisponible, affichage de la copie locale',err); B.forEach(b=>{ bizId[b.slug]=b.slug; b.owners=b.owners||[]; }); }).finally(()=>{ trackNav(curH()); route(); });
// Vraies adresses : les liens internes changent de page sans recharger le site (enregistré en dernier, après les autres clics).
if(PATHMODE) document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest('a[href^="/"]'); if(!a||a.target||a.hasAttribute('download')) return;
  const href=a.getAttribute('href'); if(href.startsWith('//')) return;
  e.preventDefault(); go('#'+href);
});

/* ---------- Recherche rapide (loupe de l'en-tête) ---------- */
// Recherche par mots : chaque mot utile est cherché séparément (pluriels, accents et quelques synonymes compris).
const QS_STOP=new Set('le la les l un une des de du d au aux a et ou en pour par sur avec sans mon ma mes ton ta tes son sa ses je j tu il elle on nous vous ils me moi chez qui que quoi est sont ai avez as cherche cherches recherche trouve trouver veux voudrais besoin y a-t-il svp stp ce cet cette ces ici code codes promo promos bon bons plan plans reduction reductions offre offres pas cher pres vers mayotte'.split(' '));
const QS_SYN={bebe:['bebe','enfant','puericulture','jouet','naissance'],couche:['couche','bebe'],jouet:['jouet','enfant','jeu'],enfant:['enfant','bebe','jouet'],meuble:['meuble','mobilier','canape','matelas','deco'],salon:['salon','canape','meuble'],matelas:['matelas','literie','meuble'],deco:['deco','decoration','maison'],resto:['restaurant','resto','manger'],restaurant:['restaurant','resto','manger'],manger:['restaurant','manger','alimentation'],vetement:['vetement','mode','habit','pret-a-porter'],habit:['vetement','mode','habit'],cheveu:['cheveu','coiffure','capillaire','beaute'],beaute:['beaute','cosmetique','soin','maquillage'],telephone:['telephone','mobile','smartphone','high-tech'],ordinateur:['ordinateur','pc','informatique','high-tech'],voiture:['voiture','auto','automobile','pneu','garage'],cadeau:['cadeau','bijou','coffret','parfum'],livraison:['livraison','livre','livree'],sortie:['evenement','sortie','concert','festival','fete'],concert:['concert','musique','festival','soiree'],weekend:['evenement','sortie']};
const qsStem=w=>w.length>4?w.replace(/(eaux|aux|es|s|x)$/,''):w;
function qsTerms(q){
  return norm(q).replace(/week-end/g,'weekend').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!QS_STOP.has(w)).map(w=>{ const s=qsStem(w); return [...new Set([s,...(QS_SYN[s]||QS_SYN[w]||[]).map(qsStem)])]; });
}
// Un mot correspond s'il commence un mot du texte (« meuble » trouve « meubles », « mobilier »...).
const qsHit=(hay,alts)=>alts.some(a=>a.length<3?hay.includes(' '+a+' '):hay.includes(' '+a));
function qsScore(text,terms,strong=''){
  const hay=' '+norm(text).replace(/[^a-z0-9]+/g,' ')+' ', st=' '+norm(strong).replace(/[^a-z0-9]+/g,' ')+' ';
  let n=0, s=0; terms.forEach(alts=>{ if(qsHit(hay,alts)){ n++; s+=qsHit(st,alts)?3:1; } });
  return {n,s};
}
function smartFind(q){
  const terms=qsTerms(q); const res={terms,codes:[],biz:[],events:[],missing:[]};
  if(!terms.length) return res;
  const need=terms.length>2?terms.length-1:terms.length;
  const pick=(list,txt,strong)=>list.map(x=>({x,...qsScore(txt(x),terms,strong(x))})).filter(r=>r.n>=need||(r.n&&r.s>=3)).sort((a,b)=>b.n-a.n||b.s-a.s).map(r=>r.x);
  res.codes=pick(activeCodes(),c=>{ const b=bizBy(c.biz); return [b.name,c.deal,c.detail,c.code,catBy(b.cat)?.name,b.desc].join(' '); },c=>bizBy(c.biz).name+' '+c.deal);
  res.biz=pick(B,b=>[b.name,b.desc,catBy(b.cat)?.name,b.commune].join(' '),b=>b.name+' '+(catBy(b.cat)?.name||''));
  res.events=pick(upcomingEvents(),e=>[e.title,e.desc,e.place,e.communeName,'evenement sortie'].join(' '),e=>e.title);
  // Mots que rien ne contient : on propose d'en faire une demande.
  const all=' '+norm([...res.codes.map(c=>bizBy(c.biz).name+' '+c.deal+' '+c.detail),...res.biz.map(b=>b.name+' '+b.desc),...res.events.map(e=>e.title+' '+e.desc+' evenement sortie')].join(' ')).replace(/[^a-z0-9]+/g,' ')+' ';
  res.missing=qsTerms(q).map((alts,i)=>alts).filter(alts=>!['weekend','sortie'].includes(alts[0])&&!qsHit(all,[alts[0]])).map(a=>a[0]);
  return res;
}
let qsEl=null;
function qsLine(c){ const b=bizBy(c.biz);
  return `<a class="qs-line" href="#/entreprises/${esc(b.slug)}">${logo(b)}<span class="qs-t"><b>${esc(b.name)}</b><small>${esc(c.deal)}</small></span>${c.code?`<span class="qs-code">${esc(c.code)}</span>`:'<span class="qs-nocode">Sans code</span>'}</a>`; }
function qsRender(){
  const q=qsEl.querySelector('input').value.trim(); const box=qsEl.querySelector('.qs-res');
  if(!q){ box.innerHTML=`<p class="qs-sec">Rechercher par thème</p><div class="qs-chips">${CATS.map(c=>`<button type="button" class="qs-chip" data-qschip="${esc(c.name)}">${esc(c.name)}</button>`).join('')}<button type="button" class="qs-chip" data-qschip="sortie">Événements</button></div>`; return; }
  const r=smartFind(q); const cs=r.codes.slice(0,5), bs=r.biz.slice(0,4), es=r.events.slice(0,3);
  const n=r.codes.length+r.biz.length+r.events.length;
  box.innerHTML=(n?`<p class="qs-sum">${r.codes.length?`<b>${r.codes.length} bon${r.codes.length>1?'s':''} plan${r.codes.length>1?'s':''}</b>`:'Aucun bon plan'}${r.biz.length?`, ${r.biz.length} entreprise${r.biz.length>1?'s':''}`:''}${r.events.length?`, ${r.events.length} événement${r.events.length>1?'s':''}`:''} pour « ${esc(q)} »</p>`:'')
    +(cs.length?`<p class="qs-sec">Bons plans</p>${cs.map(qsLine).join('')}`:'')
    +(bs.length?`<p class="qs-sec">Entreprises</p>${bs.map(b=>`<a class="qs-line" href="#/entreprises/${esc(b.slug)}">${logo(b)}<span class="qs-t"><b>${esc(b.name)}</b><small>${esc([catBy(b.cat)?.name,(COMMUNES.find(m=>m.slug===b.commune)||{}).name].filter(Boolean).join(' · '))}</small></span></a>`).join('')}`:'')
    +(es.length?`<p class="qs-sec">Événements à venir</p>${es.map(e=>`<button type="button" class="qs-line" data-evt="${esc(e.id)}"><span class="qs-ev">📅</span><span class="qs-t"><b>${esc(e.title)}</b><small>${esc(evWhen(e))}${e.communeName?' · '+esc(e.communeName):''}</small></span></button>`).join('')}`:'')
    +(!r.codes.length||r.missing.length?`<p class="qs-ask">${n?'':'Aucun résultat pour « '+esc(q)+' ». '}Pas encore de bon plan pour « ${esc(r.missing.length?r.missing.join(' '):q)} » ? <a href="#/demandes">Faire une demande →</a></p>`:'')
    +(n?`<a class="qs-all" href="#/recherche?q=${encodeURIComponent(q)}">Voir tous les résultats →</a>`:'');
}
function qsOpen(){
  if(!qsEl){
    qsEl=document.createElement('div'); qsEl.className='qs-wrap';
    qsEl.innerHTML=`<div class="qs-veil" data-qsclose></div><div class="qs-panel" role="dialog" aria-label="Rechercher sur Bonszahé"><form class="qs-in" data-qsform>${ic('search')}<label class="sr" for="qsq">Rechercher</label><input id="qsq" type="search" placeholder="Un magasin, un produit, un bon plan…" autocomplete="off" enterkeyhint="search"><button type="button" class="qs-x" data-qsclose aria-label="Fermer">×</button></form><div class="qs-res"></div></div>`;
    document.body.appendChild(qsEl);
    let tm; qsEl.querySelector('input').addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(qsRender,120); });
    qsEl.addEventListener('submit',e=>{ e.preventDefault(); const q=qsEl.querySelector('input').value.trim(); if(q){ qsClose(); go('#/recherche?q='+encodeURIComponent(q)); } });
    qsEl.addEventListener('click',e=>{
      if(e.target.closest('[data-qsclose]')){ qsClose(); return; }
      const ch=e.target.closest('[data-qschip]'); if(ch){ qsEl.querySelector('input').value=ch.dataset.qschip; qsRender(); return; }
      if(e.target.closest('a,[data-evt]')) setTimeout(qsClose,0);
    });
  }
  qsEl.classList.add('on'); document.documentElement.classList.add('qs-lock');
  qsRender(); setTimeout(()=>qsEl.querySelector('input').focus(),30);
}
function qsClose(){ if(!qsEl) return; qsEl.classList.remove('on'); document.documentElement.classList.remove('qs-lock'); }
document.addEventListener('click',e=>{ if(e.target.closest('[data-qs]')){ e.preventDefault(); qsOpen(); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&qsEl&&qsEl.classList.contains('on')) qsClose(); });
window.addEventListener('hashchange',qsClose);
