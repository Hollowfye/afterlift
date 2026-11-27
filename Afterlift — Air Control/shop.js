"use strict";
// Local files go through asset(), so the single-file offline build (Afterlift.html) can swap in embedded copies.
const asset=name=>typeof localFile==="function"?localFile(name):name;
const CHECKED="Nov 26, 2026";
const films=[
  {name:"Park After Dark",file:"park-after-dark.mp4",poster:"park-after-dark.jpg",length:10.93},
  {name:"Mountain Mix",file:"mountain-mix.mp4",poster:"mountain-mix.jpg",length:13}
];

/* Every product is a real retail item, priced and stock-checked on its own page on CHECKED.
   They are the closest matches found for what the riders wear. None is confirmed as the exact item in the films.
   "model" names the 3D study in turntable.js; products without one show the film still and the maker photo. */
const catalog={
  "rome-artifact":{model:"board",kind:"board",maker:"Rome",name:"Artifact",color:"",category:"Freestyle board",price:499.95,stock:"In stock",
    description:"A soft-flexing true twin for park laps. The matching nose and tail make the shape easy to read as you turn it from deck to base.",
    specs:[["Profile","Positive camber"],["Shape","True twin"],["Flex","4 / 10"]],
    link:"https://romesnowboards.com/products/rome-artifact-2627-mens-snowboard",
    photo:"https://romesnowboards.com/cdn/shop/files/2627_rome_web_bd_artifact_1.jpg?v=1787636965&width=1000"},
  "dope-legacy":{model:"jacket",kind:"jacket",maker:"Dope Snow",name:"Legacy",color:"Olive Green",category:"Snow anorak",price:209,stock:"Sold out",
    description:"An olive pullover with a boxy silhouette. Turn the study to see how the hood, sleeves and front pocket sit away from the body.",
    specs:[["Cut","Pullover anorak"],["Listed sizes","XS–XXL"]],
    link:"https://www.dopesnow.com/legacy-snowboard-jacket-men-olive-green",
    photo:"https://www.dopesnow.com/images/H1820_01_lGsaSes.jpg?w=700"},
  "smith-squad":{model:"goggles",kind:"goggles",maker:"Smith",name:"Squad",color:"Black / ChromaPop Everyday Red Mirror",category:"Snow goggles",price:165,stock:"In stock",
    description:"A cylindrical lens in a semi-rimless frame. Rotate the model to follow the lens curve and see the strap wrap around the back.",
    specs:[["Frame","Black"],["Shape","Cylindrical"]],
    link:"https://www.smithoptics.com/en-us/products/squad-1",
    photo:"https://cdn.shopify.com/s/files/1/0751/8073/6750/files/squad-goggles_black-cpEverydayRedMirror_3Q.png?v=1783634736"},

  "jones-reup-lime":{kind:"jacket",maker:"Jones",name:"Re-Up Down Recycled Jacket",color:"Lime Green",category:"Down jacket",price:239.96,regular:299.95,stock:"In stock",seller:"evo",
    description:"A recycled-down puffer in the same lime as the opening rider's jacket.",
    link:"https://www.evo.com/products/269711-jones-re-up-down-recycled-jacket-men-s",
    photo:"https://cdn.shopify.com/s/files/1/0679/7882/1782/files/product-image-1223410.jpg?v=1767738059"},
  "dope-cyclone-black":{kind:"jacket",maker:"Dope Snow",name:"Cyclone Snowboard Jacket",color:"Black",category:"Softshell jacket",price:189,stock:"In stock",
    description:"A loose black softshell with a hood, close to the black top worn with the camo pants.",
    link:"https://www.dopesnow.com/cyclone-snowboard-jacket-men-black",
    photo:"https://www.dopesnow.com/images/H1364_01_PjwBLFO.jpg"},
  "dope-cyclone-olive":{kind:"jacket",maker:"Dope Snow",name:"Cyclone Snowboard Jacket",color:"Olive Green",category:"Softshell jacket",price:189,stock:"In stock",
    description:"The same Cyclone in olive. It matches the color of the oversized puffer in the film, not its volume.",
    link:"https://www.dopesnow.com/cyclone-snowboard-jacket-men-olive-green",
    photo:"https://www.dopesnow.com/images/H3603_01_rNGVehb.jpg"},
  "searipe-suit":{kind:"jacket",maker:"Searipe",name:"Side Stripe Velvet Baggy Shell Snow Suit",color:"Black",category:"One-piece snow suit",price:219,regular:299,stock:"In stock",seller:"Snowears",
    description:"A baggy black one-piece with white side stripes down the arms and legs.",
    link:"https://snowears.com/products/searipe-side-stripe-velvet-baggy-shell-snow-suit-mens",
    photo:"https://cdn.shopify.com/s/files/1/0580/8993/0916/files/6_889c931d-1d40-4fde-8100-eaa8acbd1fd4.png?v=1763363786"},
  "686-hoody-grey":{kind:"jacket",maker:"686",name:"Men's Waterproof Hoody",color:"Rhino Grey",category:"Riding hoodie",price:127.96,regular:159.95,stock:"In stock",
    description:"A waterproof softshell hoodie in light grey, like the top in the daylight clips.",
    link:"https://www.686.com/products/686-mens-waterproof-hoody",
    photo:"https://cdn.shopify.com/s/files/1/1343/2655/files/M3WNCS110_RHINO-GREY_1.jpg?v=1787677180"},
  "montec-doom-burgundy":{kind:"jacket",maker:"Montec",name:"Doom Snowboard Jacket",color:"Burgundy/Black",category:"Insulated jacket",price:269,stock:"Only XS left",
    description:"A hooded insulated jacket in a deep red. Montec's brighter Deep Red/Black version is sold out.",
    link:"https://www.montecwear.com/doom-snowboard-jacket-men-burgundy-black",
    photo:"https://www.montecwear.com/images/H0880_01_cnD9LPn.jpg"},

  "dope-iconic-black":{kind:"pants",maker:"Dope Snow",name:"Iconic Snowboard Pants",color:"Black",category:"Snow pants",price:119.40,regular:199,stock:"In stock",
    description:"Loose-fit insulated pants. Black stands in for the dark pants in three of the looks.",
    link:"https://www.dopesnow.com/iconic-snowboard-pants-men-black",
    photo:"https://www.dopesnow.com/images/H0858_01_a881e930e70644c9870dbbe4f0e8fb01.jpg"},
  "dope-iconic-greycamo":{kind:"pants",maker:"Dope Snow",name:"Iconic Snowboard Pants",color:"Grey Camo",category:"Snow pants",price:199,stock:"In stock",
    description:"Grey camo, the closest in-stock match for the white-and-black camo pants.",
    link:"https://www.dopesnow.com/iconic-snowboard-pants-men-grey-camo",
    photo:"https://www.dopesnow.com/images/H1938_01_b005f1398a464b209e7ff8732fd85b32.jpg"},
  "dope-iconic-whitish":{kind:"pants",maker:"Dope Snow",name:"Iconic Snowboard Pants",color:"Whitish",category:"Snow pants",price:199,stock:"Sizes M–XL",
    description:"Off-white pants to go under the olive jacket.",
    link:"https://www.dopesnow.com/iconic-snowboard-pants-men-whitish",
    photo:"https://www.dopesnow.com/images/H2930_01_B7giTxi.jpg"},

  "season-kin":{kind:"board",maker:"Season",name:"Kin Snowboard 2026",color:"Pale blue base",category:"All-mountain freestyle board",price:280.95,regular:499.95,stock:"In stock",seller:"evo",
    description:"A pale blue base. It's the closest base color we found for both the sky-blue and the mint boards in the films.",
    link:"https://www.evo.com/products/257161-season-kin-snowboard-2026",
    photo:"https://cdn.shopify.com/s/files/1/0679/7882/1782/files/product-image-1241348.jpg?v=1767738808"},
  "burton-custom-faded":{kind:"board",maker:"Burton",name:"Custom Camber Snowboard 2027",color:"Faded",category:"All-mountain board",price:679.95,stock:"In stock",
    description:"Big vertical BURTON letters with a color fade down the base, the same style as the board at 0:10 in Park After Dark.",
    link:"https://www.burton.com/en-us/products/mens-burton-custom-camber-snowboard-106881",
    photo:"https://cdn.shopify.com/s/files/1/0804/4062/3361/files/106881997D_1.webp?v=1791989436"},
  "capita-darkhorse":{kind:"board",maker:"CAPiTA",name:"Dark Horse Snowboard 2027",color:"Pink base",category:"Freestyle board",price:499.95,stock:"In stock",seller:"evo",
    description:"A true-twin park board with a pink base. The logo on the base differs from the one in the film.",
    link:"https://www.evo.com/products/281800-capita-dark-horse-snowboard-2027",
    photo:"https://cdn.shopify.com/s/files/1/0679/7882/1782/files/product-image-1297243.jpg?v=1776970077"},

  "smith-rodeo-black":{kind:"helmet",maker:"Smith",name:"Rodeo Mips",color:"Matte Black",category:"Snow helmet",price:105,stock:"In stock",
    description:"A low-profile Mips helmet in matte black.",
    link:"https://www.smithoptics.com/en-us/products/rodeo-mips-r",
    photo:"https://cdn.shopify.com/s/files/1/0751/8073/6750/files/rodeo-mips-helmet_matteBlack_3Q.png?v=1757523105"},
  "smith-rodeo-white":{kind:"helmet",maker:"Smith",name:"Rodeo Mips",color:"Matte White",category:"Snow helmet",price:105,stock:"In stock",
    description:"The same helmet in matte white.",
    link:"https://www.smithoptics.com/en-us/products/rodeo-mips-r",
    photo:"https://cdn.shopify.com/s/files/1/0751/8073/6750/files/rodeo-mips-helmet_matteWhite_3Q.png?v=1757690042"},
  "smith-rodeo-grey":{kind:"helmet",maker:"Smith",name:"Rodeo Mips",color:"Matte Cirrus Grey",category:"Snow helmet",price:105,stock:"In stock",
    description:"The same helmet in a light grey.",
    link:"https://www.smithoptics.com/en-us/products/rodeo-mips-r",
    photo:"https://cdn.shopify.com/s/files/1/0751/8073/6750/files/rodeo-mips-helmet_matteCirrusGrey_3Q.png?v=1784951439"},
  "smith-squad-white":{kind:"goggles",maker:"Smith",name:"Squad",color:"White Vapor / ChromaPop Everyday Rose Gold Mirror",category:"Snow goggles",price:165,stock:"In stock",
    description:"The Squad with a white frame and strap.",
    link:"https://www.smithoptics.com/en-us/products/squad-1",
    photo:"https://cdn.shopify.com/s/files/1/0751/8073/6750/files/squad-goggles_whiteVapor-cpEverydayRoseGoldMirror_3Q.png?v=1783634736"},
  "burton-gondy":{kind:"gloves",maker:"Burton",name:"Gondy GORE-TEX Leather Gloves",color:"True Black",category:"Gloves",price:119.95,stock:"In stock",
    description:"Black leather-palm GORE-TEX gloves.",
    link:"https://www.burton.com/en-us/products/mens-burton-gondy-gore-tex-leather-gloves-103261",
    photo:"https://cdn.shopify.com/s/files/1/0804/4062/3361/files/1032618R82_1.webp?v=1778423385"}
};
for(const [id,p] of Object.entries(catalog))p.id=id;
const studioPicks=["rome-artifact","dope-legacy","smith-squad"];

