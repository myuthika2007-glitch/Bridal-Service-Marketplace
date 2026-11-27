const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=70`;
const FB="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23F8A8A8'/%3E%3C/svg%3E";
const IMG={"Bridal Makeup":"1487412947147-5cebf100ffc2","Wedding Photography":"1519741497674-611481863552","Dress Designers":"1594552072238-b8a33785b261","Bridal Mehendi":"1583939003579-730e3918a45a","Wedding Venues":"1519225421980-715cb0215aed","Wedding Decoration":"1478146896981-b80fe463b330"};
const CATS=Object.keys(IMG);
/* Every provider gets a different photo from its category pool. Swap any ID here to change a photo. */
const POOL={
"Bridal Makeup":["1487412947147-5cebf100ffc2","1522335789203-aabd1fc54bc9","1596462502278-27bfdc403348","1503236823255-94609f598e71","1512496015851-a90fb38ba796","1516975080664-ed2fc6a32937"],
"Wedding Photography":["1519741497674-611481863552","1511285560929-80b456fea0bc","1537633552985-df8429e8048b"],
"Dress Designers":["1594552072238-b8a33785b261","1519657337289-077653f724ed","1523438885200-e635ba2c371e","1520854221256-17451cc331bf","1550614000-4895a10e1bfd","1595407753234-0882f1e77954"],
"Bridal Mehendi":["1583939003579-730e3918a45a","1610173826608-0c1bf9f5aa5b","1604147706283-d7119b5b822c","1595054035925-1b2d1b1e0b4f","1583391733956-3750e0ff4e8b","1621784563330-caee0b138a00"],
"Wedding Venues":["1519225421980-715cb0215aed","1464366400600-7168b8af9bc3","1469371670807-013ccf25f16a"],
"Wedding Decoration":["1478146896981-b80fe463b330","1465495976277-4387d4b0b4c6","1525258946800-98cfd641d0de"]};
const seen={};
const TINTS=["#F8A8A8","#FFC4D6","#FFB3C7","#F7B5CD","#FFD1DC","#F3A6B8"];
const fb=i=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='${TINTS[i%6]}'/><text x='300' y='240' font-size='120' text-anchor='middle'>${ICON[S[i].cat]}</text></svg>`);
const ICON={"Bridal Makeup":"💄","Wedding Photography":"📷","Dress Designers":"👗","Bridal Mehendi":"🌿","Wedding Venues":"🏰","Wedding Decoration":"💐"};
const S=[
["Signature Bridal Look","Priya Nair","Bridal Makeup",18000,4.9,"Chennai"],["HD Glam Studio","Kavya Menon","Bridal Makeup",24000,4.7,"Bengaluru"],
["Candid Moments","Arjun Rao","Wedding Photography",45000,4.8,"Chennai"],["Frames & Vows","Neha Kapoor","Wedding Photography",60000,4.6,"Mumbai"],
["Royal Lehenga Atelier","Sana Sheikh","Dress Designers",85000,4.9,"Hyderabad"],["Silk & Saree House","Lakshmi Iyer","Dress Designers",32000,4.5,"Kochi"],
["Henna Heritage","Farah Khan","Bridal Mehendi",8000,4.8,"Chennai"],["Intricate Mehendi Art","Divya Shah","Bridal Mehendi",6500,4.4,"Pune"],
["Rose Garden Palace","Grand Events","Wedding Venues",250000,4.7,"Mahabalipuram"],["Lakeview Banquet","Lakeview Hospitality","Wedding Venues",180000,4.5,"Ooty"],
["Floral Fantasy Decor","Meera Joshi","Wedding Decoration",70000,4.6,"Chennai"],["Mandap Dreams","Rohit Verma","Wedding Decoration",95000,4.8,"Delhi"],
["Glow by Ishita","Ishita Bansal","Bridal Makeup",21000,4.6,"Delhi"],["Radiant Bride Studio","Shruti Pillai","Bridal Makeup",16500,4.5,"Coimbatore"],
["Dusky Beauty Atelier","Roshni D'Souza","Bridal Makeup",26000,4.8,"Mumbai"],["Blush & Brush","Tanvi Reddy","Bridal Makeup",19500,4.4,"Hyderabad"],
["Rang Mehendi","Pooja Chauhan","Bridal Mehendi",7500,4.7,"Jaipur"],["Arabic Henna Studio","Zoya Ali","Bridal Mehendi",9000,4.6,"Hyderabad"],
["Mehendi Magic","Revathi Subramanian","Bridal Mehendi",5500,4.5,"Madurai"],["Henna Tales","Simran Kaur","Bridal Mehendi",8500,4.9,"Chandigarh"],
["The Bridal Loom","Aditi Malhotra","Dress Designers",120000,4.8,"Delhi"],["Kanjivaram Couture","Sudha Raghavan","Dress Designers",48000,4.7,"Chennai"],
["Gown Gallery","Isabella Fernandes","Dress Designers",65000,4.6,"Goa"],["Zari & Thread","Imran Qureshi","Dress Designers",75000,4.5,"Lucknow"]
].map((a,i)=>({id:i,name:a[0],pro:a[1],cat:a[2],price:a[3],rating:a[4],loc:a[5],img:U(POOL[a[2]][(seen[a[2]]=(seen[a[2]]??-1)+1)%POOL[a[2]].length]),about:`${a[1]} brings years of experience in ${a[2].toLowerCase()}, creating personalised and memorable wedding experiences.`}));
const CFG={
makeup:{cat:"Bridal Makeup",title:"Bridal Makeup Services",intro:"Choose a package, meet the artists and book a trial.",styles:["Traditional","HD","Airbrush","Reception glam"],cta:"Book a Trial",pk:[["Traditional Bridal Makeup",15000,"Classic look with silk-finish base, eyes and lips. Includes draping help."],["HD Bridal Makeup",22000,"Camera-ready HD finish with long-wear products and hairstyling."],["Airbrush Bridal Makeup",28000,"Lightweight airbrush finish that stays flawless for 12+ hours."],["Reception Makeup",16000,"Evening glam look with a touch-up kit for the reception."]]},
photographers:{cat:"Wedding Photography",title:"Wedding Photographers",intro:"Capture every moment with trusted photographers.",styles:["Candid","Traditional","Cinematic","Pre-wedding"],cta:"Check Availability",pk:[["Wedding Photography",50000,"Full-day coverage with 500 edited photos and an online gallery."],["Pre-Wedding Photography",25000,"Half-day outdoor shoot with 50 retouched photos."],["Candid Photography",65000,"Natural, story-style coverage by two photographers."],["Traditional Photography",40000,"Posed family and ritual portraits with a printed album."],["Wedding Videography",55000,"Cinematic highlight film plus the full ceremony recording."]]},
designers:{cat:"Dress Designers",title:"Bridal Dress Designers",intro:"Explore bridal collections or request a custom design.",styles:["Bridal Lehengas","Wedding Sarees","Bridal Gowns","Reception Dresses"],cta:"Book Appointment",pk:[["Bridal Lehenga",90000,"Hand-embroidered lehenga with custom fitting. Custom design available."],["Wedding Saree",35000,"Handloom silk saree with blouse stitching."],["Bridal Gown",70000,"Designer gown tailored to your measurements."],["Reception Dress",45000,"Contemporary reception outfit with accessories."]]}};
const TIMES=["10:00 AM","12:00 PM","02:00 PM","04:00 PM","06:00 PM"];
const SEED=[{name:"Ananya R.",rating:5,text:"Absolutely stunning work, everyone loved it!",date:"2026-08-14"},{name:"Meera S.",rating:4,text:"Professional and punctual. Highly recommended.",date:"2026-09-02"}];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const inr=n=>"₹"+n.toLocaleString("en-IN");
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let bookings=load("bb_bookings",[]),reviews=load("bb_reviews",[]);
let B={pid:0,pkg:0,time:""},rate=0;

