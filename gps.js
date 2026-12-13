/* 📍 מה יש סביבי – מדריך GPS בעברית עם הקראה */
(function(){
if(window.__gpsGuide)return;window.__gpsGuide=1;

const css=`
#gpsBox *,#gpsBox *::before,#gpsBox *::after{box-sizing:border-box}
#gpsFab{position:fixed;left:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9998;width:62px;height:62px;border-radius:50%;border:3px solid #fff;
 background:linear-gradient(135deg,#ff6a3d,#ff2e88 55%,#8a2be2);color:#fff;font-size:28px;box-shadow:0 6px 18px rgba(255,46,136,.45);cursor:pointer;animation:gpsPulse 2.4s infinite}
@keyframes gpsPulse{0%,100%{box-shadow:0 6px 18px rgba(255,46,136,.45),0 0 0 0 rgba(255,46,136,.45)}50%{box-shadow:0 6px 18px rgba(255,46,136,.45),0 0 0 12px rgba(255,46,136,0)}}
#gpsBox{position:fixed;inset:0;z-index:9999;background:#fff8f0;display:none;flex-direction:column;direction:rtl;font-family:inherit}
#gpsBox.on{display:flex}
#gpsBox .gh{background:linear-gradient(135deg,#ff6a3d,#ff2e88 55%,#8a2be2);color:#fff;padding:calc(14px + env(safe-area-inset-top)) 16px 14px;display:flex;align-items:center;gap:10px}
#gpsBox .gh h2{margin:0;font-size:21px;flex:1}
#gpsBox .gh button{background:rgba(255,255,255,.25);border:0;color:#fff;font-size:20px;width:42px;height:42px;border-radius:50%;cursor:pointer}
#gpsBox .gb{flex:1;overflow:auto;padding:14px 14px 40px;-webkit-overflow-scrolling:touch}
#gpsBox .chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;align-items:center}
#gpsBox .chip{border:2px solid #ff2e88;background:#fff;color:#c2185b;border-radius:20px;padding:7px 13px;font-size:15px;font-weight:700;cursor:pointer}
#gpsBox .chip.on{background:#ff2e88;color:#fff}
#gpsBox .msg{text-align:center;padding:30px 10px;font-size:17px;color:#555;line-height:1.6}
#gpsBox .card{display:flex;gap:12px;background:#fff;border-radius:16px;padding:10px;margin-bottom:10px;box-shadow:0 3px 10px rgba(0,0,0,.08);cursor:pointer;border-right:6px solid #ffb300;align-items:center}
#gpsBox .card:nth-child(3n+2){border-right-color:#00bfa5}#gpsBox .card:nth-child(3n){border-right-color:#7c4dff}
#gpsBox .card img,#gpsBox .card .ph{width:70px;height:70px;border-radius:12px;object-fit:cover;flex:none;background:linear-gradient(135deg,#ffe0b2,#ffccbc);display:flex;align-items:center;justify-content:center;font-size:30px}
#gpsBox .card b{font-size:17px;display:block;color:#222}
#gpsBox .card small{color:#666;font-size:14px;display:block;margin-top:3px;line-height:1.4}
#gpsBox .dist{display:inline-block;background:#e8f5e9;color:#2e7d32;border-radius:10px;padding:2px 8px;font-size:13px;font-weight:700;margin-top:4px}
#gpsBox .lang{display:inline-block;background:#e3f2fd;color:#1565c0;border-radius:10px;padding:2px 8px;font-size:12px;font-weight:700;margin-right:4px}
#gpsBox .hero{width:100%;max-height:240px;object-fit:cover;border-radius:18px;margin-bottom:12px}
#gpsBox h3{font-size:24px;margin:4px 0 6px;color:#c2185b}
#gpsBox .txt{font-size:18px;line-height:1.75;color:#222;white-space:pre-wrap;background:#fff;border-radius:16px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,.06)}
#gpsBox .txt.en{direction:ltr;text-align:left}
#gpsBox .acts{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
#gpsBox .act{flex:1 1 45%;border:0;border-radius:14px;padding:13px 8px;font-size:17px;font-weight:700;color:#fff;cursor:pointer;text-align:center;text-decoration:none}
#gpsBox .a1{background:linear-gradient(135deg,#00c853,#00bfa5)}#gpsBox .a2{background:linear-gradient(135deg,#2979ff,#7c4dff)}
#gpsBox .a3{background:linear-gradient(135deg,#ffb300,#ff6a3d)}#gpsBox .a4{background:linear-gradient(135deg,#78909c,#455a64)}
#gpsBox .note{font-size:14px;color:#777;margin:8px 2px;line-height:1.5}
#gpsBox .tabs{display:flex;gap:8px;margin-bottom:12px}
#gpsBox .tab{flex:1;border:0;border-radius:14px;padding:12px 6px;font-size:17px;font-weight:800;background:#ffe0ec;color:#c2185b;cursor:pointer}
#gpsBox .tab.on{background:linear-gradient(135deg,#ff6a3d,#ff2e88);color:#fff;box-shadow:0 4px 12px rgba(255,46,136,.35)}
#gpsBox .cats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:12px}
#gpsBox .cat{border:0;border-radius:16px;padding:12px 4px;font-size:15px;font-weight:700;color:#333;cursor:pointer;line-height:1.3}
#gpsBox .cat span{display:block;font-size:30px;margin-bottom:3px}
#gpsBox .cat.on{outline:3px solid #ff2e88;transform:scale(1.04)}
#gpsBox .card .go{flex:none;background:linear-gradient(135deg,#2979ff,#7c4dff);color:#fff;border-radius:12px;padding:10px 11px;font-weight:800;font-size:15px;text-decoration:none}
#gpsBox .spin{display:inline-block;animation:gpsSp 1s linear infinite}@keyframes gpsSp{to{transform:rotate(360deg)}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const fab=document.createElement('button');fab.id='gpsFab';fab.title='מה יש סביבי?';fab.textContent='📍';
const box=document.createElement('div');box.id='gpsBox';
box.innerHTML='<div class="gh"><button id="gpsBack" style="visibility:hidden">→</button><h2 id="gpsT">📍 מה יש סביבי?</h2><button id="gpsX">✕</button></div><div class="gb" id="gpsB"></div>';
document.body.appendChild(fab);document.body.appendChild(box);
const B=box.querySelector('#gpsB'),T=box.querySelector('#gpsT'),BK=box.querySelector('#gpsBack');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let mode='wiki',svcCat=null,svcRes=[],svcFor=null,cleared=false;
let pos=null,places=[],radius=+(localStorage.getItem('gps-r')||1000),cur=null;

/* ---------- הקראה (מותאם לאייפון) ---------- */
const sy=window.speechSynthesis;let heVoice=null,queue=[],talking=false;
function pickVoice(){try{const v=(sy.getVoices()||[]);heVoice=v.find(x=>/^he|^iw/i.test(x.lang))||null;}catch(e){}}
if(sy){pickVoice();try{sy.onvoiceschanged=pickVoice;}catch(e){}}
function chunks(t){const out=[];String(t).replace(/\s+/g,' ').split(/(?<=[.!?:;])\s+/).forEach(s=>{
 while(s.length>180){let i=s.lastIndexOf(' ',180);if(i<60)i=180;out.push(s.slice(0,i));s=s.slice(i).trim();}if(s.trim())out.push(s);});return out;}
function speakNext(){if(!queue.length){talking=false;updSpeak();return;}
 const u=new SpeechSynthesisUtterance(queue.shift());u.lang='he-IL';u.rate=.95;if(heVoice)u.voice=heVoice;
 u.onend=()=>{if(talking)speakNext();};u.onerror=()=>{if(talking)speakNext();};window.__gpsU=u;sy.speak(u);}
function speak(t){if(!sy){alert('ההקראה לא זמינה בטלפון הזה');return;}
 pickVoice();const go=()=>{queue=chunks(t);talking=true;updSpeak();speakNext();};
 if(sy.speaking||sy.pending){sy.cancel();setTimeout(go,200);}else go();}
function stopSpeak(){talking=false;queue=[];try{if(sy&&(sy.speaking||sy.pending))sy.cancel();}catch(e){}updSpeak();}
function updSpeak(){const b=document.getElementById('gpsSpk');if(b)b.textContent=talking?'⏹️ עצור':'🔊 הקרא לי';}

/* ---------- עזר ---------- */
function dist(a,b,c,d){const R=6371000,r=x=>x*Math.PI/180,dl=r(c-a),dn=r(d-b);
 const h=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
const fmtD=m=>m<1000?Math.round(m/10)*10+' מטר':(m/1000).toFixed(1)+' ק"מ';
function api(lang,params){const u='https://'+lang+'.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&'+params;
 return fetch(u).then(r=>{if(!r.ok)throw 0;return r.json();});}

/* ---------- מסך ראשי ---------- */
function chipsHTML(){return '<div class="tabs"><button class="tab'+(mode==='wiki'?' on':'')+'" data-m="wiki">🏛️ אטרקציות והסבר</button>'+
 '<button class="tab'+(mode==='svc'?' on':'')+'" data-m="svc">🔎 מה צריך?</button></div><div class="chips">'+[[500,'500 מ׳'],[1000,'1 ק"מ'],[3000,'3 ק"מ'],[10000,'10 ק"מ']]
 .map(([v,l])=>'<button class="chip'+(v===radius?' on':'')+'" data-r="'+v+'">'+l+'</button>').join('')+
 '<button class="chip" id="gpsRe">🔄 רענן</button><button class="chip" id="gpsClr">🧹 נקה מסך</button></div>';}
function open(){box.classList.add('on');document.body.style.overflow='hidden';render();}
function render(){if(cleared&&mode==='wiki')return clean();if(!pos)return locate();if(mode==='svc')return svcCat?svcSearch(svcCat):svcView();if(!places.length)return search();list();}
function close(){stopSpeak();box.classList.remove('on');document.body.style.overflow='';}
function locate(){BK.style.visibility='hidden';T.textContent='📍 מה יש סביבי?';cur=null;
 B.innerHTML=chipsHTML()+'<div class="msg"><span class="spin">🛰️</span><br>מאתר את המיקום שלך…</div>';bindChips();
 if(!navigator.geolocation){B.innerHTML+='<div class="msg">הטלפון לא תומך במיקום 😕</div>';return;}
 navigator.geolocation.getCurrentPosition(p=>{pos={lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy};places=[];svcFor=null;render();},
  e=>{B.innerHTML=chipsHTML()+'<div class="msg">😕 לא הצלחתי לקבל מיקום.<br><br>'+
   (e.code===1?'צריך לאשר גישה למיקום:<br>באייפון: הגדרות ← פרטיות ← שירותי מיקום ← Safari ← "בזמן השימוש".':'בדוק שה-GPS דלוק ונסה שוב.')+
   '<br><br><button class="chip on" id="gpsTry">🔄 נסה שוב</button></div>';bindChips();
   const t=document.getElementById('gpsTry');if(t)t.onclick=locate;},
  {enableHighAccuracy:true,timeout:20000,maximumAge:60000});}
function search(){B.innerHTML=chipsHTML()+'<div class="msg"><span class="spin">🔎</span><br>מחפש אטרקציות ומקומות מעניינים…</div>';bindChips();
 const c=pos.lat+'|'+pos.lon,g='generator=geosearch&ggscoord='+encodeURIComponent(c)+'&ggsradius='+radius+'&ggslimit=40&prop=coordinates|pageimages|description&piprop=thumbnail&pithumbsize=300';
 Promise.allSettled([api('he',g),api('en',g+'|langlinks&lllang=he&lllimit=40')]).then(([he,en])=>{
  if(he.status==='rejected'&&en.status==='rejected')throw 0;
  const map=new Map();
  const add=(p,lang)=>{const co=(p.coordinates||[])[0];if(!co)return;
   const heT=lang==='he'?p.title:((p.langlinks||[])[0]||{}).title;const key=heT?'he:'+heT:'en:'+p.title;
   const old=map.get(key);const item={key,lang:heT?'he':'en',title:heT||p.title,enTitle:lang==='en'?p.title:(old&&old.enTitle),
    desc:(lang==='he'||!old)?p.description:old.desc,img:(p.thumbnail||{}).source||(old&&old.img),lat:co.lat,lon:co.lon,d:dist(pos.lat,pos.lon,co.lat,co.lon)};
   if(old&&old.desc&&lang==='en')item.desc=old.desc;map.set(key,Object.assign({},old||{},item));};
  if(he.status==='fulfilled')((he.value.query||{}).pages||[]).forEach(p=>add(p,'he'));
  if(en.status==='fulfilled')((en.value.query||{}).pages||[]).forEach(p=>add(p,'en'));
  places=[...map.values()].sort((a,b)=>a.d-b.d);list();
 }).catch(()=>{B.innerHTML=chipsHTML()+'<div class="msg">📶 אין חיבור לאינטרנט, או שוויקיפדיה לא עונה.<br>נסה שוב בעוד רגע.</div>';bindChips();});}
function list(){mode='wiki';BK.style.visibility='hidden';T.textContent='📍 מה יש סביבי?';cur=null;stopSpeak();
 let h=chipsHTML();
 if(pos&&pos.acc)h+='<div class="note">📌 המיקום שלך מדויק בטווח של כ-'+Math.round(pos.acc||0)+' מטר. נמצאו '+places.length+' מקומות.</div>';
 if(!places.length)h+='<div class="msg">לא מצאתי מקומות מוכרים בטווח הזה 🤷‍♂️<br>נסה טווח גדול יותר למעלה.</div>';
 places.forEach((p,i)=>{h+='<div class="card" data-i="'+i+'">'+(p.img?'<img loading="lazy" src="'+esc(p.img)+'" alt="">':'<div class="ph">🏛️</div>')+
  '<div style="flex:1;min-width:0"><b>'+esc(p.title)+'</b>'+(p.desc?'<small>'+esc(p.desc)+'</small>':'')+
  '<span class="dist">🚶 '+fmtD(p.d)+'</span>'+(p.lang==='en'?'<span class="lang">EN – יתורגם</span>':'')+'</div></div>';});
 B.innerHTML=h;bindChips();B.scrollTop=0;
 B.querySelectorAll('.card').forEach(c=>c.onclick=()=>detail(places[+c.dataset.i]));}
function bindChips(){B.querySelectorAll('.chip[data-r]').forEach(c=>c.onclick=()=>{radius=+c.dataset.r;try{localStorage.setItem('gps-r',radius)}catch(e){}cleared=false;places=[];svcFor=null;render();});
 B.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{mode=t.dataset.m;stopSpeak();render();});
 const re=document.getElementById('gpsRe');if(re)re.onclick=()=>{cleared=false;locate();};
 const cl=document.getElementById('gpsClr');if(cl)cl.onclick=()=>{stopSpeak();cleared=true;places=[];svcCat=null;svcRes=[];svcFor=null;render();};}
function clean(){BK.style.visibility='hidden';T.textContent='📍 מה יש סביבי?';cur=null;
 B.innerHTML=chipsHTML()+'<div class="msg">🧹 המסך נוקה.<br><br>לחיפוש חדש לפי המקום שבו אתה נמצא עכשיו, לחץ <b>🔄 רענן</b>.</div>';bindChips();B.scrollTop=0;}

/* ---------- דף מקום ---------- */
function cleanText(t){return String(t||'').replace(/\n{3,}/g,'\n\n').trim();}
function pickText(full,lang){
 // פתיחה + פרק היסטוריה (אם יש), עד ~2500 תווים
 const parts=String(full||'').split(/\n?==+\s*([^=]+?)\s*==+\n?/);let intro=parts[0]||'',hist='';
 for(let i=1;i<parts.length;i+=2){if(/היסטור|History|Etymolog|שם/i.test(parts[i])&&!hist){hist=(lang==='he'?'📜 ':'📜 ')+parts[i]+'\n'+(parts[i+1]||'');}}
 let t=cleanText(intro);if(hist)t+='\n\n'+cleanText(hist);if(t.length>2600)t=t.slice(0,2600).replace(/\s+\S*$/,'')+'…';return t;}
function detail(p){cur=p;stopSpeak();BK.style.visibility='visible';T.textContent='📖 '+p.title;
 B.innerHTML='<div class="msg"><span class="spin">📖</span><br>טוען הסבר…</div>';B.scrollTop=0;
 const lang=p.lang,title=lang==='he'?p.title:p.enTitle;
 api(lang,'action=query&prop=extracts|pageimages&explaintext=1&exsectionformat=wiki&piprop=thumbnail&pithumbsize=800&redirects=1&titles='+encodeURIComponent(title))
 .then(j=>{if(cur!==p)return;const pg=((j.query||{}).pages||[])[0]||{};const text=pickText(pg.extract,lang);
  const img=(pg.thumbnail||{}).source||p.img;p.text=text;show(p,img);})
 .catch(()=>{if(cur!==p)return;B.innerHTML='<div class="msg">📶 לא הצלחתי לטעון את ההסבר. בדוק חיבור לאינטרנט.<br><br><button class="chip on" id="gpsTry">🔄 נסה שוב</button></div>';
  document.getElementById('gpsTry').onclick=()=>detail(p);});}
function show(p,img){const isEn=p.lang==='en'&&!p.he;
 const wiki='https://'+(p.lang==='he'?'he':'en')+'.wikipedia.org/wiki/'+encodeURIComponent((p.lang==='he'?p.title:p.enTitle).replace(/ /g,'_'));
 const maps='https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lon+'&travelmode=walking';
 let h=(img?'<img class="hero" src="'+esc(img)+'" alt="">':'')+'<h3>'+esc(p.title)+'</h3>'+
  '<span class="dist">🚶 '+fmtD(p.d)+' ממך</span>'+(p.desc?'<div class="note">'+esc(p.desc)+'</div>':'')+
  '<div class="acts">'+(isEn?'<button class="act a3" id="gpsTr">🌐 תרגם לעברית</button>':'<button class="act a1" id="gpsSpk">🔊 הקרא לי</button>')+
  '<a class="act a2" href="'+maps+'" target="_blank" rel="noopener">🗺️ נווט לשם</a></div>';
 if(isEn)h+='<div class="note">🇬🇧 אין על המקום הזה ערך בוויקיפדיה העברית. לחץ "תרגם לעברית" ואז אפשר גם להקריא.</div>';
 h+='<div class="txt'+(isEn?' en':'')+'" id="gpsTxt">'+esc(isEn?p.text:(p.he||p.text)||'אין עדיין הסבר על המקום הזה.')+'</div>'+
  '<div class="acts"><a class="act a4" href="'+wiki+'" target="_blank" rel="noopener">📖 לערך המלא בוויקיפדיה</a></div>'+
  '<div class="note">המידע מוויקיפדיה'+(p.he&&p.lang==='en'?' (תורגם אוטומטית, ייתכנו טעויות קטנות)':'')+'.</div>';
 B.innerHTML=h;
 const sp=document.getElementById('gpsSpk');if(sp)sp.onclick=()=>{if(talking)stopSpeak();else speak(p.title+'. '+(p.he||p.text));};
 const tr=document.getElementById('gpsTr');if(tr)tr.onclick=()=>translate(p,img,tr);}

/* ---------- תרגום ---------- */
function gTrans(t){return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=iw&dt=t&q='+encodeURIComponent(t))
 .then(r=>{if(!r.ok)throw 0;return r.json();}).then(j=>(j[0]||[]).map(x=>x[0]).join(''));}
function mmTrans(t){return fetch('https://api.mymemory.translated.net/get?langpair=en|he&q='+encodeURIComponent(t))
 .then(r=>r.json()).then(j=>{const s=(j.responseData||{}).translatedText;if(!s||/MYMEMORY WARNING/i.test(s))throw 0;return s;});}
function pieces(t,n){const out=[];let cur='';String(t).split(/\n/).forEach(par=>{
 par.split(/(?<=[.!?])\s+/).forEach(s=>{if((cur+' '+s).length>n&&cur){out.push(cur);cur='';}cur+=(cur?' ':'')+s;});
 if(cur){out.push(cur+'\n');cur='';}});return out;}
async function translate(p,img,btn){btn.disabled=true;btn.innerHTML='<span class="spin">🌐</span> מתרגם…';
 const src=p.text;
 try{let out='';for(const s of pieces(src,1500))out+=await gTrans(s)+(s.endsWith('\n')?'\n':' ');p.he=cleanText(out);}
 catch(e){try{let out='';for(const s of pieces(src,450))out+=await mmTrans(s)+(s.endsWith('\n')?'\n':' ');p.he=cleanText(out);}
  catch(e2){btn.disabled=false;btn.textContent='🌐 תרגם לעברית';
   if(confirm('התרגום האוטומטי לא עבד כרגע. לפתוח את הטקסט ב-Google Translate?'))
    window.open('https://translate.google.com/?sl=en&tl=iw&op=translate&text='+encodeURIComponent(p.text.slice(0,4500)),'_blank');return;}}
 show(p,img);const sp=document.getElementById('gpsSpk');if(sp)sp.click();}

/* ---------- 🔎 מה צריך? (OpenStreetMap) ---------- */
const CATS=[
 ['pharm','💊','בית מרקחת','#ffcdd2','nwr["amenity"="pharmacy"]','pharmacy'],
 ['food','🍜','מסעדות','#ffe0b2','nwr["amenity"~"^(restaurant|fast_food|food_court)$"]','restaurants'],
 ['cafe','☕','בתי קפה','#d7ccc8','nwr["amenity"="cafe"]','cafe'],
 ['fun','🍹','בילוי וברים','#e1bee7','nwr["amenity"~"^(bar|pub|nightclub|theatre|cinema)$"]','nightlife'],
 ['sight','📸','אטרקציות','#bbdefb','nwr["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|theme_park)$"];nwr["historic"]["name"]','tourist attractions'],
 ['market','🛍️','שווקים וקניות','#c8e6c9','nwr["amenity"="marketplace"];nwr["shop"~"^(mall|department_store)$"]','market'],
 ['super','🛒','סופר ומכולת','#dcedc8','nwr["shop"~"^(supermarket|convenience)$"]','supermarket'],
 ['atm','🏧','כספומט','#fff9c4','nwr["amenity"="atm"];nwr["amenity"="bank"]["atm"="yes"]','ATM'],
 ['money','💱','המרת כסף','#ffecb3','nwr["amenity"="bureau_de_change"]','currency exchange'],
 ['hosp','🏥','בית חולים ורופא','#f8bbd0','nwr["amenity"~"^(hospital|clinic|doctors)$"]','hospital'],
 ['spa','💆','עיסוי וספא','#f3e5f5','nwr["shop"="massage"];nwr["leisure"="sauna"];nwr["amenity"="spa"]','massage'],
 ['wc','🚻','שירותים','#b2ebf2','nwr["amenity"="toilets"]','public toilet']];
const ICON={pharmacy:'💊',restaurant:'🍽️',fast_food:'🍔',food_court:'🍜',cafe:'☕',bar:'🍸',pub:'🍺',nightclub:'🪩',theatre:'🎭',cinema:'🎬',
 museum:'🏛️',viewpoint:'🌄',gallery:'🖼️',zoo:'🦁',theme_park:'🎢',attraction:'📸',marketplace:'🛍️',mall:'🏬',department_store:'🏬',
 supermarket:'🛒',convenience:'🏪',atm:'🏧',bank:'🏦',bureau_de_change:'💱',hospital:'🏥',clinic:'🩺',doctors:'👨‍⚕️',massage:'💆',toilets:'🚻'};
const KIND={pharmacy:'בית מרקחת',restaurant:'מסעדה',fast_food:'אוכל מהיר',food_court:'מתחם אוכל',cafe:'בית קפה',bar:'בר',pub:'פאב',nightclub:'מועדון',
 theatre:'תיאטרון',cinema:'קולנוע',museum:'מוזיאון',viewpoint:'תצפית',gallery:'גלריה',zoo:'גן חיות',theme_park:'פארק שעשועים',attraction:'אטרקציה',
 marketplace:'שוק',mall:'קניון',department_store:'כלבו',supermarket:'סופרמרקט',convenience:'מכולת',atm:'כספומט',bank:'בנק',bureau_de_change:'המרת כסף',
 hospital:'בית חולים',clinic:'מרפאה',doctors:'רופא',massage:'עיסוי',toilets:'שירותים',sauna:'סאונה',spa:'ספא'};
const CUIS={vietnamese:'וייטנאמי',noodle:'נודלס',pho:'פו',asian:'אסייתי',chinese:'סיני',japanese:'יפני',sushi:'סושי',korean:'קוריאני',thai:'תאילנדי',
 indian:'הודי',italian:'איטלקי',pizza:'פיצה',burger:'המבורגרים',french:'צרפתי',vegetarian:'צמחוני',vegan:'טבעוני',seafood:'פירות ים',coffee_shop:'קפה',
 international:'בינלאומי',barbecue:'ברביקיו',chicken:'עוף',ice_cream:'גלידה',bubble_tea:'בועות תה',kosher:'כשר',israeli:'ישראלי',middle_eastern:'מזרח תיכוני'};
const navUrl=(lat,lon)=>'https://www.google.com/maps/dir/?api=1&destination='+lat+','+lon+'&travelmode=walking';
function svcView(){mode='svc';BK.style.visibility='hidden';T.textContent='🔎 מה צריך?';cur=null;stopSpeak();
 let h=chipsHTML()+'<div class="cats">'+CATS.map(c=>'<button class="cat'+(svcCat===c[0]?' on':'')+'" data-c="'+c[0]+'" style="background:'+c[3]+'"><span>'+c[1]+'</span>'+c[2]+'</button>').join('')+'</div>';
 if(!svcCat)h+='<div class="note">👆 בחר מה אתה מחפש, ואני אמצא את הכי קרובים אליך ואנווט אותך לשם.</div>';
 else{const c=CATS.find(x=>x[0]===svcCat);
  h+='<div class="note">'+c[1]+' נמצאו '+svcRes.length+' מקומות של "'+c[2]+'", מהקרוב לרחוק.</div>';
  if(!svcRes.length)h+='<div class="msg">לא מצאתי במפה בטווח הזה 🤷‍♂️<br>נסה טווח גדול יותר, או חפש בגוגל מפות:</div>';
  svcRes.forEach(r=>{const k=r.kind;h+='<div class="card" style="cursor:default"><div class="ph">'+(ICON[k]||c[1])+'</div><div style="flex:1;min-width:0"><b>'+esc(r.name)+'</b>'+
   (r.alt?'<small>'+esc(r.alt)+'</small>':'')+'<small>'+esc([KIND[k],r.cuisine,r.hours?'🕒 '+r.hours:''].filter(Boolean).join(' · '))+'</small>'+
   '<span class="dist">🚶 '+fmtD(r.d)+'</span>'+(r.phone?' <a class="lang" href="tel:'+esc(r.phone.replace(/[^+\d]/g,''))+'">📞 חייג</a>':'')+
   '</div><a class="go" href="'+navUrl(r.lat,r.lon)+'" target="_blank" rel="noopener">🧭<br>נווט</a></div>';});
  h+='<div class="acts"><a class="act a3" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c[5]+' near me')+'" target="_blank" rel="noopener">🔍 עוד בגוגל מפות (עם דירוגים)</a></div>'+
   '<div class="note">המידע ממפת OpenStreetMap. שעות פתיחה לא תמיד מעודכנות, כדאי לבדוק בגוגל מפות.</div>';}
 B.innerHTML=h;bindChips();if(svcCat){const n=B.querySelector('.cats+.note');if(n)setTimeout(()=>n.scrollIntoView({behavior:'smooth',block:'start'}),50);}B.querySelectorAll('.cat').forEach(b=>b.onclick=()=>svcSearch(b.dataset.c));}
function overpass(q){const body='data='+encodeURIComponent(q);
 const one=u=>fetch(u,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body}).then(r=>{if(!r.ok)throw 0;return r.json();});
 return one('https://overpass-api.de/api/interpreter').catch(()=>one('https://overpass.kumi.systems/api/interpreter'));}
function svcSearch(id){mode='svc';svcCat=id;cleared=false;const c=CATS.find(x=>x[0]===id);
 if(svcFor===id+'|'+radius+'|'+pos.lat+','+pos.lon)return svcView();
 B.innerHTML=chipsHTML()+'<div class="msg"><span class="spin">'+c[1]+'</span><br>מחפש '+c[2]+' קרובים…</div>';bindChips();
 const r=Math.min(radius,5000),a='(around:'+r+','+pos.lat+','+pos.lon+')';
 const q='[out:json][timeout:25];('+c[4].split(';').map(x=>x+a+';').join('')+');out center 80;';
 overpass(q).then(j=>{if(svcCat!==id)return;const seen=new Set();
  svcRes=(j.elements||[]).map(e=>{const t=e.tags||{},lat=e.lat||(e.center||{}).lat,lon=e.lon||(e.center||{}).lon;if(lat==null)return null;
   const kind=t.amenity||t.tourism||t.shop||t.leisure||(t.historic?'attraction':'');
   const name=t['name:he']||t['name:en']||t.name||t.brand||KIND[kind]||'ללא שם';const alt=(t.name&&t.name!==name)?t.name:'';
   const cu=(t.cuisine||'').split(';').map(x=>CUIS[x.trim()]||'').filter(Boolean).join(', ');
   return {name,alt,kind,cuisine:cu,hours:t.opening_hours==='24/7'?'פתוח 24 שעות':(t.opening_hours||''),phone:t.phone||t['contact:phone']||'',lat,lon,d:dist(pos.lat,pos.lon,lat,lon)};})
   .filter(x=>x&&!seen.has(x.name+Math.round(x.lat*1e4))&&seen.add(x.name+Math.round(x.lat*1e4))).sort((a,b)=>a.d-b.d).slice(0,40);
  svcFor=id+'|'+radius+'|'+pos.lat+','+pos.lon;svcView();})
 .catch(()=>{if(svcCat!==id)return;svcRes=[];svcFor=null;
  B.innerHTML=chipsHTML()+'<div class="msg">📶 המפה לא ענתה כרגע.<br><br><a class="act a3" style="display:block" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c[5]+' near me')+'" target="_blank" rel="noopener">🔍 חפש '+c[2]+' בגוגל מפות</a></div>';bindChips();});}

fab.onclick=open;box.querySelector('#gpsX').onclick=close;BK.onclick=()=>{if(mode==='svc')svcView();else list();};
})();
/* טוען גם את הכלים לטיול (✨) */
(function(){if(document.querySelector('script[src*="tools.js"]'))return;var s=document.createElement('script');s.src='tools.js';document.body.appendChild(s);})();