/* What each rider wears, with the seconds of the film it's on screen. */
const looks=[
  {id:"lime-puffer",film:0,ranges:[[0,1.33]],title:"Lime puffer",still:"stills/pad-lime-puffer.jpg",pieces:[
    {seen:"Lime-green puffer jacket",product:"jones-reup-lime"},
    {seen:"Charcoal snow pants",product:"dope-iconic-black",note:"Ours is black; the film's pair reads dark grey."},
    {seen:"Grey helmet",product:"smith-rodeo-grey"},
    {seen:"White board, dark graphic",product:"rome-artifact"}]},
  {id:"black-camo",film:0,ranges:[[1.33,2.33],[7.7,9.07]],title:"Black & camo",still:"stills/pad-black-camo.jpg",pieces:[
    {seen:"Black hooded jacket",product:"dope-cyclone-black"},
    {seen:"White-and-black camo cargo pants",product:"dope-iconic-greycamo",note:"Grey camo; the film's camo is lighter."},
    {seen:"Black helmet",product:"smith-rodeo-black"},
    {seen:"Dark-lens goggles",product:"smith-squad"},
    {seen:"White board, black graphic",product:"rome-artifact"}]},
  {id:"olive-blue",film:0,ranges:[[2.33,3.77]],title:"Olive puffer, blue board",still:"stills/pad-olive-blue.jpg",pieces:[
    {seen:"Oversized olive puffer",product:"dope-cyclone-olive",note:"No olive puffer was in stock at the brands we checked. This matches the color, not the puff."},
    {seen:"White snow pants",product:"dope-iconic-whitish"},
    {seen:"Black helmet with a bat sticker",product:"smith-rodeo-black",note:"Sticker not included."},
    {seen:"Black gloves",product:"burton-gondy"},
    {seen:"Sky-blue base, white logo",product:"season-kin",note:"A paler blue than the film's board."}]},
  {id:"track-stripes",film:0,ranges:[[3.77,5.27]],title:"Track stripes",still:"stills/pad-track-stripes.jpg",pieces:[
    {seen:"Black jacket and pants with white stripes",product:"searipe-suit",note:"A one-piece suit; the rider may be wearing separates."},
    {seen:"White helmet",product:"smith-rodeo-white"},
    {seen:"Goggles",product:"smith-squad-white"}]},
  {id:"daylight-pink",film:0,ranges:[[5.27,7.7]],title:"Daylight, pink board",still:"stills/pad-daylight-pink.jpg",pieces:[
    {seen:"Light grey hoodie",product:"686-hoody-grey"},
    {seen:"Black pants",product:"dope-iconic-black"},
    {seen:"Black helmet",product:"smith-rodeo-black"},
    {seen:"Pink base, teal logo",product:"capita-darkhorse",note:"Pink base with a different logo."}]},
  {id:"olive-rainbow",film:0,ranges:[[9.07,10.93]],title:"Olive puffer, rainbow board",still:"stills/pad-olive-rainbow.jpg",pieces:[
    {seen:"Oversized olive puffer",product:"dope-cyclone-olive",note:"Matches the color, not the puff."},
    {seen:"White snow pants",product:"dope-iconic-whitish"},
    {seen:"Black helmet",product:"smith-rodeo-black"},
    {seen:"Black gloves",product:"burton-gondy"},
    {seen:"White base, rainbow BURTON letters",product:"burton-custom-faded",note:"Same lettering style. We can't confirm the model or year in the film."}]},
  {id:"skatepark",film:1,ranges:[[0,5.83]],title:"Skate park opener",still:null,pieces:[],
    empty:"The fire-extinguisher launch at a skate park. No snow gear to shop here."},
  {id:"red-puffer",film:1,ranges:[[5.83,13.1]],title:"Red puffer in the Alps",still:"stills/mm-red-puffer.jpg",pieces:[
    {seen:"Red hooded puffer",product:"montec-doom-burgundy",note:"Insulated rather than a true puffer, and a darker red."},
    {seen:"Black pants with a white leg logo",product:"dope-iconic-black"},
    {seen:"Black helmet",product:"smith-rodeo-black"},
    {seen:"White-frame goggles",product:"smith-squad-white"},
    {seen:"Black gloves",product:"burton-gondy"},
    {seen:"Teal top, mint base with a green drawing",product:"season-kin",note:"Pale blue base; no mint board was found."}]}
];
const kindGroup={jacket:"outerwear",pants:"pants",board:"board",helmet:"helmet",goggles:"goggles",gloves:"gloves"};
const kindLabel={jacket:"Outerwear",pants:"Pants",board:"Board",helmet:"Helmet",goggles:"Goggles",gloves:"Gloves"};

