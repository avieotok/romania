/* ✨ כלים לטיול: מתרגם מדבר, יומן "הייתי כאן", "אני פה", מחירים ומיקוח, חלוקת הוצאות */
(function(){
if(window.__tlTools)return;window.__tlTools=1;

/* ================= עיצוב ================= */
const css=`
#tlBox *,#tlBox *::before,#tlBox *::after{box-sizing:border-box}
#tlFab{position:fixed;left:14px;bottom:calc(156px + env(safe-area-inset-bottom));z-index:9998;width:62px;height:62px;border-radius:50%;border:3px solid #fff;
 background:linear-gradient(135deg,#00c6ff,#0072ff 50%,#7c4dff);color:#fff;font-size:28px;box-shadow:0 6px 18px rgba(0,114,255,.45);cursor:pointer}
#tlBox{position:fixed;inset:0;z-index:9999;background:#f4f8ff;display:none;flex-direction:column;direction:rtl;font-family:inherit;color:#1b2440}
#tlBox.on{display:flex}
#tlBox .gh{background:linear-gradient(135deg,#00c6ff,#0072ff 55%,#7c4dff);color:#fff;padding:calc(14px + env(safe-area-inset-top)) 16px 14px;display:flex;align-items:center;gap:10px}
#tlBox .gh h2{margin:0;font-size:21px;flex:1}
#tlBox .gh button{background:rgba(255,255,255,.25);border:0;color:#fff;font-size:20px;width:42px;height:42px;border-radius:50%;cursor:pointer}
#tlBox .gb{flex:1;overflow:auto;padding:14px 14px 60px;-webkit-overflow-scrolling:touch}
#tlBox .tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#tlBox .tile{border:0;border-radius:22px;padding:18px 10px;color:#fff;font-size:18px;font-weight:800;cursor:pointer;line-height:1.3;box-shadow:0 6px 16px rgba(0,0,0,.12);text-align:center}
#tlBox .tile span{display:block;font-size:42px;margin-bottom:6px}
#tlBox .tile small{display:block;font-size:13px;font-weight:600;opacity:.92;margin-top:3px}
#tlBox .k1{background:linear-gradient(135deg,#ff6a3d,#ff2e88)}#tlBox .k2{background:linear-gradient(135deg,#00b09b,#00c6ff)}
#tlBox .k3{background:linear-gradient(135deg,#25d366,#0a9f5a)}#tlBox .k4{background:linear-gradient(135deg,#ffb300,#ff6a3d)}
#tlBox .k5{background:linear-gradient(135deg,#7c4dff,#c51162)}#tlBox .k6{background:linear-gradient(135deg,#ff4e8a,#8a2be2)}
#tlBox .card{background:#fff;border-radius:18px;padding:14px;box-shadow:0 3px 12px rgba(0,40,120,.08);margin-bottom:12px}
#tlBox h3{margin:0 0 8px;font-size:18px}
#tlBox .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#tlBox .in{width:100%;font:inherit;font-size:17px;padding:11px 12px;border:2px solid #d6e2f5;border-radius:14px;background:#fff;color:#1b2440;min-height:50px}
#tlBox textarea.in{min-height:80px;resize:vertical}
#tlBox select.in{width:auto}
#tlBox .b{border:0;border-radius:16px;min-height:54px;padding:0 16px;font:inherit;font-weight:800;font-size:17px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0072ff,#7c4dff)}
#tlBox .b.w{width:100%}#tlBox .b.g{background:linear-gradient(135deg,#25d366,#0a9f5a)}#tlBox .b.o{background:linear-gradient(135deg,#ffb300,#ff6a3d)}
#tlBox .b.p{background:linear-gradient(135deg,#ff6a3d,#ff2e88)}#tlBox .b.s{background:#eef3fb;color:#1b2440}
#tlBox .b:disabled{opacity:.55}
#tlBox .mic{flex:1;min-height:96px;border-radius:22px;font-size:19px;line-height:1.3}
#tlBox .mic span{display:block;font-size:34px}
#tlBox .mic.rec{animation:tlRec 1s infinite}@keyframes tlRec{50%{transform:scale(.96);filter:brightness(1.2)}}
#tlBox .out{font-size:26px;font-weight:800;line-height:1.4;background:linear-gradient(135deg,#fff8e1,#ffe0ec);border-radius:18px;padding:16px;margin-top:10px;cursor:pointer}
#tlBox .out small{display:block;font-size:14px;font-weight:600;color:#666;margin-top:6px}
#tlBox .note{font-size:14px;color:#6b7590;margin:6px 2px;line-height:1.5}
#tlBox .chip{border:2px solid #0072ff;background:#fff;color:#0057c8;border-radius:20px;padding:7px 13px;font:inherit;font-size:15px;font-weight:700;cursor:pointer}
#tlBox .chip.on{background:#0072ff;color:#fff}
#tlBox .chips{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}
#tlBox .ent{display:flex;gap:10px;background:#fff;border-radius:16px;padding:10px;margin-bottom:10px;box-shadow:0 2px 8px rgba(0,0,0,.06);border-right:6px solid #00c6ff}
#tlBox .ent img{width:86px;height:86px;border-radius:12px;object-fit:cover;flex:none}
#tlBox .ent b{display:block;font-size:16px}
#tlBox .ent small{display:block;color:#6b7590;font-size:13px}
#tlBox .ent p{margin:4px 0 0;font-size:15px;white-space:pre-wrap}
#tlBox .num{flex:none;width:30px;height:30px;border-radius:50%;background:#0072ff;color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}
#tlBox .x{flex:none;width:38px;height:38px;border:0;border-radius:10px;background:#f1f4fa;color:#8a93a8;font-weight:800;cursor:pointer}
#tlBox .x.armed{background:#e53935;color:#fff;width:auto;padding:0 10px}
#tlBox #tlMap{height:320px;border-radius:18px;margin-bottom:12px;overflow:hidden;background:#dbe9ee}
#tlBox .day{font-size:17px;font-weight:800;color:#0057c8;margin:14px 2px 8px}
#tlBox .pr{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid #eef2f8;cursor:pointer}
#tlBox .pr:last-child{border:0}
#tlBox .pr .ic{font-size:26px}
#tlBox .pr .t{flex:1}
#tlBox .pr .t small{display:block;color:#6b7590;font-size:13px}
#tlBox .pr .v{direction:ltr;font-weight:800;color:#0a9f5a;white-space:nowrap;text-align:left}
#tlBox .pr .v small{display:block;color:#6b7590;font-weight:600;font-size:12px}
#tlBox .pr.on{background:#eef6ff;border-radius:12px}
#tlBox .verd{border-radius:18px;padding:16px;margin-top:10px;font-size:20px;font-weight:800;text-align:center;line-height:1.45}
#tlBox .verd small{display:block;font-size:15px;font-weight:600;margin-top:4px}
#tlBox .ok{background:#e0f7ea;color:#0a7a45}#tlBox .mid{background:#fff4d6;color:#7a5a00}#tlBox .bad{background:#ffe1e1;color:#c62828}
#tlBox .bigoffer{font-size:44px;direction:ltr;display:block;margin:6px 0}
#tlBox .ppl{display:flex;gap:6px;flex-wrap:wrap}
#tlBox .ppl span{background:#eef3fb;border-radius:999px;padding:6px 12px;font-weight:700;display:inline-flex;align-items:center;gap:6px}
#tlBox .ppl span button{border:0;background:none;color:#c62828;font-weight:800;cursor:pointer;font-size:16px;padding:0}
#tlBox .bal{display:flex;justify-content:space-between;padding:8px 4px;border-bottom:1px solid #eef2f8;font-weight:700}
#tlBox .bal b{direction:ltr}
#tlBox .mc{display:flex;flex-wrap:wrap;gap:5px;direction:ltr;justify-content:flex-start;margin-top:6px}
#tlBox .mc i{font-style:normal;font-weight:800;font-size:14px;border-radius:999px;padding:3px 9px;white-space:nowrap}
#tlBox .mc .c0{background:#e0f7ea;color:#0a7a45}#tlBox .mc .c1{background:#ffe8d6;color:#b4500a}#tlBox .mc .c2{background:#e3ecff;color:#1a4fc4}#tlBox .mc .c3{background:#f1e6ff;color:#6a1fc4}
#tlBox .bal{flex-wrap:wrap}
#tlSheet{position:fixed;inset:0;z-index:10002;display:none;direction:rtl}
#tlSheet.on{display:block}
#tlSheet .sbg{position:absolute;inset:0;background:rgba(10,20,50,.45)}
#tlSheet .sbx{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fff;color:#1b2440;border-radius:24px 24px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.2);animation:tlUp .25s ease}
@keyframes tlUp{from{transform:translateY(40px);opacity:.5}}
#tlSheet h3{margin:0 0 6px;font-size:19px}
#tlSheet *{box-sizing:border-box}
#tlBox .ppl span.me{background:linear-gradient(135deg,#fff3c4,#ffe0ec);outline:2px solid #ffb300}
#tlBox .plus{color:#0a9f5a}#tlBox .minus{color:#c62828}
#tlBox .pay{background:linear-gradient(135deg,#fff8e1,#e0f7ea);border-radius:14px;padding:12px;margin-top:8px;font-size:17px;font-weight:800}
#tlBox .cb{display:inline-flex;align-items:center;gap:6px;background:#eef3fb;border-radius:999px;padding:6px 12px;font-weight:700;cursor:pointer}
#tlBox .cb input{width:20px;height:20px}
#tlBox .spin{display:inline-block;animation:tlSp 1s linear infinite}@keyframes tlSp{to{transform:rotate(360deg)}}
#tlSheet .in{width:100%;font:inherit;font-size:17px;padding:11px 12px;border:2px solid #d6e2f5;border-radius:14px;background:#fff;color:#1b2440;min-height:50px}
#tlSheet select.in{width:auto}#tlSheet .row{display:flex;gap:8px;align-items:center}
#tlSheet .b{border:0;border-radius:16px;min-height:54px;padding:0 16px;font:inherit;font-weight:800;font-size:17px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0072ff,#7c4dff)}
#tlSheet .b.w{width:100%}#tlSheet .b.g{background:linear-gradient(135deg,#25d366,#0a9f5a)}#tlSheet .b.o{background:linear-gradient(135deg,#ffb300,#ff6a3d)}#tlSheet .b.s{background:#eef3fb;color:#1b2440}
#tlSheet .chip{border:2px solid #0072ff;background:#fff;color:#0057c8;border-radius:20px;padding:7px 13px;font:inherit;font-size:15px;font-weight:700;cursor:pointer}
#tlSheet .chip.on{background:#0072ff;color:#fff}#tlSheet .chips{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}
#tlSheet .note{font-size:14px;color:#6b7590;margin:6px 2px;line-height:1.5}
#tlSheet .pay{border-radius:14px;padding:12px;margin-top:8px;font-size:17px;font-weight:800}
#tlSheet .cb{display:inline-flex;align-items:center;gap:6px;background:#eef3fb;border-radius:999px;padding:8px 12px;font-weight:700;cursor:pointer}#tlSheet .cb input{width:20px;height:20px}
#tlSheet .mc,#tlBox .mc{display:flex;flex-wrap:wrap;gap:5px;direction:ltr;justify-content:flex-start;margin-top:6px}
#tlSheet .mc i{font-style:normal;font-weight:800;font-size:14px;border-radius:999px;padding:3px 9px;white-space:nowrap}
#tlSheet .mc .c0{background:#e0f7ea;color:#0a7a45}#tlSheet .mc .c1{background:#ffe8d6;color:#b4500a}#tlSheet .mc .c2{background:#e3ecff;color:#1a4fc4}#tlSheet .mc .c3{background:#f1e6ff;color:#6a1fc4}
#tlShow{position:fixed;inset:0;z-index:10000;background:#fff;color:#000;display:none;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;gap:20px;direction:ltr}
#tlShow.on{display:flex}
#tlShow .st{font-size:clamp(34px,10vw,60px);font-weight:800;line-height:1.25}
#tlShow small{font-size:18px;color:#555;direction:rtl}
#tlShow button{min-height:56px;padding:0 30px;border-radius:16px;border:0;background:#0d1b3a;color:#fff;font-size:19px;font-weight:700}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const fab=document.createElement('button');fab.id='tlFab';fab.title='כלים לטיול';fab.textContent='✨';
const box=document.createElement('div');box.id='tlBox';
box.innerHTML='<div class="gh"><button id="tlBack" style="visibility:hidden">→</button><h2 id="tlT">✨ כלים לטיול</h2><button id="tlX">✕</button></div><div class="gb" id="tlB"></div>';
const show=document.createElement('div');show.id='tlShow';
show.innerHTML='<div class="st" id="tlShowT"></div><small id="tlShowS"></small><button id="tlShowX">סגור</button>';
document.body.appendChild(fab);document.body.appendChild(box);document.body.appendChild(show);
const B=box.querySelector('#tlB'),T=box.querySelector('#tlT'),BK=box.querySelector('#tlBack');
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* startup fixes may reload once – never in a loop */
function bootReload(){try{const n=+(sessionStorage.getItem('tl-rl-boot')||0);if(n>=1)return;sessionStorage.setItem('tl-rl-boot',n+1);}catch(e){return;}location.reload();}
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
function toast(m){let t=$('tlToast');if(!t){t=document.createElement('div');t.id='tlToast';
 t.style.cssText='position:fixed;left:50%;bottom:calc(30px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:10001;background:#1b2440;color:#fff;padding:12px 18px;border-radius:14px;font-weight:700;font-size:16px;max-width:90%;text-align:center;direction:rtl;box-shadow:0 6px 18px rgba(0,0,0,.25)';document.body.appendChild(t);}
 t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',2600);}
/* לחיצה כפולה למחיקה */
function arm(btn,fn){if(btn.dataset.armed==='1'){fn();return;}btn.dataset.armed='1';btn.classList.add('armed');btn.textContent='מחק?';
 setTimeout(()=>{if(btn.isConnected){btn.dataset.armed='';btn.classList.remove('armed');btn.textContent='✕';}},3000);}

/* ================= עזרים משותפים ================= */
function rates(){const l=LS.get('tr-live',null),m=LS.get('tr-manual',{})||{};const r=Object.assign({},(l&&l.rates)||{},m);
 return {USD:1,ILS:r.ILS||3.65,VND:r.VND||26300,EUR:r.EUR||.92,THB:r.THB||33,KHR:r.KHR||4050,LAK:r.LAK||21800};}
const toILS=(a,c)=>{const r=rates();return a/(r[c]||1)*r.ILS;};
const fmt=(n,d=0)=>Number(n||0).toLocaleString('he-IL',{maximumFractionDigits:d});
const fmtILS=n=>'₪'+fmt(n,n<100?1:0);
function where(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no(0);
 navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lon:p.coords.longitude}),no,{enableHighAccuracy:true,timeout:20000,maximumAge:30000});});}
function placeName(lat,lon){return fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=he,en&lat='+lat+'&lon='+lon)
 .then(r=>r.json()).then(j=>{const a=j.address||{};const n=j.name||a.tourism||a.amenity||a.attraction||a.road||'';
  const area=a.suburb||a.quarter||a.neighbourhood||a.city_district||'';const city=a.city||a.town||a.village||'';
  return [n,area,city].filter((x,i,arr)=>x&&arr.indexOf(x)===i).slice(0,3).join(', ')||(j.display_name||'').split(',').slice(0,2).join(',');})
 .catch(()=>'');}
const mapsLink=(lat,lon)=>'https://maps.google.com/?q='+lat.toFixed(6)+','+lon.toFixed(6);
function gTrans(t,sl,tl){return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl='+sl+'&tl='+tl+'&q='+encodeURIComponent(t))
 .then(r=>{if(!r.ok)throw 0;return r.json();}).then(j=>(j[0]||[]).map(x=>x[0]).join(''));}
function mmTrans(t,sl,tl){const m={iw:'he'};return fetch('https://api.mymemory.translated.net/get?langpair='+(m[sl]||sl)+'|'+(m[tl]||tl)+'&q='+encodeURIComponent(t))
 .then(r=>r.json()).then(j=>{const s=(j.responseData||{}).translatedText;if(!s||/MYMEMORY WARNING/i.test(s))throw 0;return s;});}
const translate=(t,sl,tl)=>gTrans(t,sl,tl).catch(()=>mmTrans(t,sl,tl));

/* הקראה (מותאם לאייפון) */
const sy=window.speechSynthesis;
function say(text,lang){if(!sy){toast('אין הקראה בטלפון הזה');return;}
 const go=()=>{const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=lang.startsWith('he')?.95:.85;
  const v=(sy.getVoices()||[]).find(x=>x.lang&&x.lang.replace('_','-').toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));if(v)u.voice=v;
  window.__tlU=u;sy.speak(u);};
 if(sy.speaking||sy.pending){sy.cancel();setTimeout(go,200);}else go();}
if(sy){try{sy.getVoices();sy.onvoiceschanged=()=>sy.getVoices();}catch(e){}}
function bigShow(text,sub){$('tlShowT').textContent=text;$('tlShowS').textContent=sub||'';show.classList.add('on');}
show.querySelector('#tlShowX').onclick=()=>show.classList.remove('on');

/* ================= ניווט בין מסכים ================= */
let screen='home';
function go(s){screen=s;BK.style.visibility=s==='home'?'hidden':'visible';B.scrollTop=0;
 ({home,tr:trView,jr:jrView,here:hereView,price:priceView,split:splitView})[s]();}
function home(){T.textContent='✨ כלים לטיול';
 B.innerHTML='<div class="tiles">'+
 '<button class="tile k1" data-g="tr"><span>🎤</span>מתרגם מדבר<small>עברית ⇄ וייטנאמית</small></button>'+
 '<button class="tile k2" data-g="jr"><span>📸</span>יומן "הייתי כאן"<small>תמונות + מפת המסלול</small></button>'+
 '<button class="tile k3" data-g="here"><span>💬</span>"אני פה"<small>מיקום בוואטסאפ למשפחה</small></button>'+
 '<button class="tile k4" data-g="price"><span>🤝</span>מחירים ומיקוח<small>האם המחיר הוגן?</small></button>'+
 '<button class="tile k5" data-g="split" style="grid-column:1/-1"><span>👥</span>חלוקת הוצאות עם חברים<small>מי שילם, ומי חייב למי</small></button>'+
 '</div>';
 B.querySelectorAll('.tile').forEach(t=>t.onclick=()=>go(t.dataset.g));}
function openBox(){box.classList.add('on');document.body.style.overflow='hidden';go('home');}
function closeBox(){stopRec();box.classList.remove('on');document.body.style.overflow='';}
fab.onclick=openBox;

{const ro=LS.get('tl-reopen',null);if(ro){try{localStorage.removeItem('tl-reopen');}catch(e){}setTimeout(()=>{openBox();go(ro.v||'home');if(ro.m)toast(ro.m);},400);}}box.querySelector('#tlX').onclick=closeBox;BK.onclick=()=>{stopRec();go('home');};

/* ================= 1. 🎤 מתרגם מדבר ================= */
const LANGS={vi:['🇻🇳','וייטנאמית','vi-VN'],en:['🇬🇧','אנגלית','en-US'],th:['🇹🇭','תאילנדית','th-TH'],km:['🇰🇭','חמרית (קמבודיה)','km-KH'],
 lo:['🇱🇦','לאית','lo-LA'],zh:['🇨🇳','סינית','zh-CN'],ro:['🇷🇴','רומנית','ro-RO'],es:['🇪🇸','ספרדית','es-ES'],fr:['🇫🇷','צרפתית','fr-FR'],it:['🇮🇹','איטלקית','it-IT'],de:['🇩🇪','גרמנית','de-DE'],el:['🇬🇷','יוונית','el-GR'],ja:['🇯🇵','יפנית','ja-JP']};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
function stopRec(){try{rec&&rec.abort();}catch(e){}rec=null;}
function trView(){T.textContent='🎤 מתרגם מדבר';const L=LS.get('tl-lang','vi'),l=LANGS[L];
 B.innerHTML='<div class="card"><div class="row" style="justify-content:space-between"><b>שפה:</b><select class="in" id="trL">'+
  Object.keys(LANGS).map(k=>'<option value="'+k+'"'+(k===L?' selected':'')+'>'+LANGS[k][0]+' '+LANGS[k][1]+'</option>').join('')+'</select></div></div>'+
 '<div class="row" style="flex-wrap:nowrap"><button class="b p mic" id="trMe"><span>🇮🇱</span>אני מדבר<br>בעברית</button>'+
 '<button class="b mic" id="trThem"><span>'+l[0]+'</span>הם מדברים<br>'+l[1]+'</button></div>'+
 '<div id="trOut"></div>'+
 '<div class="card" style="margin-top:12px"><h3>⌨️ או להקליד בעברית</h3><textarea class="in" id="trTxt" placeholder="למשל: כמה זה עולה? בלי חריף בבקשה"></textarea>'+
 '<button class="b w o" id="trGo" style="margin-top:8px">🌐 תרגם ותקריא</button></div>'+
 '<div class="note">💡 לחיצה על התרגום מציגה אותו <b>בגדול על כל המסך</b>, כדי להראות למוכר או לנהג.<br>'+
 (SR?'בפעם הראשונה הטלפון יבקש אישור למיקרופון.':'⚠️ בטלפון הזה אין זיהוי דיבור. אפשר להקליד, והתרגום וההקראה יעבדו. באייפון זה עובד ב-Safari.')+'</div>';
 $('trL').onchange=e=>{LS.set('tl-lang',e.target.value);trView();};
 $('trMe').onclick=()=>listen('iw','he-IL',L,$('trMe'));
 $('trThem').onclick=()=>listen(L,l[2],'iw',$('trThem'));
 $('trGo').onclick=()=>{const t=$('trTxt').value.trim();if(t)doTr(t,'iw',L);};}
function listen(sl,srLang,tl,btn){if(!SR){toast('אין זיהוי דיבור – הקלד למטה');$('trTxt').focus();return;}
 if(rec){stopRec();btn.classList.remove('rec');return;}
 rec=new SR();rec.lang=srLang;rec.interimResults=false;rec.maxAlternatives=1;
 const lab=btn.innerHTML;btn.classList.add('rec');btn.innerHTML='<span>🔴</span>מקשיב…<br>דבר עכשיו';
 rec.onresult=e=>{const t=e.results[0][0].transcript;doTr(t,sl,tl);};
 rec.onerror=e=>{toast(e.error==='not-allowed'?'צריך לאשר גישה למיקרופון':'לא שמעתי, נסה שוב');};
 rec.onend=()=>{rec=null;btn.classList.remove('rec');btn.innerHTML=lab;};
 try{rec.start();}catch(e){rec=null;btn.classList.remove('rec');btn.innerHTML=lab;toast('הזיהוי לא התחיל, נסה שוב');}}
function doTr(text,sl,tl){const o=$('trOut');if(!o)return;
 o.innerHTML='<div class="out"><span class="spin">🌐</span> מתרגם…<small>'+esc(text)+'</small></div>';
 translate(text,sl,tl).then(res=>{const toHe=tl==='iw',lang=toHe?'he-IL':LANGS[tl][2];
  o.innerHTML='<div class="out" id="trRes" style="direction:'+(toHe?'rtl':'ltr')+'">'+esc(res)+'<small style="direction:rtl">'+(toHe?'הם אמרו: ':'אמרת: ')+esc(text)+'</small></div>'+
   '<div class="row" style="margin-top:8px"><button class="b g" id="trSay" style="flex:1">🔊 הקרא שוב</button><button class="b s" id="trBig" style="flex:1">🔍 הצג בגדול</button></div>';
  say(res,lang);$('trSay').onclick=()=>say(res,lang);
  const big=()=>bigShow(res,toHe?'':'👆 תראה למוכר / לנהג');$('trBig').onclick=big;$('trRes').onclick=big;
  const h=LS.get('tl-trh',[]);h.unshift({a:text,b:res,t:Date.now()});LS.set('tl-trh',h.slice(0,30));})
 .catch(()=>{o.innerHTML='<div class="out">📶 אין חיבור לאינטרנט – התרגום צריך אינטרנט.</div>';});}

/* ================= 2. 📸 יומן "הייתי כאן" ================= */
let dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise((ok,no)=>{const r=indexedDB.open('tl-journal',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('e',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});return dbp;}
function dbAll(){return db().then(d=>new Promise(ok=>{const q=d.transaction('e').objectStore('e').getAll();q.onsuccess=()=>ok((q.result||[]).sort((a,b)=>a.t-b.t));q.onerror=()=>ok([]);}));}
function dbPut(x){return db().then(d=>new Promise((ok,no)=>{const tx=d.transaction('e','readwrite');tx.objectStore('e').put(x);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);}));}
function dbDel(id){return db().then(d=>new Promise(ok=>{const tx=d.transaction('e','readwrite');tx.objectStore('e').delete(id);tx.oncomplete=ok;}));}
function shrink(file){return new Promise((ok,no)=>{const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{const m=1100,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.72));};
 img.onerror=()=>{URL.revokeObjectURL(u);no(0);};img.src=u;});}
async function addEntry(note,photo,quiet){let p;try{p=await where();}catch(e){p=null;}
 const place=p?await placeName(p.lat,p.lon):'';
 const e={id:Date.now()+'-'+Math.random().toString(36).slice(2,6),t:Date.now(),lat:p&&p.lat,lon:p&&p.lon,place,note:note||'',photo:photo||''};
 await dbPut(e);if(!quiet)toast(p?'✅ נשמר ביומן'+(place?': '+place:''):'✅ נשמר ביומן (בלי מיקום)');return e;}
const dayKey=t=>new Date(t).toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'numeric'});
const tm=t=>new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
let jrDay='all';
async function jrView(){T.textContent='📸 יומן הטיול';
 B.innerHTML='<div class="card"><h3>📍 הייתי כאן!</h3><textarea class="in" id="jrN" placeholder="מה עשינו פה? (לא חובה) – למשל: הפו הכי טעים בהאנוי 🍜"></textarea>'+
  '<input type="file" id="jrF" accept="image/*" hidden>'+
  '<div class="row" style="margin-top:8px;flex-wrap:nowrap"><button class="b s" id="jrP" style="flex:1">📷 הוסף תמונה</button><button class="b p" id="jrS" style="flex:1.4">📍 שמור את המקום</button></div>'+
  '<div id="jrPrev"></div><div class="note">המיקום, השעה ושם המקום נשמרים לבד. התמונות נשמרות רק בטלפון הזה.</div></div>'+
  '<div id="jrList"><div class="note">טוען…</div></div>';
 let photo='';
 $('jrP').onclick=()=>$('jrF').click();
 $('jrF').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{photo=await shrink(f);$('jrPrev').innerHTML='<img src="'+photo+'" style="width:100%;max-height:220px;object-fit:cover;border-radius:14px;margin-top:8px">';}catch(x){toast('לא הצלחתי לטעון את התמונה');}};
 $('jrS').onclick=async()=>{const b=$('jrS');b.disabled=true;b.innerHTML='<span class="spin">🛰️</span> שומר…';
  try{await addEntry($('jrN').value.trim(),photo);}catch(x){toast('לא הצלחתי לשמור');}jrView();};
 jrList();}
async function jrList(){const all=await dbAll();const el=$('jrList');if(!el)return;
 if(!all.length){el.innerHTML='<div class="card" style="text-align:center"><div style="font-size:46px">🗺️</div><b>היומן עוד ריק</b><div class="note">בכל מקום שאתה מגיע אליו לוחצים "📍 שמור את המקום". בסוף הטיול תקבל מפה של כל המסלול!</div></div>';return;}
 const days=[...new Set(all.map(e=>dayKey(e.t)))];if(jrDay!=='all'&&!days.includes(jrDay))jrDay='all';
 const list=jrDay==='all'?all:all.filter(e=>dayKey(e.t)===jrDay);
 let h='<div class="chips"><button class="chip'+(jrDay==='all'?' on':'')+'" data-d="all">🧳 כל הטיול ('+all.length+')</button>'+
  days.map(d=>'<button class="chip'+(jrDay===d?' on':'')+'" data-d="'+esc(d)+'">'+esc(d)+'</button>').join('')+'</div><div id="tlMap"></div>'+
  '<div class="row" style="margin-bottom:10px"><button class="b g" id="jrSh" style="flex:1">📤 שתף '+(jrDay==='all'?'את הטיול':'את היום')+' בוואטסאפ</button></div>';
 let last='',n=0;
 list.forEach(e=>{const d=dayKey(e.t);if(d!==last){h+='<div class="day">📅 '+esc(d)+'</div>';last=d;}n++;
  h+='<div class="ent">'+(e.lat!=null?'<div class="num">'+n+'</div>':'')+(e.photo?'<img src="'+e.photo+'" alt="" data-ph="'+e.id+'">':'')+
   '<div style="flex:1;min-width:0"><b>'+esc(e.place||'מקום ללא שם')+'</b><small>🕒 '+tm(e.t)+(e.lat!=null?' · <a href="'+mapsLink(e.lat,e.lon)+'" target="_blank" rel="noopener">🗺️ במפה</a>':'')+'</small>'+
   (e.note?'<p>'+esc(e.note)+'</p>':'')+'</div><button class="x" data-del="'+e.id+'">✕</button></div>';});
 el.innerHTML=h;
 el.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{jrDay=c.dataset.d;jrList();});
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>arm(b,async()=>{await dbDel(b.dataset.del);jrList();}));
 el.querySelectorAll('[data-ph]').forEach(im=>im.onclick=()=>{const w=window.open();if(w)w.document.write('<img src="'+im.src+'" style="width:100%">');});
 $('jrSh').onclick=()=>{let t='🧳 '+(jrDay==='all'?'הטיול שלי':jrDay)+'\n';let ld='';
  list.forEach((e,i)=>{const d=dayKey(e.t);if(jrDay==='all'&&d!==ld){t+='\n📅 '+d+'\n';ld=d;}
   t+=tm(e.t)+' 📍 '+(e.place||'מקום')+(e.note?' – '+e.note:'')+(e.lat!=null?'\n'+mapsLink(e.lat,e.lon):'')+'\n';});
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');};
 drawMap(list.filter(e=>e.lat!=null));}
function loadLeaflet(){if(window.L)return Promise.resolve();return new Promise((ok,no)=>{
 const c=document.createElement('link');c.rel='stylesheet';c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(c);
 const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
let map=null;
function drawMap(pts){const el=$('tlMap');if(!el)return;
 if(!pts.length){el.style.display='none';return;}
 loadLeaflet().then(()=>{if(!el.isConnected)return;if(map){try{map.remove();}catch(e){}}
  map=L.map(el,{zoomControl:true,attributionControl:true});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
  const ll=pts.map(e=>[e.lat,e.lon]);
  L.polyline(ll,{color:'#ff2e88',weight:5,opacity:.85,dashArray:'8 8'}).addTo(map);
  pts.forEach((e,i)=>{const ic=L.divIcon({className:'',html:'<div style="width:30px;height:30px;border-radius:50%;background:'+(i===pts.length-1?'#ff2e88':'#0072ff')+';color:#fff;font-weight:800;display:grid;place-items:center;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);font-family:sans-serif">'+(i+1)+'</div>',iconSize:[30,30],iconAnchor:[15,15]});
   L.marker([e.lat,e.lon],{icon:ic}).addTo(map).bindPopup('<b>'+esc(e.place||'מקום')+'</b><br>'+tm(e.t)+(e.note?'<br>'+esc(e.note):''));});
  if(ll.length===1)map.setView(ll[0],15);else map.fitBounds(ll,{padding:[30,30]});
 }).catch(()=>{el.innerHTML='<div class="note" style="padding:20px;text-align:center">📶 המפה צריכה אינטרנט</div>';});}

/* ================= 3. 💬 אני פה ================= */
function hereView(){T.textContent='💬 "אני פה"';const fav=LS.get('tl-fav',{n:'',p:''});
 const msgs=[['✅','הגעתי בשלום'],['🚶','יוצא לטייל'],['🍜','יושב לאכול'],['🏨','חזרתי למלון'],['✈️','בשדה התעופה'],['❤️','הכל טוב, מתגעגע']];
 B.innerHTML='<div class="card"><h3>מה לכתוב?</h3><div class="chips" id="hrM">'+msgs.map((m,i)=>'<button class="chip'+(i===0?' on':'')+'" data-m="'+m[0]+' '+m[1]+'">'+m[0]+' '+m[1]+'</button>').join('')+'</div>'+
  '<input class="in" id="hrT" value="✅ הגעתי בשלום" maxlength="120">'+
  '<label class="cb" style="margin-top:10px"><input type="checkbox" id="hrJ" checked> 📸 לשמור גם ביומן הטיול</label></div>'+
  '<button class="b w g" id="hrGo" style="min-height:66px;font-size:20px">📍 שלח את המיקום שלי בוואטסאפ</button>'+
  (fav.p?'<button class="b w" id="hrFav" style="margin-top:10px;min-height:60px">⭐ שלח ישר ל'+esc(fav.n||'מועדף')+'</button>':'')+
  '<details class="card" style="margin-top:12px"><summary style="cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center">⭐ הגדרת אדם מועדף (שליחה בלחיצה אחת)</summary>'+
  '<input class="in" id="hrFn" placeholder="שם, למשל: אשתי" value="'+esc(fav.n)+'" style="margin-top:8px">'+
  '<input class="in" id="hrFp" type="tel" inputmode="tel" placeholder="טלפון, למשל 0501234567" value="'+esc(fav.p)+'" style="margin-top:8px;direction:ltr;text-align:right">'+
  '<button class="b w o" id="hrFs" style="margin-top:8px">שמור</button></details>'+
  '<div class="note">בלחיצה על הכפתור הירוק נפתח וואטסאפ, ובוחרים למי לשלוח (או לקבוצה של המשפחה).</div>';
 $('hrM').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{$('hrM').querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');$('hrT').value=c.dataset.m;});
 $('hrGo').onclick=()=>sendHere('');
 if($('hrFav'))$('hrFav').onclick=()=>sendHere(fav.p);
 $('hrFs').onclick=()=>{let p=$('hrFp').value.replace(/[^\d]/g,'');if(p.startsWith('0'))p='972'+p.slice(1);
  LS.set('tl-fav',{n:$('hrFn').value.trim(),p});toast('⭐ נשמר');hereView();};}
async function sendHere(phone){const b=phone?$('hrFav'):$('hrGo');const lab=b.innerHTML;b.disabled=true;b.innerHTML='<span class="spin">🛰️</span> מאתר מיקום…';
 try{const p=await where();const place=await placeName(p.lat,p.lon);const msg=$('hrT').value.trim()||'📍 אני פה';
  const text=msg+'\n📍 '+(place||'המיקום שלי')+' ('+tm(Date.now())+')\n'+mapsLink(p.lat,p.lon);
  const url='https://wa.me/'+(phone||'')+'?text='+encodeURIComponent(text);
  if($('hrJ')&&$('hrJ').checked){dbPut({id:Date.now()+'-h',t:Date.now(),lat:p.lat,lon:p.lon,place,note:msg,photo:''}).catch(()=>{});}
  // קישור אמיתי ללחיצה – עובד גם באייפון וגם באפליקציה שעל המסך הראשי
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.className='b w g';a.id=b.id;
  a.style.cssText='display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:66px;font-size:20px;margin-top:'+(phone?'10px':'0');
  a.innerHTML='✅ מוכן! לחץ כאן לשליחה בוואטסאפ'+(place?'<br><small style="font-size:13px;font-weight:600">📍 '+esc(place)+'</small>':'');
  a.style.flexDirection='column';b.replaceWith(a);a.addEventListener('click',()=>setTimeout(()=>{if(screen==='here')hereView();},1500));
 }catch(e){b.disabled=false;b.innerHTML=lab;toast('😕 לא הצלחתי לקבל מיקום – בדוק שה-GPS דלוק ושאישרת גישה');}}

/* ================= 5. 🤝 מחירים ומיקוח (האנוי, בדונג) ================= */
const PRICES=[
 ['🍜','פו / מרק נודלס ברחוב',40000,70000,'בדוכן רחוב. במסעדה תיירותית יותר'],
 ['🥖','באן מי (סנדוויץ׳)',20000,40000,''],
 ['🍢','בון צ׳ה (נודלס עם בשר על האש)',40000,70000,''],
 ['☕','קפה וייטנאמי',20000,45000,''],
 ['🥚','קפה ביצה',30000,55000,'בבתי קפה מפורסמים קצת יותר'],
 ['🍺','בירה מקומית (בקבוק)',20000,40000,'בבר תיירותי יכול להגיע ל-60,000'],
 ['🍻','ביה הוי (בירה מהחבית ברחוב)',10000,20000,''],
 ['💧','בקבוק מים קטן',5000,15000,''],
 ['🥥','קוקוס / שייק פירות',25000,50000,''],
 ['🛵','Grab אופנוע – נסיעה קצרה',15000,40000,'עד 3 ק״מ בערך'],
 ['🚕','Grab רכב – נסיעה בתוך העיר',40000,120000,'תלוי במרחק ובפקקים'],
 ['✈️','מונית משדה התעופה לעיר העתיקה',300000,450000,'עדיף Grab או מונית עם מונה'],
 ['🦶','עיסוי כפות רגליים – שעה',150000,300000,''],
 ['💆','עיסוי גוף – שעה',200000,450000,''],
 ['👕','חולצה בשוק',80000,150000,'מתחילים מחצי ממה שביקשו'],
 ['🎁','מגנט / מזכרת קטנה',20000,50000,''],
 ['👜','תיק / ארנק בשוק',150000,350000,''],
 ['🧺','כביסה – לק״ג',30000,50000,''],
 ['🎭','מופע בובות מים',100000,200000,''],
 ['📱','כרטיס SIM עם גלישה',100000,250000,'בשדה התעופה יקר יותר']];
let prSel=-1;
function priceView(){T.textContent='🤝 מחירים ומיקוח';const r=rates(),vi=1/r.VND*r.ILS;
 let h='<div class="card"><h3>💸 מה ביקשו ממך?</h3><div class="note">1. בוחרים מוצר מהרשימה. 2. מקלידים כמה ביקשו (בדונג). 3. מקבלים תשובה.</div>'+
  '<input class="in" id="prA" type="text" inputmode="numeric" placeholder="כמה ביקשו? למשל 100000" style="direction:ltr;font-size:24px;font-weight:800;text-align:center">'+
  '<div class="note" id="prW" style="text-align:center"></div><div id="prV"></div></div>'+
  '<div class="card"><h3>📋 מחירים הוגנים בהאנוי (בערך)</h3>';
 PRICES.forEach((p,i)=>{h+='<div class="pr'+(i===prSel?' on':'')+'" data-i="'+i+'"><span class="ic">'+p[0]+'</span><div class="t">'+esc(p[1])+(p[4]?'<small>'+esc(p[4])+'</small>':'')+'</div>'+
  '<div class="v">'+fmt(p[2]/1000)+'–'+fmt(p[3]/1000)+'K ₫<small>'+fmtILS(p[2]*vi)+'–'+fmtILS(p[3]*vi)+'</small></div></div>';});
 h+='</div><div class="card"><h3>🧠 טיפים למיקוח</h3><div style="line-height:1.8">'+
  '• בשוק מציעים <b>חצי</b> ממה שביקשו, ונפגשים באמצע.<br>• מחייכים ונשארים נחמדים, זה חלק מהמשחק 😊<br>• אם המחיר לא מתאים – מתחילים ללכת. הרבה פעמים קוראים לך בחזרה.<br>'+
  '• במסעדות, בסופר ובחנויות עם מחירים מודפסים – לא מתמקחים.<br>• שימו לב: 10,000 ו-100,000 נראים דומים! סופרים את האפסים.<br>• K = אלף. "50K" זה 50,000 דונג.</div></div>'+
  '<div class="note">⚠️ המחירים משוערים, לפי הידע שלי ולא לפי בדיקה עדכנית. כדאי לשאול גם את אופק מה המחירים היום.</div>';
 B.innerHTML=h;
 B.querySelectorAll('.pr').forEach(p=>p.onclick=()=>{prSel=+p.dataset.i;B.querySelectorAll('.pr').forEach(x=>x.classList.toggle('on',x===p));prCheck();$('prA').focus();B.scrollTop=0;});
 $('prA').oninput=prCheck;prCheck();}
function prCheck(){const el=$('prV'),a=+(($('prA')||{}).value||'').replace(/[^\d]/g,'');if(!el)return;
 const r=rates(),ils=a/r.VND*r.ILS;$('prW').textContent=a?('≈ '+fmtILS(ils)+'  ·  '+fmt(a)+' ₫'):'';
 if(prSel<0){el.innerHTML='<div class="note" style="text-align:center">👇 בחר מוצר מהרשימה כדי לבדוק אם המחיר הוגן</div>';return;}
 const p=PRICES[prSel];if(!a){el.innerHTML='<div class="verd ok" style="background:#eef6ff;color:#0057c8">'+p[0]+' '+esc(p[1])+'<small>מחיר הוגן: '+fmt(p[2])+' – '+fmt(p[3])+' ₫</small></div>';return;}
 const offer=Math.round(Math.max(p[2],Math.min((p[2]+p[3])/2,a/2))/5000)*5000;
 if(a<=p[3])el.innerHTML='<div class="verd ok">✅ מחיר הוגן!<small>זה בטווח הרגיל ('+fmt(p[2])+' – '+fmt(p[3])+' ₫). אפשר לקנות 👍</small></div>';
 else if(a<=p[3]*1.5)el.innerHTML='<div class="verd mid">🟡 קצת יקר<small>אפשר להציע:</small><span class="bigoffer">'+fmt(offer)+' ₫</span><small>≈ '+fmtILS(offer/r.VND*r.ILS)+'</small></div>';
 else el.innerHTML='<div class="verd bad">❌ יקר מדי!<small>מחיר רגיל: '+fmt(p[2])+' – '+fmt(p[3])+' ₫. תציע:</small><span class="bigoffer">'+fmt(offer)+' ₫</span><small>אם לא מסכימים – מתחילים ללכת 😉</small></div>';
 const bo=el.querySelector('.bigoffer');if(bo){bo.style.cursor='pointer';bo.title='הצג בגדול';bo.onclick=()=>bigShow(fmt(offer)+' ₫','👆 ההצעה שלי');}}

/* ================= 6. 👥 חלוקת הוצאות ================= */
const CUR={ILS:'₪ שקל',USD:'$ דולר',VND:'₫ דונג',EUR:'€ יורו',THB:'฿ באט'};
const SYM={ILS:'₪',USD:'$',VND:'₫',EUR:'€',THB:'฿'};
function sp(){const s=LS.get('tl-split',{people:[],ex:[]});s.pays=s.pays||[];if(s.me&&!s.people.includes(s.me))s.me='';
 if(!s.v2){/* תיקון: "אני" תמיד חלק מהקבוצה */
  if(!s.people.includes('אני')&&(!s.me||s.me===s.people[0])){const old=s.people.slice();s.people.unshift('אני');s.me='אני';
   s.ex.forEach(e=>{if(old.length&&old.every(p=>e.for.includes(p))&&!e.for.includes('אני'))e.for.push('אני');});}
  s.v2=1;LS.set('tl-split',s);}
 if(!s.v3){/* "אני" ← אבידן ואתי */const ME='אבידן ואתי';
  if(s.me==='אני'&&!s.people.includes(ME)){s.people=s.people.map(p=>p==='אני'?ME:p);s.ex.forEach(e=>{if(e.who==='אני')e.who=ME;e.for=e.for.map(p=>p==='אני'?ME:p);});s.pays.forEach(x=>{if(x.from==='אני')x.from=ME;if(x.to==='אני')x.to=ME;});s.me=ME;}
  s.v3=1;LS.set('tl-split',s);}
 if(!s.people.length){s.people=['אבידן ואתי'];s.me='אבידן ואתי';}
 if(!s.me)s.me=s.people[0];return s;}
function spSave(s){LS.set('tl-split',s);}
/* סכום בשקלים ← בכל 4 המטבעות */
function multi(ils){const r=rates(),usd=ils/r.ILS;
 return [['₪',ils,ils<100?1:0],['₫',Math.round(usd*r.VND/1000)*1000,0],['€',usd*r.EUR,ils<100?1:0],['$',usd,ils<100?1:0]];}
const multiTxt=ils=>multi(ils).map(m=>m[0]+fmt(m[1],m[2])).join(' · ');
const multiHTML=ils=>'<span class="mc">'+multi(ils).map((m,i)=>'<i class="c'+i+'">'+m[0]+fmt(m[1],m[2])+'</i>').join('')+'</span>';
const fromILS=(ils,c)=>{const r=rates();return ils/r.ILS*(r[c]||1);};
function balances(s){const bal={};s.people.forEach(p=>bal[p]=0);let tot=0;
 s.ex.forEach(e=>{const v=toILS(e.amt,e.cur);tot+=v;if(bal[e.who]!=null)bal[e.who]+=v;const f=e.for.filter(p=>bal[p]!=null);f.forEach(p=>bal[p]-=v/f.length);});
 s.pays.forEach(x=>{if(bal[x.from]!=null)bal[x.from]+=x.ils;if(bal[x.to]!=null)bal[x.to]-=x.ils;});
 return {bal,tot};}

/* ---- חיבור לארנק ולהוצאות של האפליקציה ---- */
const APP_CATS=[['flight','✈️','טיסות'],['food','🍽️','אוכל'],['shop','🛍️','קניות'],['trans','🚕','תחבורה'],['fun','🎡','אטרקציות'],['sleep','🏨','לינה'],['other','📦','אחר']];
function appKey(){const n=LS.get('tr-ctry',null);if(!n)return null;const g=LS.get('tr-grp',{})||{};return 'tr-trip:'+(g[n]||n);}
function appAdd(kind,o){const k=appKey();if(!k){toast('קודם בוחרים מדינה באפליקציה ⚙️');return false;}
 const d=LS.get(k,{})||{},now=Date.now()+Math.floor(Math.random()*1000);
 if(kind==='ex'){d.ex=d.ex||[];const x={id:now,ts:now,a:o.a,k:o.k,ils:toILS(o.a,o.k),c:o.c||'other',n:o.n||'',p:o.p==='pre'?'card':(o.p||'cash')};if(o.p==='pre'){x.pre=1;x.rs='day';}if(o.lat!=null){x.lat=o.lat;x.lon=o.lon;}if(o.place)x.place=o.place;d.ex.push(x);}
 else{d.br=d.br||[];const y={id:now+(o.dt||0),a:o.a,k:o.k,ts:now+(o.dt||0),n:o.n||''};if(o.loan)y.loan=1;d.br.push(y);}
 LS.set(k,d);return kind==='ex'?d.ex[d.ex.length-1].id:d.br[d.br.length-1].id;}
/* ---- סנכרון: הרישומים באפליקציה שקשורים לכל דבר בחלוקה ---- */
const SW=(n,p)=>typeof n==='string'&&n.indexOf(p)===0;
function linkedEx(e,d){if(!e.inApp)return [];const w=e.what||'הוצאה',ids=e.appIds;
 if(ids&&ids.length)return [...(d.ex||[]).filter(x=>ids.includes(x.id)).map(x=>['ex',x.id]),...(d.br||[]).filter(x=>ids.includes(x.id)).map(x=>['br',x.id])];
 return [...(d.ex||[]).filter(x=>SW(x.n,w+' – החלק שלנו')||SW(x.n,w+' – שילמנו על')).map(x=>['ex',x.id]),...(d.br||[]).filter(x=>x.loan&&SW(x.n,w+' – שילמנו בשביל')).map(x=>['br',x.id])];}
function linkedPay(x,d){const ids=x.appIds;
 if(ids&&ids.length)return [...(d.ex||[]).filter(y=>ids.includes(y.id)).map(y=>['ex',y.id]),...(d.br||[]).filter(y=>ids.includes(y.id)).map(y=>['br',y.id])];
 return [...(d.br||[]).filter(y=>SW(y.n,'👥 החזר מ'+x.from)&&y.k===x.k&&Math.abs(y.a-x.a)<0.01).map(y=>['br',y.id]),
  ...(d.ex||[]).filter(y=>(SW(y.n,'👥 החלק שלנו – החזרנו ל'+x.to)||SW(y.n,'👥 החזרנו ל'+x.to))&&y.k===x.k&&Math.abs(y.a-x.a)<0.01).map(y=>['ex',y.id])];}
function appRemove(list){if(!list.length)return 0;const k=appKey();if(!k)return 0;const d=LS.get(k,{})||{};
 const ex=new Set(list.filter(z=>z[0]==='ex').map(z=>z[1])),br=new Set(list.filter(z=>z[0]==='br').map(z=>z[1]));
 const n0=(d.ex||[]).length+(d.br||[]).length;d.ex=(d.ex||[]).filter(x=>!ex.has(x.id));d.br=(d.br||[]).filter(x=>!br.has(x.id));
 const n=n0-d.ex.length-d.br.length;if(n)LS.set(k,d);return n;}
const appData=()=>{const k=appKey();return k?(LS.get(k,{})||{}):{};};
/* אחרי רישום – מרעננים את האפליקציה כדי שהארנק יתעדכן, וחוזרים לכאן */
function appReload(msg){LS.set('tl-reopen',{v:'split',m:msg});setTimeout(()=>location.reload(),350);}

/* מיקום ושם המקום להוצאה (ברקע) */
const locP={};
function grabLoc(id){locP[id]=where().then(p=>placeName(p.lat,p.lon).then(pl=>({lat:p.lat,lon:p.lon,place:pl}))).then(l=>{
  const s2=sp(),e=s2.ex.find(x=>x.id===id);if(e){e.lat=l.lat;e.lon=l.lon;e.place=l.place;spSave(s2);const el=document.querySelector('[data-loc="'+id+'"]');if(el)el.innerHTML=locHTML(e);}return l;}).catch(()=>null);return locP[id];}
const locHTML=e=>e.lat!=null?'<a href="'+mapsLink(e.lat,e.lon)+'" target="_blank" rel="noopener">📍 '+esc(e.place||'מיקום נשמר')+'</a>':'';
const withTimeout=(pr,ms)=>Promise.race([pr,new Promise(r=>setTimeout(()=>r(null),ms))]);
function debtFor(s,from,to){const L=s.ex.filter(e=>e.who===to&&e.for.includes(from)).map(e=>e.what||'הוצאה');return [...new Set(L)].join(', ');}

/* חלון שאלה מלמטה */
function sheet(html,bind){let sh=$('tlSheet');if(!sh){sh=document.createElement('div');sh.id='tlSheet';document.body.appendChild(sh);}
 sh.innerHTML='<div class="sbg"></div><div class="sbx">'+html+'</div>';sh.classList.add('on');
 sh.querySelector('.sbg').onclick=closeSheet;bind(sh);}
function closeSheet(){const sh=$('tlSheet');if(sh)sh.classList.remove('on');}
function catChips(sel){return '<div class="chips" id="shC">'+APP_CATS.map(c=>'<button class="chip'+(c[0]===sel?' on':'')+'" data-c="'+c[0]+'">'+c[1]+' '+c[2]+'</button>').join('')+'</div>';}
function pickOne(box){box.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{box.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');});}
function guessCat(t){t=t||'';return /טיס/.test(t)?'flight':/ארוח|מסעד|אוכל|פו|קפה|בירה|שתי|בר/.test(t)?'food':/מונית|grab|גראב|נסיע|אוטובוס|טיס|רכב/i.test(t)?'trans':/קני|שוק|מתנ|בגד/.test(t)?'shop':/כניס|כרטיס|סיור|שייט|מופע|עיסוי/.test(t)?'fun':/מלון|לינה|חדר/.test(t)?'sleep':'other';}
/* האם הטיול כבר התחיל? (לפי התאריכים שהוגדרו באפליקציה) */
const isoToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function tripStart(){const k=appKey();if(!k)return null;const d=LS.get(k,{})||{},cs=d.cs||{};
 const fs=Object.values(cs).map(x=>x&&x.f).filter(Boolean).sort();if(fs.length)return fs[0];
 return LS.get('tr-ctry','')==='וייטנאם'?'2027-03-08':null;}
const beforeTrip=()=>{const st=tripStart();return !!(st&&isoToday()<st);};
const isoOfTs=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
/* שילמנו על הקבוצה → בהוצאות נכנס רק החלק שלנו. החלק של החברים = כסף שהלווינו (יוצא מהמזומן, לא הוצאה). */
function splitParts(e,me){const n=e.for.length,mine=e.for.includes(me)?e.amt/n:0;return {mine,lent:e.amt-mine,others:e.for.filter(x=>x!==me)};}
function recordMyPayment(e,c,p,l){const me=sp().me,{mine,lent,others}=splitParts(e,me),w=e.what||'הוצאה';l=l||{};
 const k=appKey();if(!k){toast('קודם בוחרים מדינה באפליקציה ⚙️');return false;}const ids=[];
 if(mine>0.004)ids.push(appAdd('ex',{a:Math.round(mine*100)/100,k:e.cur,c,p,lat:p==='pre'?null:l.lat,lon:l.lon,place:p==='pre'?'':l.place,
   n:w+' – החלק שלנו'+(e.for.length>1?' (1 מתוך '+e.for.length+', סה״כ שילמנו '+fmt(e.amt,2)+' '+(SYM[e.cur]||e.cur)+')':'')}));
 if(lent>0.004&&p==='cash')ids.push(appAdd('br',{a:-Math.round(lent*100)/100,k:e.cur,loan:1,dt:1,n:w+' – שילמנו בשביל '+others.join(', ')+' (יחזירו לנו)'}));
 return ids;}
/* שילמתי על הקבוצה → לרשום בהוצאות שלי */
function askMyExpense(e){
 sheet('<h3>💳 שילמתם על "'+esc(e.what||'הוצאה')+'"</h3><div class="note">לרשום את זה גם ב<b>הוצאות הטיול</b> שלכם באפליקציה?</div>'+
  '<div class="pay" style="background:#eef3fb">הסכום ששילמתם: <span style="direction:ltr;display:inline-block">'+fmt(e.amt,2)+' '+(SYM[e.cur]||e.cur)+'</span>'+multiHTML(toILS(e.amt,e.cur))+'</div>'+
  '<div class="note" style="margin-top:10px">📂 קטגוריה:</div>'+catChips(guessCat(e.what))+
  '<div class="note">💰 איך שילמתם?</div><div class="chips" id="shP">'+(()=>{const pre=beforeTrip();return '<button class="chip'+(pre?' on':'')+'" data-p="pre">🇮🇱 בארץ, לפני הטיול</button><button class="chip'+(pre?'':' on')+'" data-p="cash">💵 מזומן בטיול</button><button class="chip" data-p="card">💳 אשראי בטיול</button>';})()+'</div>'+
  '<div class="note" id="shPN"></div>'+
  (e.for.length>1&&e.for.includes(sp().me)?'<div class="pay" style="background:#e0f7ea">🙋 החלק של '+esc(sp().me)+': '+fmt(e.amt/e.for.length,e.cur==='VND'?0:2)+' '+(SYM[e.cur]||e.cur)+' (1 מתוך '+e.for.length+')<br>💸 החברים צריכים להחזיר לכם: '+fmt(e.amt*(e.for.length-1)/e.for.length,e.cur==='VND'?0:2)+' '+(SYM[e.cur]||e.cur)+'</div>':'')+
  '<div class="note">💡 בהוצאות נרשם רק <b>החלק שלכם</b>.</div>'+
  '<button class="b w o" id="shOk" style="margin-top:6px">✅ כן, רשום בהוצאות</button><button class="b w s" id="shNo" style="margin-top:8px">לא עכשיו</button>',
 sh=>{pickOne(sh.querySelector('#shC'));pickOne(sh.querySelector('#shP'));sh.querySelector('#shNo').onclick=closeSheet;
  const PN={pre:'🇮🇱 נרשם ב"הוצאות לפני הטיול (שולם בארץ)". לא יורד מהמזומן של הטיול.',cash:'💵 יורד מהמזומן של הטיול. החלק של החברים נרשם כ"שילמנו בשבילם" וחוזר לארנק כשהם מחזירים.',card:'💳 באשראי – לא יורד מהמזומן של הטיול.'};
  const pn=()=>{sh.querySelector('#shPN').textContent=PN[sh.querySelector('#shP .on').dataset.p];};pn();sh.querySelectorAll('#shP .chip').forEach(c=>c.addEventListener('click',()=>setTimeout(pn,0)));
  sh.querySelector('#shOk').onclick=()=>{const c=sh.querySelector('#shC .on').dataset.c,p=sh.querySelector('#shP .on').dataset.p;
   const b=sh.querySelector('#shOk');b.disabled=true;b.innerHTML='<span class="spin">📍</span> שומר עם המיקום…';
   withTimeout(locP[e.id]||Promise.resolve(e.lat!=null?{lat:e.lat,lon:e.lon,place:e.place}:null),5000).then(l=>{l=l||{};
   const others=e.for.filter(x=>x!==sp().me);
   const ids=recordMyPayment(e,c,p,l);if(ids){const s=sp();const x=s.ex.find(y=>y.id===e.id);if(x){x.inApp=1;x.appIds=ids;spSave(s);}closeSheet();appReload('✅ נרשם בהוצאות הטיול');}});};});}
/* סימון "שולם" */
function askPaid(from,to,ils){const s=sp(),me=s.me,def=LS.get('tl-spcur','VND');
 const toMe=to===me,fromMe=from===me,why=debtFor(s,from,to);
 sheet('<h3>✅ '+(fromMe?'החזרנו ל'+esc(to):toMe?esc(from)+' החזיר לנו':esc(from)+' החזיר ל'+esc(to))+'</h3>'+(why?'<div class="pay" style="background:#fff8e1;font-size:15px">🧾 עבור: '+esc(why)+'</div>':'')+'<div class="note">כמה שולם בפועל, ובאיזה מטבע? (אפשר לשנות אם שולם רק חלק)</div>'+
  '<div class="row" style="flex-wrap:nowrap"><input class="in" id="shA" inputmode="decimal" style="direction:ltr;font-weight:800;font-size:22px"><select class="in" id="shK">'+
  Object.keys(CUR).map(c=>'<option value="'+c+'"'+(c===def?' selected':'')+'>'+CUR[c]+'</option>').join('')+'</select></div><div id="shM"></div>'+
  (toMe||fromMe?'<div class="note" style="margin-top:10px">'+(toMe?'💰 איך קיבלתם את הכסף?':'💰 איך החזרתם?')+'</div><div class="chips" id="shW">'+(()=>{const pre=beforeTrip();
    return '<button class="chip'+(pre?' on':'')+'" data-w="bank">🇮🇱 בארץ (ביט / העברה / מזומן)</button><button class="chip'+(pre?'':' on')+'" data-w="cash">💵 מזומן בטיול</button>';})()+'</div><div class="note" id="shWN"></div>':'')+
  (fromMe?'<div class="note">📂 קטגוריה (נרשם כהוצאה שלכם):</div>'+catChips(guessCat(why)):'')+
  '<button class="b w g" id="shOk" style="margin-top:12px">✅ סמן ששולם</button><button class="b w s" id="shNo" style="margin-top:8px">ביטול</button>',
 sh=>{const A=sh.querySelector('#shA'),K=sh.querySelector('#shK');
  const fill=()=>{A.value=String(Math.round(fromILS(ils,K.value)*(K.value==='VND'?1:100))/(K.value==='VND'?1:100));upd();};
  const upd=()=>{const a=parseFloat((A.value||'').replace(/,/g,''))||0;sh.querySelector('#shM').innerHTML=a?multiHTML(toILS(a,K.value)):'';};
  K.onchange=fill;A.oninput=upd;fill();if(sh.querySelector('#shC'))pickOne(sh.querySelector('#shC'));sh.querySelector('#shNo').onclick=closeSheet;
  const W=sh.querySelector('#shW');if(W){pickOne(W);const WN=toMe?{bank:'🏦 הכסף הגיע אליכם בארץ – לא נכנס למזומן של הטיול. נשמר כאן ברשימת "החזרים ששולמו".',cash:'👛 נכנס לארנק של הטיול, עם השורה "החזר מ'+from+'".'}
   :{bank:'🇮🇱 נרשם ב"הוצאות לפני הטיול (שולם בארץ)".',cash:'💵 נרשם כהוצאה ויורד מהמזומן של הטיול.'};
   const wn=()=>{sh.querySelector('#shWN').textContent=WN[W.querySelector('.on').dataset.w];};wn();W.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>setTimeout(wn,0)));}
  sh.querySelector('#shOk').onclick=()=>{const a=parseFloat((A.value||'').replace(/,/g,''));if(!(a>0)){toast('הקלד סכום');return;}
   const k=K.value,wh=W?W.querySelector('.on').dataset.w:'',s2=sp(),pid=Date.now()+'';s2.pays.push({id:pid,from,to,a,k,ils:toILS(a,k),t:Date.now(),what:why,where:wh});
   const link=id=>{if(!id)return id;const s3=sp(),x=s3.pays.find(y=>y.id===pid);if(x){x.appIds=[id];spSave(s3);}return id;};spSave(s2);LS.set('tl-spcur',k);closeSheet();
   if(toMe&&wh==='cash'){if(link(appAdd('br',{a,k,n:'👥 החזר מ'+from+(why?' עבור '+why:'')})))return appReload('👛 '+fmt(a,2)+' '+(SYM[k]||k)+' נכנסו לארנק של הטיול');}
   if(fromMe){const c=sh.querySelector('#shC .on').dataset.c;if(link(appAdd('ex',{a,k,c,p:wh==='bank'?'pre':'cash',n:'👥 החלק שלנו – החזרנו ל'+to+(why?' עבור '+why:'')})))return appReload(wh==='bank'?'🇮🇱 נרשם בהוצאות לפני הטיול':'🧾 נרשם בהוצאות שלכם');}
   toast('✅ סומן ששולם');splitView();};});}

function splitView(){T.textContent='👥 חלוקת הוצאות';const s=sp();
 let h='<div class="card"><h3>🙋 מי בטיול?</h3><div class="ppl">'+s.people.map((p,i)=>'<span class="'+(p===s.me?'me':'')+'"><b data-me="'+esc(p)+'" style="cursor:pointer">'+(p===s.me?'⭐ ':'')+esc(p)+'</b> <button data-rp="'+i+'" aria-label="הסר">✕</button></span>').join('')+'</div>'+
  '<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input class="in" id="spN" placeholder="שם חבר, למשל: שמעון ולימור" maxlength="30"><button class="b" id="spAddP" style="flex:none">➕</button></div>'+
  '<div class="note">⭐ = אתם (אבידן ואתי) – תמיד חלק מהקבוצה ומשתתפים בכל חלוקה. כאן מוסיפים רק את החברים. ✏️ לחיצה על השם עם ⭐ משנה אותו.</div></div>';
 if(s.people.length>=2){const last=LS.get('tl-spcur','VND');
  h+='<div class="card"><h3>🧾 הוספת הוצאה</h3>'+
   '<input class="in" id="spW" placeholder="על מה? למשל: ארוחת ערב 🍜" maxlength="40">'+
   '<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input class="in" id="spA" inputmode="decimal" placeholder="סכום" style="direction:ltr;font-weight:800"><select class="in" id="spC">'+
   Object.keys(CUR).map(c=>'<option value="'+c+'"'+(c===last?' selected':'')+'>'+CUR[c]+'</option>').join('')+'</select></div>'+
   '<div class="note" style="margin-top:8px">💳 מי שילם?</div><div class="chips" id="spWho">'+s.people.map(p=>'<button class="chip'+(p===(s.me||s.people[0])?' on':'')+'" data-p="'+esc(p)+'">'+(p===s.me?'⭐ ':'')+esc(p)+'</button>').join('')+'</div>'+
   '<div class="note">👥 בשביל מי? (מתחלק שווה בשווה)</div><div class="row" id="spFor">'+s.people.map(p=>'<label class="cb"><input type="checkbox" checked value="'+esc(p)+'"> '+esc(p)+'</label>').join('')+'</div>'+
   '<div class="pay" id="spPrev" style="background:#eef3fb;display:none"></div>'+
   '<button class="b w o" id="spAdd" style="margin-top:10px">➕ הוסף הוצאה</button></div>';}
 else h+='<div class="note" style="text-align:center">👆 הוסף את החברים שלך לטיול כדי להתחיל</div>';
 if(s.ex.length||s.pays.length){const {bal,tot}=balances(s),st=settle(bal);
  h+='<div class="card"><h3>⚖️ מי חייב למי</h3>'+st.map(t=>'<div class="pay">💸 '+(t[0]===s.me?'אתם משלמים ל'+esc(t[1]):t[1]===s.me?esc(t[0])+' משלם לכם':esc(t[0])+' משלם ל'+esc(t[1]))+':'+(debtFor(s,t[0],t[1])?'<div style="font-size:14px;font-weight:600;color:#555;margin-top:2px">🧾 עבור: '+esc(debtFor(s,t[0],t[1]))+'</div>':'')+multiHTML(t[2])+
    '<button class="b g" data-paid="'+esc(t[0])+'|'+esc(t[1])+'|'+t[2]+'" style="width:100%;margin-top:8px;min-height:46px;font-size:16px">✅ '+(t[1]===s.me?'החזירו לנו – סמן ששולם':t[0]===s.me?'החזרנו – סמן ששולם':'סמן ששולם')+'</button></div>').join('')+
   (st.length?'':'<div class="pay">🎉 הכל מאוזן, אף אחד לא חייב כלום</div>')+
   '<div style="margin-top:10px">'+s.people.map(p=>'<div class="bal"><span>'+(p===s.me?'⭐ ':'')+esc(p)+' '+(bal[p]>0.5?'<small class="plus">(מגיע לו)</small>':bal[p]<-0.5?'<small class="minus">(חייב)</small>':'<small>(מאוזן)</small>')+'</span><b class="'+(bal[p]>=0?'plus':'minus')+'">'+(bal[p]>=0?'+':'−')+fmtILS(Math.abs(bal[p]))+'</b><div style="width:100%">'+multiHTML(Math.abs(bal[p]))+'</div></div>').join('')+'</div>'+
   '<div class="pay" style="background:#eef3fb">🧮 סה״כ הוצאות של הקבוצה:'+multiHTML(tot)+'</div>'+
   '<div class="pay" style="background:#eef3fb">🙋 בממוצע לכל משתתף ('+s.people.length+'):'+multiHTML(tot/Math.max(1,s.people.length))+'</div>'+
   '<button class="b w g" id="spSh" style="margin-top:8px">📤 שלח סיכום בוואטסאפ</button></div>';
  if(s.pays.length)h+='<div class="card"><h3>✅ החזרים ששולמו</h3>'+s.pays.slice().reverse().map(x=>'<div class="pr" style="cursor:default"><span class="ic">🤝</span><div class="t">'+(x.from===s.me?'החזרנו ל'+esc(x.to):x.to===s.me?esc(x.from)+' החזיר לנו':esc(x.from)+' החזיר ל'+esc(x.to))+(x.what?'<small>🧾 עבור: '+esc(x.what)+'</small>':'')+(x.where==='bank'?'<small>🇮🇱 בארץ – לא במזומן של הטיול</small>':x.where==='cash'?'<small>👛 נכנס לארנק של הטיול</small>':'')+
   '<small>'+new Date(x.t).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'})+' '+tm(x.t)+'</small>'+multiHTML(x.ils)+'</div><div class="v">'+fmt(x.a,2)+' '+(SYM[x.k]||x.k)+'</div><button class="x" data-rpay="'+x.id+'">✕</button></div>').join('')+
   '<div class="note">🔄 מחיקה כאן מוחקת גם את השורה המתאימה בארנק ובהוצאות.</div></div>';
  if(s.ex.length)h+='<div class="card"><h3>📜 ההוצאות</h3>'+s.ex.slice().reverse().map(e=>'<div class="pr" style="cursor:default"><span class="ic">🧾</span><div class="t">'+esc(e.what||'הוצאה')+(e.inApp?' <span class="lang" style="background:#e0f7ea;color:#0a7a45">✓ בהוצאות שלנו</span>':'')+
   '<small>'+(e.who===s.me?'⭐ '+esc(e.who)+' שילמו':esc(e.who)+' שילם')+' · מתחלק ל-'+e.for.length+': '+esc(e.for.length===s.people.length?'כולם':e.for.join(', '))+'</small><small>לכל אחד: '+fmt(e.amt/e.for.length,e.cur==='VND'?0:2)+' '+(SYM[e.cur]||e.cur)+'</small><small data-loc="'+e.id+'">'+locHTML(e)+'</small>'+multiHTML(toILS(e.amt,e.cur))+
   (e.who===s.me&&!e.inApp?'<button class="chip" data-toapp="'+e.id+'" style="margin-top:6px">🧾 רשום בהוצאות שלנו</button>':'')+'</div><div class="v">'+fmt(e.amt,2)+' '+(SYM[e.cur]||e.cur)+'</div>'+
   '<button class="x" data-rx="'+e.id+'">✕</button></div>').join('')+'</div>';}
 h+='<button class="b w s" id="spClr" style="margin-top:4px">🗑️ התחל חלוקה חדשה (מחיקת הכול)</button>';
 B.innerHTML=h;
 const addP=()=>{const n=$('spN').value.trim();if(!n)return;const s2=sp();if(s2.people.includes(n)){toast('השם כבר קיים');return;}s2.people.push(n);spSave(s2);splitView();};
 $('spAddP').onclick=addP;$('spN').onkeydown=e=>{if(e.key==='Enter')addP();};
 B.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{const s2=sp(),n=b.dataset.me;
  if(n===s2.me){const nn=(prompt('איך לקרוא לך בחלוקה?',n)||'').trim();if(!nn||nn===n)return;if(s2.people.includes(nn)){toast('השם כבר קיים');return;}
   s2.people=s2.people.map(p=>p===n?nn:p);s2.ex.forEach(e=>{if(e.who===n)e.who=nn;e.for=e.for.map(p=>p===n?nn:p);});s2.pays.forEach(x=>{if(x.from===n)x.from=nn;if(x.to===n)x.to=nn;});s2.me=nn;spSave(s2);splitView();return;}
  s2.me=n;spSave(s2);toast('⭐ '+n+' = אתה');splitView();});
 B.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>{const s2=sp(),n=s2.people[+b.dataset.rp];if(n===s2.me){toast('⭐ אתה תמיד בקבוצה');return;}
  if(s2.ex.some(e=>e.who===n||e.for.includes(n))||s2.pays.some(x=>x.from===n||x.to===n)){toast('יש ל'+n+' הוצאות – מחק אותן קודם');return;}s2.people.splice(+b.dataset.rp,1);if(s2.me===n)s2.me='';spSave(s2);splitView();});
 if($('spWho'))pickOne($('spWho'));
 const prev=()=>{const el=$('spPrev');if(!el)return;const a=parseFloat(($('spA').value||'').replace(/,/g,''));const fr=[...$('spFor').querySelectorAll('input:checked')].map(x=>x.value);
  if(!(a>0)||!fr.length){el.style.display='none';return;}const c=$('spC').value,each=a/fr.length;el.style.display='block';
  el.innerHTML='➗ '+fmt(a,2)+' '+(SYM[c]||c)+' ÷ '+fr.length+' משתתפים'+(fr.includes(s.me)?' (כולל '+esc(s.me)+')':'')+' = <span style="direction:ltr;display:inline-block">'+fmt(each,c==='VND'?0:2)+' '+(SYM[c]||c)+'</span> לכל אחד'+multiHTML(toILS(each,c));};
 if($('spA')){$('spA').oninput=prev;$('spC').onchange=prev;$('spFor').onchange=prev;}
 if($('spAdd'))$('spAdd').onclick=()=>{const amt=parseFloat(($('spA').value||'').replace(/,/g,''));if(!(amt>0)){toast('הקלד סכום');return;}
  const fr=[...$('spFor').querySelectorAll('input:checked')].map(x=>x.value);if(!fr.length){toast('בחר בשביל מי');return;}
  const s2=sp();if(!s2.me){toast('👆 קודם לחץ על השם שלך למעלה (⭐ זה אני)');return;}
  const e={id:Date.now()+'',what:$('spW').value.trim(),amt,cur:$('spC').value,who:$('spWho').querySelector('.on').dataset.p,for:fr,t:Date.now()};
  s2.ex.push(e);spSave(s2);LS.set('tl-spcur',$('spC').value);grabLoc(e.id);splitView();
  if(e.who===s2.me)askMyExpense(e);else toast('✅ נוסף');};
 B.querySelectorAll('[data-toapp]').forEach(b=>b.onclick=()=>{const e=sp().ex.find(x=>x.id===b.dataset.toapp);if(e)askMyExpense(e);});
 B.querySelectorAll('[data-paid]').forEach(b=>b.onclick=()=>{const [f,t,v]=b.dataset.paid.split('|');askPaid(f,t,+v);});
 B.querySelectorAll('[data-rx]').forEach(b=>b.onclick=()=>arm(b,()=>{const s2=sp(),e=s2.ex.find(x=>x.id===b.dataset.rx);const n=e?appRemove(linkedEx(e,appData())):0;
  s2.ex=s2.ex.filter(x=>x.id!==b.dataset.rx);spSave(s2);if(n)appReload('🗑️ נמחק גם מהארנק ומההוצאות');else splitView();}));
 B.querySelectorAll('[data-rpay]').forEach(b=>b.onclick=()=>arm(b,()=>{const s2=sp(),x=s2.pays.find(y=>y.id===b.dataset.rpay);const n=x?appRemove(linkedPay(x,appData())):0;
  s2.pays=s2.pays.filter(y=>y.id!==b.dataset.rpay);spSave(s2);if(n)appReload('🗑️ ההחזר נמחק גם מהארנק');else splitView();}));
 if($('spSh'))$('spSh').onclick=()=>{const s2=sp(),{bal,tot}=balances(s2);
  let t='👥 חלוקת הוצאות בטיול\n\n';s2.ex.forEach(e=>t+='• '+(e.what||'הוצאה')+' ('+e.who+' שילם'+(e.place?', 📍 '+e.place:'')+'): '+multiTxt(toILS(e.amt,e.cur))+'\n');
  if(s2.pays.length){t+='\n✅ החזרים ששולמו:\n';s2.pays.forEach(x=>t+='• '+x.from+' החזיר ל'+x.to+(x.what?' עבור '+x.what:'')+': '+multiTxt(x.ils)+'\n');}
  t+='\n🧮 סה״כ: '+multiTxt(tot)+'\n🙋 לכל אחד: '+multiTxt(tot/s2.people.length)+'\n';
  t+='\n⚖️ מי עוד חייב למי:\n'+(settle(bal).map(x=>'💸 '+x[0]+' משלם ל'+x[1]+':\n   '+multiTxt(x[2])).join('\n')||'🎉 הכל מאוזן');
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');};
 $('spClr').onclick=function(){if(this.dataset.armed==='1'){const s2=sp(),d=appData();const n=appRemove([...s2.ex.flatMap(e=>linkedEx(e,d)),...s2.pays.flatMap(x=>linkedPay(x,d))]);
  spSave({people:[s2.me],ex:[],pays:[],me:s2.me,v2:1,v3:1,v4:1,v5:1});if(n)appReload('🗑️ החלוקה נמחקה – וגם הרישומים שלה בארנק ובהוצאות');else splitView();return;}this.dataset.armed='1';this.textContent='⚠️ בטוח? נמחק גם מהארנק ומההוצאות – לחץ שוב';
  setTimeout(()=>{if(this.isConnected){this.dataset.armed='';this.textContent='🗑️ התחל חלוקה חדשה (מחיקת הכול)';}},3000);};}
function settle(bal){const d=[],c=[];Object.keys(bal).forEach(p=>{const v=Math.round(bal[p]*100)/100;if(v<-0.5)d.push([p,-v]);else if(v>0.5)c.push([p,v]);});
 d.sort((a,b)=>b[1]-a[1]);c.sort((a,b)=>b[1]-a[1]);const out=[];let i=0,j=0;
 while(i<d.length&&j<c.length){const m=Math.min(d[i][1],c[j][1]);out.push([d[i][0],c[j][0],m]);d[i][1]-=m;c[j][1]-=m;if(d[i][1]<0.5)i++;if(c[j][1]<0.5)j++;}
 return out;}
/* ===== תיקון רישומים ישנים: הוצאה מלאה ← החלק שלנו + "שילמנו בשבילם" ===== */
(function(){const s=sp();if(s.v4)return;let ch=false;const k=appKey();
 if(k){const d=LS.get(k,null);if(d&&d.ex){s.ex.filter(e=>e.inApp&&e.who===s.me).forEach(e=>{const w=e.what||'הוצאה';
   const x=d.ex.find(y=>y.k===e.cur&&Math.abs(y.a-e.amt)<0.01&&typeof y.n==='string'&&y.n.indexOf(w+' – ')===0&&/שילמ(נו|תי) על/.test(y.n));if(!x)return;
   const {mine,lent,others}=splitParts(e,s.me),full=x.a;
   if(/טיס/.test(w)&&x.c==='trans')x.c='flight';
   if(mine>0.004){x.a=Math.round(mine*100)/100;x.ils=toILS(x.a,x.k);if(x.pa!=null)x.pa=x.pa*x.a/full;
    x.n=w+' – החלק שלנו (1 מתוך '+e.for.length+', סה״כ שילמנו '+fmt(e.amt,2)+' '+(SYM[e.cur]||e.cur)+')';}
   else d.ex=d.ex.filter(y=>y!==x);
   if(lent>0.004&&(x.p||'cash')==='cash'){d.br=d.br||[];d.br.push({id:x.id+1,a:-Math.round(lent*100)/100,k:x.k,ts:(x.ts||Date.now())+1,loan:1,n:w+' – שילמנו בשביל '+others.join(', ')+' (יחזירו לנו)'});}
   ch=true;});
  if(ch)LS.set(k,d);}}
 s.v4=1;spSave(s);if(ch){LS.set('tl-reopen',{v:'home',m:'✅ תיקנתי את הרישומים: בהוצאות נשאר רק החלק שלכם'});setTimeout(bootReload,300);}})();

/* ===== תיקון 2: מה שנרשם לפני תחילת הטיול = שולם בארץ, לא מהמזומן של הטיול ===== */
(function(){const s=sp();if(s.v5)return;s.v5=1;const k=appKey(),st=tripStart();let ch=false;
 if(k&&st){const d=LS.get(k,null);if(d){const pre=t=>isoOfTs(t)<st;
  (d.ex||[]).forEach(x=>{if(!x.pre&&typeof x.n==='string'&&/ – החלק שלנו/.test(x.n)&&pre(x.ts)){x.pre=1;x.p='card';x.rs='day';delete x.pk;delete x.pa;delete x.lat;delete x.lon;delete x.place;ch=true;}});
  const nb=(d.br||[]).filter(y=>!((y.loan||(typeof y.n==='string'&&y.n.indexOf('👥 החזר מ')===0))&&pre(y.ts)));if(nb.length!==(d.br||[]).length){d.br=nb;ch=true;}
  if(ch){LS.set(k,d);s.pays.forEach(x=>{if(!x.where&&isoOfTs(x.t)<st)x.where='bank';});}}}
 spSave(s);if(ch){LS.set('tl-reopen',{v:'home',m:'✅ תיקנתי: מה ששולם בארץ עבר ל"הוצאות לפני הטיול" ולא יורד מהמזומן'});setTimeout(bootReload,300);}})();

/* ===== סנכרון בפתיחה: מנקה רישומים שהמקור שלהם נמחק מהחלוקה, ולהפך ===== */
(function(){const k=appKey();if(!k)return;const d=LS.get(k,null);if(!d)return;const s=sp();let chS=false;
 const keep=new Set([...s.ex.flatMap(e=>linkedEx(e,d)),...s.pays.flatMap(x=>linkedPay(x,d))].map(z=>z[0]+':'+z[1]));
 const tool=[...(d.br||[]).filter(y=>y.loan||SW(y.n,'👥 החזר מ')).map(y=>['br',y.id]),
  ...(d.ex||[]).filter(y=>typeof y.n==='string'&&(/ – החלק שלנו| – שילמנו על /.test(y.n)||SW(y.n,'👥 החלק שלנו – החזרנו ל')||SW(y.n,'👥 החזרנו ל'))).map(y=>['ex',y.id])];
 const orphans=tool.filter(z=>!keep.has(z[0]+':'+z[1]));
 /* ולהפך: מה שנמחק בארנק/בהוצאות – מתעדכן בחלוקה */
 const has=id=>(d.ex||[]).some(x=>x.id===id)||(d.br||[]).some(x=>x.id===id);
 const np=s.pays.filter(x=>!(x.appIds&&x.appIds.length&&!x.appIds.some(has)));if(np.length!==s.pays.length){s.pays=np;chS=true;}
 s.ex.forEach(e=>{if(e.inApp&&e.appIds&&e.appIds.length&&!e.appIds.some(has)){e.inApp=0;e.appIds=[];chS=true;}});
 if(chS)spSave(s);
 const n=appRemove(orphans);if(n){LS.set('tl-reopen',{v:'home',m:'🔄 סונכרן: נמחקו '+n+' שורות בארנק שכבר לא קיימות בחלוקת ההוצאות'});setTimeout(bootReload,300);}})();

/* ===== שורות ברורות במסך ההוצאות של האפליקציה ===== */
(function(){const PC=LS.get('tl-pcache',{});let busy=false;const q=[];
 function trip(){const k=appKey();return k?(LS.get(k,{})||{}):{};}
 function nextPlace(){if(busy||!q.length)return;busy=true;const [key,lat,lon]=q.shift();
  placeName(lat,lon).then(n=>{if(n){PC[key]=n;LS.set('tl-pcache',PC);}}).finally(()=>setTimeout(()=>{busy=false;fix();nextPlace();},1100));}
 function fix(){const L=$('mvL');if(!L)return;const d=trip();
  L.querySelectorAll('button[data-arr="BR"]').forEach(b=>{const x=(d.br||[]).find(y=>String(y.id)===b.dataset.id);const t=b.parentNode.querySelector('.t');
   if(x&&x.n&&t&&t.firstChild&&t.firstChild.nodeType===3&&t.firstChild.nodeValue!==x.n)t.firstChild.nodeValue=x.n;
   if(x&&x.a<0){const row=b.parentNode,am=row.querySelector('.am'),ic=row.querySelector('.ic'),sy=SYM[x.k]||x.k+' ',v='−'+sy+fmt(-x.a,2);
    if(am&&am.textContent!==v){am.textContent=v;am.classList.remove('plus');am.style.color='#e8590c';}if(ic&&ic.textContent!=='💸')ic.textContent='💸';}});
  L.querySelectorAll('.mv.det').forEach(r=>{const lc=r.querySelector('.lc');if(!lc||!/מיקום נשמר/.test(lc.textContent))return;
   const x=(d.ex||[]).find(y=>String(y.id)===r.dataset.id);if(!x||x.lat==null)return;const key=x.lat.toFixed(4)+','+x.lon.toFixed(4);
   if(PC[key])lc.textContent=lc.textContent.replace('מיקום נשמר',PC[key]);else if(!q.some(z=>z[0]===key)){q.push([key,x.lat,x.lon]);nextPlace();}});}
 const start=()=>{const L=$('mvL');if(!L)return setTimeout(start,800);fix();new MutationObserver(()=>{clearTimeout(start._t);start._t=setTimeout(fix,60);}).observe(L,{childList:true,subtree:true});};
 start();})();
})();