const card=s=>`<article class="card"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy" onerror="this.onerror=null;this.src=fb(${s.id})"><div class="card-b"><span class="tag">${s.cat}</span><h3>${s.name}</h3><p class="muted">by ${s.pro} · 📍 ${s.loc}</p><div class="row"><b>${inr(s.price)}</b><span class="star">★ ${s.rating}</span></div><button class="btn full" data-view="${s.id}">View Details</button></div></article>`;

/* Navigation */
function show(page){
  if(!$("#"+page))page="home";
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===page));
  $$("#menu>a").forEach(a=>a.classList.toggle("active",a.dataset.page===page));
  $("#menu").classList.remove("open");window.scrollTo(0,0);
  if(CFG[page])renderCat(page);
  if(page==="bookings")initBooking();
  if(history.replaceState)history.replaceState(null,"","#"+page);
}
function renderCat(key){
  const c=CFG[key],list=S.filter(s=>s.cat===c.cat);
  $("#"+key).innerHTML=`<div class="page-head"><div class="wrap"><h2>${c.title}</h2><p class="muted">${c.intro}</p><div class="chips">${c.styles.map(x=>`<span class="tag">${x}</span>`).join("")}</div></div></div>
  <div class="wrap"><h3>Packages</h3><div class="grid">${c.pk.map((p,i)=>`<div class="card pkg"><h3>${p[0]}</h3><p class="muted">${p[2]}</p><div class="row"><span class="price">${inr(p[1])}</span></div><div class="pkg-actions"><button class="btn ghost" data-pkgview="${key}|${i}">Details</button><button class="btn" data-pkg="${key}|${i}">${c.cta}</button></div></div>`).join("")}</div>
  <h2>Professionals</h2><div class="grid">${list.map(card).join("")}</div>
  <h2>Portfolio</h2><div class="gallery">${gallery(c.cat)}</div></div>`;
}
function gallery(cat){const i=CATS.indexOf(cat);return [0,1,2,3].map(k=>`<img src="${U(IMG[CATS[(i+k)%6]])}" alt="Portfolio photo" loading="lazy" onerror="this.onerror=null;this.src=FB">`).join("")}