const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const clock=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const lookAt=(film,t)=>looks.find(l=>l.film===film&&l.ranges.some(([a,b])=>t>=a&&t<b));
const uniqueProducts=look=>[...new Set(look.pieces.map(p=>p.product))].map(id=>catalog[id]);
const lookTotal=look=>uniqueProducts(look).reduce((sum,p)=>sum+p.price,0);
const el=(tag,props={},kids=[])=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==="class")n.className=v;else if(k==="text")n.textContent=v;else if(k.includes("-"))n.setAttribute(k,v);else n[k]=v;}for(const kid of [].concat(kids))if(kid!=null)n.append(kid);return n;};
function priceNode(p){const s=el("span",{class:"price",text:money(p.price)});if(p.regular)s.append(" ",el("s",{text:money(p.regular)}));return s;}
function stockNode(p){return el("span",{class:"stock"+(/sold out/i.test(p.stock)?" out":/only|sizes/i.test(p.stock)?" low":""),text:p.stock});}

const $=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const ambient=$("#ambient"), cinema=$("#cinema"), inspector=$("#inspector"), filmPlayer=$("#film-player");
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const landscape=matchMedia("(min-aspect-ratio: 6/5) and (min-width: 720px)");
let chapter=0,fullFilm=0,wantsMotion=!reduce.matches;

/* ---------- background film + chapters ---------- */
function resumeBackdrop(){
  if(wantsMotion&&!document.hidden&&!cinema.open&&!inspector.open)ambient.play().catch(()=>{if(ambient.paused)$("#motion").textContent="Play background";});
}
function chooseFilm(index, restart=false){
  const film=films[index];chapter=index;
  const source=landscape.matches?film.file.replace(".mp4","-wide.mp4"):film.file;
  clearTimeout(endHold);
  if(ambient.dataset.file!==source||restart)heroLanded.hide();
  if(ambient.dataset.file!==source){ambient.dataset.file=source;ambient.poster=asset(landscape.matches&&index===0?"film-cover.jpg":film.poster);ambient.src=asset(source);}
  else if(restart&&ambient.readyState)ambient.currentTime=0;
  all(".chapter").forEach((button,i)=>{button.setAttribute("aria-pressed",String(i===index));button.style.setProperty("--progress","0%");});
  resumeBackdrop();
}
let nowLook=null;
function showNow(look){
  if(look===nowLook)return;nowLook=look;const chip=$("#now-chip");
  if(!look||!look.pieces.length){chip.hidden=true;return;}
  chip.hidden=false;chip.href="#look-"+look.id;
  $("#now-title").textContent=look.title;$("#now-count").textContent=uniqueProducts(look).length+" pieces · "+money(lookTotal(look));
}
ambient.addEventListener("timeupdate",()=>{
  if(ambient.duration)all(".chapter")[chapter].style.setProperty("--progress",Math.min(100,100*ambient.currentTime/ambient.duration)+"%");
  showNow(lookAt(chapter,ambient.currentTime));
});
// A film that ends on a landing holds its last frame until "Shop this run" has had its full time.
let endHold=0;
ambient.addEventListener("ended",()=>{
  const wait=heroLanded.holdAtEnd(ambient.duration);
  endHold=setTimeout(()=>{if(ambient.ended)chooseFilm((chapter+1)%films.length);},wait*1000);
});
landscape.addEventListener("change",()=>chooseFilm(chapter));
ambient.addEventListener("playing",()=>$("#motion").textContent="Pause background");
ambient.addEventListener("pause",()=>$("#motion").textContent="Play background");
$("#motion").addEventListener("click",()=>{wantsMotion=ambient.paused;if(wantsMotion)resumeBackdrop();else ambient.pause();});
all(".chapter").forEach((button,i)=>button.addEventListener("click",()=>chooseFilm(i,true)));
reduce.addEventListener("change",e=>{wantsMotion=!e.matches;if(wantsMotion)resumeBackdrop();else ambient.pause();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)ambient.pause();else resumeBackdrop();});
$("#now-chip").addEventListener("click",e=>{e.preventDefault();if(nowLook)goToLook(nowLook);});