/* Home */
function renderHome(){
  $("#catGrid").innerHTML=CATS.map(c=>`<button class="cat-card" data-cat="${c}"><span>${ICON[c]}</span>${c}</button>`).join("");
  $("#featGrid").innerHTML=[...S].sort((a,b)=>b.rating-a.rating).slice(0,4).map(card).join("");
  $("#popGrid").innerHTML=S.filter((_,i)=>i%3===0).map(card).join("");
}

/* Service listing */
function initFilters(){
  $("#fCat").innerHTML='<option value="">All categories</option>'+CATS.map(c=>`<option>${c}</option>`).join("");
  $$(".filters input,.filters select").forEach(el=>el.addEventListener("input",renderServices));
}
function renderServices(){
  const q=$("#fSearch").value.trim().toLowerCase(),cat=$("#fCat").value,pr=$("#fPrice").value,min=+$("#fRating").value,sort=$("#fSort").value;
  let r=S.filter(s=>(!q||(s.name+s.pro+s.cat+s.loc).toLowerCase().includes(q))&&(!cat||s.cat===cat)&&s.rating>=min);
  if(pr){const[a,b]=pr.split("-").map(Number);r=r.filter(s=>s.price>=a&&s.price<b)}
  r.sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:sort==="name"?a.name.localeCompare(b.name):b.rating-a.rating);
  $("#resultCount").textContent=`${r.length} service${r.length===1?"":"s"} found`;
  $("#svcGrid").innerHTML=r.length?r.map(card).join(""):'<p class="muted">No services match. Try clearing a filter.</p>';
}

/* Modal */
function openModal(html){$("#modalBody").innerHTML=html;$("#modal").hidden=false}
function closeModal(){$("#modal").hidden=true}
const reviewsFor=id=>[...SEED,...reviews.filter(r=>r.pid==id)];
const reviewHtml=r=>`<div class="review"><div class="avatar">${esc(r.name[0].toUpperCase())}</div><div><b>${esc(r.name)}</b> <span class="star">${stars(r.rating)}</span><br><small class="muted">${r.date}</small><p>${esc(r.text)}</p></div></div>`;
function openProfile(id){
  const s=S[id],key=Object.keys(CFG).find(k=>CFG[k].cat===s.cat),offers=key?CFG[key].pk.slice(0,3).map(p=>`${p[0]} – ${inr(p[1])}`):["Consultation","Standard service","Custom package"];
  const rv=reviewsFor(id),avg=(rv.reduce((t,r)=>t+r.rating,0)/rv.length).toFixed(1);
  openModal(`<div class="profile-top"><img src="${s.img}" alt="${esc(s.pro)}" onerror="this.onerror=null;this.src=fb(${id})"><div><h2 style="margin:0">${s.pro}</h2><span class="tag">${s.cat}</span><p class="muted">📍 ${s.loc}</p><p class="star">${stars(s.rating)} ${s.rating} · ${rv.length} reviews (avg ${avg})</p></div></div>
  <h3>About</h3><p>${s.about}</p><h3>Services offered</h3><ul style="margin-left:1.2rem">${offers.map(o=>`<li>${o}</li>`).join("")}</ul><p><b>Starting at ${inr(s.price)}</b></p>
  <h3>Portfolio</h3><div class="gallery">${gallery(s.cat)}</div>
  <div class="modal-actions"><button class="btn" data-book="${id}">Book Now</button><button class="btn ghost" data-contact="${id}">Contact</button></div>
  <h3>Reviews</h3>${rv.map(reviewHtml).join("")}`);
}