/* ---------- film room, with what's on screen ---------- */
let roomLook=null;
function watch(index,at=0){
  fullFilm=index;ambient.pause();roomLanded.hide();const film=films[index];$("#film-title").textContent=film.name;
  filmPlayer.poster=asset(film.poster);
  if(filmPlayer.dataset.file!==film.file){filmPlayer.dataset.file=film.file;filmPlayer.src=asset(film.file);}
  // Seek once the film can seek; some servers only allow it after more of the file has loaded.
  const start=()=>{if(at&&Math.abs(filmPlayer.currentTime-at)>.3&&filmPlayer.currentTime<at)filmPlayer.currentTime=at;};
  if(filmPlayer.readyState>=1)start();else filmPlayer.addEventListener("loadedmetadata",start,{once:true});
  if(at)filmPlayer.addEventListener("canplaythrough",start,{once:true});
  roomLook=undefined;updateRoom();
  if(!cinema.open)cinema.showModal();
  filmPlayer.play().catch(()=>{ /* The native play control remains available. */ });
}
function updateRoom(){
  const look=lookAt(fullFilm,filmPlayer.currentTime||0)||null;
  if(look===roomLook)return;roomLook=look;
  const list=$("#onscreen-pieces");list.replaceChildren();
  $("#onscreen-title").textContent=look?look.title:"";
  if(!look)return;
  if(!look.pieces.length){list.append(el("li",{class:"muted",text:look.empty}));$("#onscreen-shop").hidden=true;return;}
  $("#onscreen-shop").hidden=false;
  for(const p of uniqueProducts(look))list.append(el("li",{},el("button",{type:"button",text:kindLabel[p.kind]+" · "+p.maker+" "+p.name,onclick:()=>{filmPlayer.pause();inspect(p,look);}})));
}
filmPlayer.addEventListener("timeupdate",updateRoom);
filmPlayer.addEventListener("seeked",updateRoom);
$("#watch").onclick=$("#nav-film").onclick=()=>watch(chapter);
$("#next-film").onclick=()=>watch((fullFilm+1)%films.length);
$("#onscreen-shop").onclick=()=>{const look=roomLook;cinema.close();if(look)goToLook(look);};
$("#film-shop").onclick=()=>{cinema.close();setSpottedFilter("film",String(fullFilm));$("#spotted").scrollIntoView();};
cinema.addEventListener("close",()=>{roomLanded.hide();filmPlayer.pause();filmPlayer.removeAttribute("src");delete filmPlayer.dataset.file;filmPlayer.load();resumeBackdrop();});
for(const dialog of [cinema,inspector]){
  dialog.querySelector(".close").onclick=()=>dialog.close();
  dialog.addEventListener("click",e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
}

/* ---------- landings: "Shop this run" pops up as each rider touches down ---------- */
// The second the board meets the snow, read from each film frame by frame (15 per second).
// Park After Dark's first two clips, Mountain Mix's skate park and its last jump all end in the air, so they have none.
const landings=[
  {film:0,at:3.35,look:"olive-blue"},
  {film:0,at:4.65,look:"track-stripes"},
  {film:0,at:7.4,look:"daylight-pink"},
  {film:0,at:10.37,look:"olive-rainbow"},
  {film:1,at:7.78,look:"red-puffer"},
  {film:1,at:10.37,look:"red-puffer"}
];
const LANDED_FOR=4.5; // seconds of playback, so pausing the film keeps the button up
function landedButton(video,currentFilm,node,open){
  let last=null,active=null,shown=0;
  const bar=node.querySelector(".landed-time");
  const fill=landing=>{
    const look=looks.find(l=>l.id===landing.look);
    node.querySelector(".landed-look").textContent=look.title;
    node.querySelector(".landed-count").textContent=uniqueProducts(look).length+" closest matches · "+money(lookTotal(look));
  };
  const hide=()=>{active=null;node.classList.remove("show");node.parentElement.classList.remove("is-landed");};
  // Stay up while the pointer or keyboard focus is on the button.
  const settle=()=>{if(active&&shown>=LANDED_FOR&&!node.matches(":hover,:focus-within"))hide();};
  video.addEventListener("seeking",()=>{last=null;hide();});
  video.addEventListener("loadstart",()=>{last=null;});
  // Checked on every drawn frame while the film plays (timeupdate alone can be a quarter-second late), and on timeupdate too.
  let frame=0;
  const everyFrame=()=>{tick();frame=video.paused?0:requestAnimationFrame(everyFrame);};
  video.addEventListener("playing",()=>{if(!frame)frame=requestAnimationFrame(everyFrame);});
  video.addEventListener("timeupdate",()=>tick());
  function tick(){
    const t=video.currentTime;
    if(last===null||t<last||t-last>1.5){last=t;return;}
    const hit=landings.find(l=>l.film===currentFilm()&&l.at>last&&l.at<=t);
    if(hit){
      active=hit;shown=t-hit.at;fill(hit);bar.style.transitionDuration="";
      node.classList.remove("show");void node.offsetWidth;node.classList.add("show");
      node.parentElement.classList.add("is-landed");
    }else if(active)shown+=t-last;
    last=t;
    if(active){node.style.setProperty("--left",String(Math.max(0,1-shown/LANDED_FOR)));settle();}
  }
  node.addEventListener("mouseleave",settle);
  node.addEventListener("focusout",()=>setTimeout(settle));
  node.addEventListener("click",e=>{e.preventDefault();if(active)open(looks.find(l=>l.id===active.look));});
  // When the film ends: seconds to hold its last frame if it ended on this landing; otherwise hide and return 0.
  const holdAtEnd=length=>{
    if(!active||!(length-active.at<1.5)){hide();return 0;}
    const wait=Math.max(0,LANDED_FOR-shown);
    bar.style.transitionDuration=wait+"s";node.style.setProperty("--left","0");
    return wait;
  };
  fill(landings[0]); // so the button keeps its size while it waits
  return {hide,holdAtEnd};
}
const heroLanded=landedButton(ambient,()=>chapter,$("#hero-landed"),goToLook);
const roomLanded=landedButton(filmPlayer,()=>fullFilm,$("#room-landed"),look=>{cinema.close();goToLook(look);});
chooseFilm(0);

/* ---------- gear studio: the three 3D studies ---------- */
const modelHelp="Drag to turn. Arrow keys rotate, Space toggles spin, Home resets the view.";
const grid=$("#products");
for(const id of studioPicks){
  const product=catalog[id];
  const card=document.createElement("article");card.className="card";card.dataset.type=product.model;
  card.innerHTML='<div class="stage"><canvas tabindex="0"></canvas><span class="view-tag" aria-hidden="true">360°</span><button class="expand">⤢</button></div><div class="card-meta"><span class="kind"></span></div><h3></h3><button class="details-link">Inspect gear</button>';
  card.querySelector(".kind").textContent=product.maker+" / "+product.category;
  card.querySelector(".card-meta").append(el("span",{class:"price-wrap"},[priceNode(product),stockNode(product)]));
  card.querySelector("h3").textContent=product.name;
  const canvas=card.querySelector("canvas");canvas.setAttribute("aria-label",product.name+" 3D model. "+modelHelp);
  card.querySelector(".stage").style.backgroundImage="url("+asset(product.model+"-study.jpg")+")";
  for(const button of card.querySelectorAll("button")){
    button.setAttribute("aria-label","Inspect "+product.maker+" "+product.name);button.onclick=()=>inspect(product);
  }
  grid.append(card);
}
all("[data-filter]").forEach(button=>button.onclick=()=>{
  all("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  all("#products .card").forEach(card=>card.hidden=button.dataset.filter!=="all"&&card.dataset.type!==button.dataset.filter);
});

/* ---------- spotted in the films ---------- */
const spottedState={film:"all",kind:"all"};
function renderSpotted(){
  const root=$("#looks");root.replaceChildren();
  films.forEach((film,fi)=>{
    const group=el("div",{class:"film-group","data-film":String(fi)},[
      el("h3",{class:"film-head"},[el("small",{text:"FILM 0"+(fi+1)}),film.name])]);
    const row=el("div",{class:"look-row"});
    for(const look of looks.filter(l=>l.film===fi)){
      const times=look.ranges.map(([a,b])=>clock(a)+"–"+clock(Math.min(b,film.length))).join(", ");
      const card=el("article",{class:"look"+(look.pieces.length?"":" look-empty"),id:"look-"+look.id});
      const media=el("div",{class:"look-still"});
      if(look.still)media.append(el("img",{src:asset(look.still),alt:look.title+", a frame from "+film.name,loading:"lazy",width:480,height:600}));
      media.append(el("button",{class:"look-play",type:"button",text:"▶ Watch at "+clock(look.ranges[0][0]),onclick:()=>watch(fi,look.ranges[0][0]+.05)}));
      const body=el("div",{class:"look-body"},[
        el("p",{class:"eyebrow dark",text:"On screen "+times}),
        el("h4",{text:look.title})]);
      if(look.pieces.length){
        const list=el("ul",{class:"pieces"});
        for(const piece of look.pieces){
          const p=catalog[piece.product];
          const li=el("li",{class:"piece","data-kind":kindGroup[p.kind]},[
            el("span",{class:"piece-kind",text:kindLabel[p.kind]}),
            el("div",{class:"piece-main"},[
              el("p",{class:"piece-seen",text:"In the film: "+piece.seen}),
              el("p",{class:"piece-match"},[el("b",{text:p.maker+" "+p.name}),p.color?el("span",{text:" · "+p.color}):null]),
              piece.note?el("p",{class:"piece-note",text:piece.note}):null]),
            el("div",{class:"piece-side"},[priceNode(p),stockNode(p),
              el("button",{class:"details-link",type:"button",text:"Details","aria-label":"Details for "+p.maker+" "+p.name+", "+p.color,onclick:()=>inspect(p,look,piece)})])]);
          list.append(li);
        }
        body.append(list,el("p",{class:"look-total"},[el("span",{text:"Whole look, closest matches"}),el("b",{text:money(lookTotal(look))})]));
      }else body.append(el("p",{class:"piece-note",text:look.empty}));
      card.append(media,body);row.append(card);
    }
    group.append(row);root.append(group);
  });
  applySpotted();
}
function applySpotted(){
  all("#looks .film-group").forEach(g=>g.hidden=spottedState.film!=="all"&&g.dataset.film!==spottedState.film);
  all("#looks .piece").forEach(li=>li.hidden=spottedState.kind!=="all"&&li.dataset.kind!==spottedState.kind);
  all("#looks .look").forEach(card=>{
    const pieces=card.querySelectorAll(".piece");
    card.hidden=spottedState.kind!=="all"&&(!pieces.length||[...pieces].every(li=>li.hidden));
  });
}
function setSpottedFilter(key,value){
  spottedState[key]=value;
  all("[data-spot-"+key+"]").forEach(b=>b.setAttribute("aria-pressed",String(b.getAttribute("data-spot-"+key)===value)));
  applySpotted();
}
all("[data-spot-film]").forEach(b=>b.onclick=()=>setSpottedFilter("film",b.dataset.spotFilm));
all("[data-spot-kind]").forEach(b=>b.onclick=()=>setSpottedFilter("kind",b.dataset.spotKind));
function goToLook(look){
  setSpottedFilter("film","all");setSpottedFilter("kind","all");
  const card=$("#look-"+look.id);if(!card)return;
  card.scrollIntoView({behavior:reduce.matches?"auto":"smooth",block:"start"});
  card.classList.remove("flash");void card.offsetWidth;card.classList.add("flash");
}
renderSpotted();
$("#spotted-count").textContent=looks.reduce((n,l)=>n+l.pieces.length,0)+" pieces across "+looks.filter(l=>l.pieces.length).length+" looks, matched to "+new Set(looks.flatMap(l=>l.pieces.map(p=>p.product))).size+" products";

/* ---------- product inspector ---------- */
let currentProduct=null,currentLook=null,largeView=null;
function viewChanged(state){$("#spin").textContent=state.spin?"Pause spin":"Spin model";$("#zoom").value=Math.round(state.zoom*100);}
function setMode(mode){
  const photo=mode!=="model";
  $("#photo-panel").hidden=!photo;$("#large-model").hidden=photo;$("#view-tools").hidden=photo||!largeView;
  for(const m of ["model","film","photo"])$("#mode-"+m).setAttribute("aria-pressed",String(m===mode));
  if(photo&&currentProduct){
    const img=$("#brand-photo");
    const src=mode==="film"?asset(currentLook.still):currentProduct.photo;
    if(img.dataset.src!==src){
      img.dataset.src=src;img.hidden=true;$("#photo-message").textContent=mode==="film"?"":"Loading manufacturer photo…";
      img.onload=()=>{img.hidden=false;$("#photo-message").textContent="";};
      img.onerror=()=>{img.hidden=true;$("#photo-message").textContent="The photo could not load. Open the product page to see its gallery.";};
      img.alt=mode==="film"?currentLook.title+", a frame from "+films[currentLook.film].name:currentProduct.maker+" "+currentProduct.name+" product photograph";img.src=src;
    }
    $("#photo-panel").classList.toggle("is-film",mode==="film");
  }else if(largeView){largeView.redraw();}
}
function inspect(product,look=null,piece=null){
  currentProduct=product;
  currentLook=look||looks.find(l=>l.still&&l.pieces.some(p=>p.product===product.id))||null;
  ambient.pause();$("#item-title").textContent=product.name;
  $("#item-brand").textContent=product.maker+" / "+product.category;
  const price=$("#item-price");price.replaceChildren(priceNode(product),stockNode(product));
  const seenIn=looks.filter(l=>l.pieces.some(p=>p.product===product.id));
  const match=$("#item-match");
  if(seenIn.length){
    match.hidden=false;
    match.textContent="Closest match for "+(piece?"the "+piece.seen[0].toLowerCase()+piece.seen.slice(1):"gear")+" in "+seenIn.map(l=>"“"+l.title+"”").join(", ")+". Not confirmed as the exact item in the film."+(piece&&piece.note?" "+piece.note:"");
  }else match.hidden=true;
  $("#item-description").textContent=product.description;
  $("#maker").href=product.link;$("#maker").textContent="View at "+(product.seller||product.maker);
  const list=$("#spec-list");list.replaceChildren();
  for(const [key,value] of [...(product.color?[["Color",product.color]]:[]),...(product.specs||[]),["Sold by",product.seller||product.maker],["Price checked",CHECKED]]){list.append(el("div",{},[el("dt",{text:key}),el("dd",{text:value})]));}
  $("#mode-model").hidden=!product.model;$("#mode-film").hidden=!currentLook;
  inspector.showModal();
  if(product.model){
    try {
      if(!largeView)largeView=GearStudio.makeView($("#large-model"),product.model,viewChanged);else largeView.reset(product.model);
      $("#large-model").setAttribute("aria-label",product.name+". "+modelHelp);
      viewChanged(largeView.state);setMode("model");return;
    } catch(error) {
      $("#large-stage").style.backgroundImage="url("+asset(product.model+"-study.jpg")+")";
      console.warn("Showing the static product study",error.message);
    }
  }
  setMode(currentLook?"film":"photo");
}
inspector.addEventListener("close",()=>{if(!cinema.open)resumeBackdrop();});
$("#mode-model").onclick=()=>setMode("model");$("#mode-film").onclick=()=>setMode("film");$("#mode-photo").onclick=()=>setMode("photo");
all("[data-view]").forEach(b=>b.onclick=()=>largeView.setAngle({front:0,side:Math.PI/2,back:Math.PI}[b.dataset.view]));
$("#spin").onclick=()=>{largeView.state.spin=!largeView.state.spin;largeView.redraw();};
$("#zoom").oninput=e=>{largeView.state.zoom=Number(e.target.value)/100;largeView.redraw();};
const arrival=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add("arrived");arrival.unobserve(entry.target);
  }
},{threshold:.16});
// Load the meshes as the gear section approaches, so the films can start first.
const studioLoader=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    const card=entry.target;
    studioLoader.unobserve(card);
    try{
      GearStudio.makeView(card.querySelector("canvas"),card.dataset.type);
      card.querySelector(".stage").style.removeProperty("background-image");
    }catch(error){
      console.warn("Showing the static product study",error.message);
    }
  }
},{rootMargin:"180px 0px"});
all("#products .card").forEach(card=>{arrival.observe(card);studioLoader.observe(card);});