/* Booking */
function initBooking(){
  $("#bService").innerHTML=CATS.map(c=>`<option>${c}</option>`).join("");
  $("#rProvider").innerHTML=S.map(s=>`<option value="${s.id}">${s.pro} – ${s.cat}</option>`).join("");
  $("#bDate").min=new Date().toISOString().split("T")[0];
  $("#bService").value=S[B.pid].cat;fillProviders();$("#bProvider").value=B.pid;fillPackages();$("#bPackage").value=B.pkg;
  drawSlots();renderSummary();renderMine();renderReviews();
}
function fillProviders(){const c=$("#bService").value;$("#bProvider").innerHTML=S.filter(s=>s.cat===c).map(s=>`<option value="${s.id}">${s.pro} (${s.loc})</option>`).join("")}
function pkgList(cat){const k=Object.keys(CFG).find(k=>CFG[k].cat===cat);return k?CFG[k].pk:[["Standard service",null,""]]}
function fillPackages(){const s=S[+$("#bProvider").value];$("#bPackage").innerHTML=pkgList(s.cat).map((p,i)=>`<option value="${i}">${p[0]}${p[1]?" – "+inr(p[1]):""}</option>`).join("")}
function drawSlots(){
  const pid=$("#bProvider").value,d=$("#bDate").value;
  $("#slots").innerHTML=TIMES.map(t=>{const taken=bookings.some(b=>b.pid==pid&&b.date===d&&b.time===t);return `<button type="button" class="slot${B.time===t?" sel":""}" data-time="${t}" ${taken?"disabled":""}>${t}</button>`}).join("");
}
function current(){const s=S[+$("#bProvider").value],p=pkgList(s.cat)[+$("#bPackage").value]||pkgList(s.cat)[0];return{s,p,price:p[1]||s.price}}
function renderSummary(){
  const{s,p,price}=current(),d=$("#bDate").value;
  $("#summary").innerHTML=`<h3>Booking summary</h3><div class="sum-line"><span>Service</span><b>${s.cat}</b></div><div class="sum-line"><span>Provider</span><b>${s.pro}</b></div><div class="sum-line"><span>Package</span><b>${p[0]}</b></div><div class="sum-line"><span>Date</span><b>${d||"Not selected"}</b></div><div class="sum-line"><span>Time</span><b>${B.time||"Not selected"}</b></div><div class="sum-line"><span>Total</span><b>${inr(price)}</b></div>`;
}
function renderMine(){
  $("#myBookings").innerHTML=bookings.length?bookings.map(b=>`<div class="booking-item"><span><b>${esc(b.provider)}</b><br>${b.date} · ${b.time}</span><button data-cancel="${b.ref}">Cancel</button></div>`).join(""):'<p class="muted">No bookings yet.</p>';
}
function startBooking(pid,pkg=0){B={pid,pkg,time:""};$("#bDate").value="";show("bookings");closeModal()}
function submitBooking(e){
  e.preventDefault();
  const{s,p,price}=current(),d=$("#bDate").value,n=$("#bName").value.trim(),ph=$("#bPhone").value.replace(/\s/g,""),em=$("#bEmail").value.trim();
  const err=!d?"Please choose a date.":!B.time?"Please choose an available time.":n.length<2?"Enter your full name.":!/^\d{10}$/.test(ph)?"Enter a valid 10-digit phone number.":!/^\S+@\S+\.\S+$/.test(em)?"Enter a valid email address.":"";
  $("#bError").textContent=err;if(err)return;
  const b={ref:"BB"+Date.now().toString().slice(-6),pid:s.id,provider:s.pro,cat:s.cat,pkg:p[0],price,date:d,time:B.time,name:n,phone:ph,email:em};
  bookings.push(b);save("bb_bookings",bookings);
  $("#bookForm").innerHTML=`<div class="confirm"><div class="check">✔</div><h2>Booking confirmed!</h2><p>Thank you, ${esc(n)}. Your booking with <b>${esc(s.pro)}</b> is set for <b>${d}</b> at <b>${B.time}</b>.</p><p class="muted">Reference: ${b.ref} · Total ${inr(price)}</p><button type="button" class="btn" id="newBooking">Make another booking</button></div>`;
  B={pid:s.id,pkg:0,time:""};renderMine();
}

/* Reviews */
function drawStars(){$("#starInput").innerHTML=[1,2,3,4,5].map(i=>`<button type="button" class="${i<=rate?"on":""}" data-star="${i}" aria-label="${i} star${i>1?"s":""}">★</button>`).join("")}
function renderReviews(){const id=$("#rProvider").value;$("#reviewList").innerHTML=reviewsFor(id).map(reviewHtml).join("");drawStars()}
function submitReview(e){
  e.preventDefault();
  const name=$("#rName").value.trim(),text=$("#rText").value.trim();
  const err=name.length<2?"Enter your name.":!rate?"Select a star rating.":text.length<10?"Write at least 10 characters.":"";
  $("#rError").textContent=err;if(err)return;
  reviews.push({pid:+$("#rProvider").value,name,rating:rate,text,date:new Date().toISOString().split("T")[0]});
  save("bb_reviews",reviews);rate=0;$("#rName").value=$("#rText").value="";renderReviews();
}

/* Auth modal */
function openAuth(kind){
  const up=kind==="Sign Up";
  openModal(`<h2 style="margin-top:0">${kind}</h2><form id="authForm" novalidate>${up?'<label>Name <input id="aName"></label>':""}<label>Email <input id="aEmail" type="email"></label><label>Password <input id="aPass" type="password"></label><p class="error" id="aError"></p><button class="btn full">${kind}</button></form>`);
  $("#authForm").onsubmit=e=>{e.preventDefault();
    const err=!/^\S+@\S+\.\S+$/.test($("#aEmail").value)?"Enter a valid email.":$("#aPass").value.length<6?"Password needs at least 6 characters.":up&&$("#aName").value.trim().length<2?"Enter your name.":"";
    if(err){$("#aError").textContent=err;return}
    $("#modalBody").innerHTML=`<div class="confirm"><div class="check">✔</div><h2>${up?"Account created":"Welcome back"}!</h2><p class="muted">This is a demo – no data is stored.</p></div>`};
}

/* Events */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-page],[data-view],[data-book],[data-cat],[data-pkg],[data-pkgview],[data-auth],[data-time],[data-star],[data-cancel],[data-contact],#newBooking");if(!t)return;
  const d=t.dataset;
  if(d.page){e.preventDefault();show(d.page)}
  else if(d.view)openProfile(+d.view);
  else if(d.book)startBooking(+d.book);
  else if(d.cat){$("#fCat").value=d.cat;show("services");renderServices()}
  else if(d.pkg){const[k,i]=d.pkg.split("|");startBooking(S.find(s=>s.cat===CFG[k].cat).id,+i)}
  else if(d.pkgview){const[k,i]=d.pkgview.split("|"),p=CFG[k].pk[i];openModal(`<h2 style="margin-top:0">${p[0]}</h2><p>${p[2]}</p><p class="star" style="font-size:1.4rem">${inr(p[1])}</p><div class="modal-actions"><button class="btn" data-pkg="${d.pkgview}">${CFG[k].cta}</button></div>`)}
  else if(d.auth)openAuth(d.auth);
  else if(d.time){B.time=d.time;drawSlots();renderSummary()}
  else if(d.star){rate=+d.star;drawStars()}
  else if(d.cancel){bookings=bookings.filter(b=>b.ref!==d.cancel);save("bb_bookings",bookings);renderMine();drawSlots()}
  else if(d.contact){const s=S[+d.contact];openModal(`<h2 style="margin-top:0">Contact ${s.pro}</h2><p>Email: hello@blissbridal.example<br>Phone: +91 90000 00000</p><p class="muted">Sample contact details for the demo.</p>`)}
  else if(t.id==="newBooking")location.reload();
});
$("#burger").onclick=()=>$("#menu").classList.toggle("open");
$("#modalClose").onclick=closeModal;
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#heroSearch").onsubmit=e=>{e.preventDefault();$("#fSearch").value=$("#heroInput").value;show("services");renderServices()};
$("#searchIcon").onclick=()=>{show("services");$("#fSearch").focus()};
$("#bService").onchange=()=>{fillProviders();fillPackages();B.time="";drawSlots();renderSummary()};
$("#bProvider").onchange=()=>{fillPackages();B.time="";drawSlots();renderSummary()};
$("#bPackage").onchange=renderSummary;
$("#bDate").onchange=()=>{B.time="";drawSlots();renderSummary()};
$("#bookForm").onsubmit=submitBooking;
$("#reviewForm").onsubmit=submitReview;
$("#rProvider").onchange=renderReviews;
window.addEventListener("hashchange",()=>show(location.hash.slice(1)));

renderHome();initFilters();renderServices();
show(location.hash.slice(1)||"home");