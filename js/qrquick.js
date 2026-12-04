/* ماسح QR والباركود المباشر (1.31.6، وطُوّر في 1.31.7): بطاقة «ماسح QR» في «أدوات سريعة» تفتح كاميرا بملء الشاشة وتقرأ الرمز دون المرور بالحسام سكان.
   إضافة فقط: لا يُعدَّل ocr.js؛ يستعمل BarcodeDetector مباشرة (يقرأ QR وأغلب الباركودات الخطية) وإلا jsQR (يحمّله OC.decode عند الحاجة). كل المعالجة داخل المتصفح ولا يُرفع شيء.
   (1.31.7) واجهة احترافية بملء الشاشة:
   - إطار مسح بزوايا وخط متحرك، وتحديد تلقائي للرمز المقروء (مضلع أخضر حول الرمز) ثم فتح النتيجة بعد لحظة.
   - أزرار: اختيار صورة من المعرض · فلاش (إن دعمه الجهاز) · قلب الكاميرا (إن وُجدت أكثر من واحدة) · شريط تقريب (zoom) · وضع متتابع لعدة رموز · سجل الجلسة.
   - نتيجة ذكية حسب النوع: رابط / واي فاي (الشبكة وكلمة المرور) / هاتف / بريد / رسالة / موقع / بطاقة اتصال / باركود منتج / نص، مع نسخ ومشاركة والإجراء المناسب.
   - رابط مشاركة من هذه المكتبة يُفتح داخل البرنامج بزر واحد.
   - صوت قصير واهتزاز عند القراءة. السجل في ذاكرة الصفحة فقط ولا يُكتب في أي تخزين.
   - يُغلق الكاميرا عند الإغلاق أو العثور على رمز أو إخفاء الصفحة أو زر الرجوع (nav.js) أو Escape. لا يُفتح رابط تلقائياً أبداً: بنقرة المستخدم وبروابط http/https/tel/mailto/sms فقط.
   - تركيب بسيط بلا backdrop-filter ولا طبقات GPU إضافية (أمان العرض على أندرويد). */
const QQ={run:0,st:null,face:'environment',hist:[],batch:false,found:[],hold:0,ac:null};
(function(){
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),wait=ms=>new Promise(r=>setTimeout(r,ms));
 const BD=('BarcodeDetector' in window)?(()=>{try{return new BarcodeDetector()}catch(e){return null}})():null;
 const isUrl=t=>/^https?:\/\/[^\s]+$/i.test(t);
 const sheetOpen=()=>{const e=$('#sh');return !!e&&e.classList.contains('open')};
 const stop=()=>{try{if(QQ.st)QQ.st.getTracks().forEach(t=>t.stop())}catch(e){}QQ.st=null};
 function removeUi(){stop();const o=$('#qqo');if(o)o.remove();if(!sheetOpen())document.body.classList.remove('lock')}
 function frame(src,max){const w=src.videoWidth||src.width,h=src.videoHeight||src.height,k=Math.min(1,(max||960)/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c}
 /* ---------- القراءة: BarcodeDetector ثم jsQR (مع مواضع الزوايا للتحديد التلقائي) ---------- */
 async function detect(c,deep){
  if(BD){try{const r=await BD.detect(c);if(r.length)return r.filter(x=>x.rawValue).map(x=>({t:x.rawValue,f:x.format||'qr_code',p:(x.cornerPoints||[]).map(q=>[q.x,q.y])}))}catch(e){}}
  if(!deep)return[];
  if(typeof jsQR=='undefined'){try{if(typeof OC!='undefined'&&OC.decode)return(await OC.decode(c)).map(x=>({t:x.t,f:x.f||'qr_code',p:null}))}catch(e){}return[]}
  try{const g=c.getContext('2d').getImageData(0,0,c.width,c.height),r=jsQR(g.data,g.width,g.height,{inversionAttempts:'attemptBoth'});
   if(r&&r.data){const l=r.location;return[{t:r.data,f:'qr_code',p:[[l.topLeftCorner.x,l.topLeftCorner.y],[l.topRightCorner.x,l.topRightCorner.y],[l.bottomRightCorner.x,l.bottomRightCorner.y],[l.bottomLeftCorner.x,l.bottomLeftCorner.y]]}]}}catch(e){}
  return[]}
 /* ---------- تصنيف المحتوى ---------- */
 const wf=t=>{const g=k=>{const m=new RegExp('(?:^WIFI:|;)'+k+':((?:\\\\.|[^;\\\\])*)','i').exec(t);return m?m[1].replace(/\\(.)/g,'$1'):''};return{s:g('S'),p:g('P'),t:g('T')}};
 function kind(t,f){
  if(isUrl(t))return{k:'url',i:'🔗',n:'رابط'};
  if(/^WIFI:/i.test(t))return{k:'wifi',i:'📶',n:'شبكة واي فاي'};
  if(/^tel:[+\d\s().-]+$/i.test(t))return{k:'tel',i:'📞',n:'رقم هاتف'};
  if(/^mailto:\S+$/i.test(t)||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return{k:'mail',i:'✉️',n:'بريد إلكتروني'};
  if(/^smsto?:[+\d\s().-]+/i.test(t))return{k:'sms',i:'💬',n:'رسالة نصية'};
  if(/^geo:-?[\d.]+,-?[\d.]+/i.test(t))return{k:'geo',i:'📍',n:'موقع'};
  if(/^BEGIN:VCARD/i.test(t))return{k:'vcard',i:'👤',n:'بطاقة اتصال'};
  if(f&&f!='qr_code')return{k:'bar',i:'🏷️',n:'باركود ('+String(f).replace(/_/g,' ')+')'};
  return{k:'text',i:'📝',n:'نص'}}
 const libLink=t=>isUrl(t)&&typeof shBase=='function'&&t.startsWith(shBase())&&/[?&]s=/.test(t);
 function card(r){const k=kind(r.t,r.f),t=r.t;let main,btns='';
  const cp=(v)=>`<button class="pb" data-act="qrcopy" data-t="${E(v)}" aria-label="نسخ">📋</button>`,sh=`<button class="pb" data-act="qqshare" data-t="${E(t)}" aria-label="مشاركة">📤</button>`;
  if(k.k=='wifi'){const w=wf(t);main=`الشبكة: ${E(w.s||'—')}<br>كلمة المرور: ${E(w.p||'—')}${w.t?'<br><small>التشفير: '+E(w.t)+'</small>':''}`;btns=(w.p?cp(w.p):cp(t))}
  else{main=E(t.length>500?t.slice(0,500)+'…':t);btns=cp(t)+sh;
   if(k.k=='url')btns+=`<a class="pb" href="${E(t)}" target="_blank" rel="noopener noreferrer" aria-label="فتح الرابط" style="text-decoration:none">🔗</a>`;
   else if(k.k=='tel'||k.k=='sms')btns+=`<a class="pb" href="${E(t)}" aria-label="اتصال" style="text-decoration:none">${k.i}</a>`;
   else if(k.k=='mail')btns+=`<a class="pb" href="${/^mailto:/i.test(t)?E(t):'mailto:'+E(t)}" aria-label="بريد" style="text-decoration:none">✉️</a>`;
   else if(k.k=='geo'){const m=/^geo:(-?[\d.]+),(-?[\d.]+)/i.exec(t);btns+=`<a class="pb" href="https://www.google.com/maps/search/?api=1&query=${m[1]},${m[2]}" target="_blank" rel="noopener noreferrer" aria-label="الخريطة" style="text-decoration:none">🗺</a>`}
   else if(k.k=='bar')btns+=`<a class="pb" href="https://www.google.com/search?q=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" aria-label="بحث" style="text-decoration:none">🔎</a>`}
  return `<div class="pr"><span><b dir="auto" style="word-break:break-all">${main}</b><br><small>${k.i} ${k.n}</small>${libLink(t)?`<br><button class="btn" style="margin-top:6px" data-act="qqgo" data-t="${E(t)}">📚 فتح داخل المكتبة</button>`:''}</span>${btns}</div>`}
 const head=t=>`<div class="shh"><h2 class="sht">${t}</h2><button class="lnk" data-act="close">إغلاق</button></div>`;
 const pick='<label class="btn" style="text-align:center">🖼 من صورة<input type="file" id="qqf" accept="image/*" hidden></label>';
 const hist=rs=>{rs.forEach(r=>{QQ.hist=QQ.hist.filter(x=>x.t!=r.t);QQ.hist.unshift({t:r.t,f:r.f})});QQ.hist=QQ.hist.slice(0,20)};
 function cue(){if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
  try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=QQ.ac||(QQ.ac=new A()),o=c.createOscillator(),g=c.createGain();o.frequency.value=1040;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.09)}catch(e){}}
 function result(rs){removeUi();hist(rs);
  sheet(head('🔳 نتيجة المسح ('+rs.length+')')+rs.map(card).join('')+(rs.some(r=>kind(r.t,r.f).k=='url')?'<div class="shm">تأكد من الرابط قبل فتحه؛ لا يُفتح شيء تلقائياً.</div>':'')+'<div class="acts"><button class="btn pri" data-act="qrquick">🔳 مسح رمز آخر</button><button class="btn" data-act="qqh">🕘 السجل</button></div>')}
 function none(msg){removeUi();sheet(head('🔳 ماسح QR')+`<div class="shm">${msg}</div><div class="acts"><button class="btn" data-act="qrquick">📷 الكاميرا</button>${pick}</div>`)}
 function histSheet(){removeUi();sheet(head('🕘 سجل المسح')+(QQ.hist.length?QQ.hist.map(card).join(''):'<div class="shm">لا توجد عمليات مسح في هذه الجلسة.</div>')+'<div class="shm">السجل في ذاكرة الصفحة فقط ويُمحى عند إغلاق التطبيق.</div><div class="acts"><button class="btn pri" data-act="qrquick">📷 الكاميرا</button>'+pick+'</div>')}
 /* ---------- واجهة الكاميرا ---------- */
 const UI=()=>`<video id="qqv" playsinline muted autoplay></video><canvas id="qqc"></canvas>
<div class="qqtop"><button class="qqb sm" data-act="qqx" aria-label="إغلاق">✕</button><b>ماسح QR والباركود</b><button class="qqn" id="qqn" data-act="qqdone" hidden></button></div>
<div class="qqf"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><u class="qql"></u></div>
<div class="qqs" id="qqs">وجّه الكاميرا نحو الرمز — يُحدَّد ويُقرأ تلقائياً</div>
<div class="qqzw" id="qqzw" hidden><span>−</span><input type="range" id="qqz" aria-label="تقريب"><span>+</span></div>
<div class="qqbar"><label class="qqb" aria-label="اختيار صورة من المعرض">🖼<small>المعرض</small><input type="file" id="qqf" accept="image/*" hidden></label><button class="qqb" id="qqt" data-act="qqt" hidden>🔦<small>الفلاش</small></button><button class="qqb" id="qqm" data-act="qqm">▦<small>متتابع</small></button><button class="qqb" id="qqw" data-act="qqw" hidden>🔄<small>قلب</small></button><button class="qqb" data-act="qqh">🕘<small>السجل</small></button></div>`;
 async function attach(id){stop();
  const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:QQ.face},width:{ideal:1280},height:{ideal:720}},audio:false});
  if(id!==QQ.run||!$('#qqo')){st.getTracks().forEach(t=>t.stop());return false}
  QQ.st=st;const v=$('#qqv');v.srcObject=st;try{await v.play()}catch(e){}
  const tr=st.getVideoTracks()[0],c=tr.getCapabilities?tr.getCapabilities():{};
  const bt=$('#qqt');if(bt){bt.hidden=!c.torch;bt.classList.remove('on')}
  const zw=$('#qqzw'),z=c.zoom;if(zw){zw.hidden=!z;if(z){const r=$('#qqz');r.min=z.min;r.max=z.max;r.step=z.step||0.1;r.value=(tr.getSettings&&tr.getSettings().zoom)||z.min}}
  try{navigator.mediaDevices.enumerateDevices().then(d=>{const b=$('#qqw');if(b)b.hidden=d.filter(x=>x.kind=='videoinput').length<2}).catch(()=>{})}catch(e){}
  return true}
 /* التحديد التلقائي: مضلع أخضر حول الرمز بإحداثيات الشاشة (الفيديو object-fit:cover) */
 function draw(rs,v,fw){const cv=$('#qqc');if(!cv)return;const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w)cv.width=w;if(cv.height!=h)cv.height=h;
  const g=cv.getContext('2d');g.clearRect(0,0,w,h);if(!rs)return;
  const k=fw/v.videoWidth,s=Math.max(w/v.videoWidth,h/v.videoHeight),ox=(w-v.videoWidth*s)/2,oy=(h-v.videoHeight*s)/2;
  rs.forEach(r=>{let p=r.p&&r.p.length>=3?r.p.map(q=>[q[0]/k*s+ox,q[1]/k*s+oy]):null;
   if(!p){const f=document.querySelector('.qqf').getBoundingClientRect(),o=cv.getBoundingClientRect();p=[[f.left-o.left,f.top-o.top],[f.right-o.left,f.top-o.top],[f.right-o.left,f.bottom-o.top],[f.left-o.left,f.bottom-o.top]]}
   g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle='rgba(61,220,132,.28)';g.fill();g.lineWidth=5;g.strokeStyle='#3ddc84';g.lineJoin='round';g.stroke();
   p.forEach(q=>{g.beginPath();g.arc(q[0],q[1],6,0,6.3);g.fillStyle='#fff';g.fill()})})}
 const badge=()=>{const b=$('#qqn');if(!b)return;b.hidden=!QQ.found.length;b.textContent='عرض ('+QQ.found.length+')'};
 async function loop(id){const v=$('#qqv');let n=0;const t0=Date.now();
  while(id===QQ.run&&$('#qqo')&&$('#qqv')===v){
   await wait(180);if(!v.videoWidth||v.readyState<2)continue;if(QQ.hold>Date.now())continue;
   const c=frame(v,960);let r=[];try{r=(await detect(c,!BD||(++n%4==0))).filter(x=>x.t)}catch(e){}
   if(id!==QQ.run)return;
   if(!r.length){draw(null);const s=$('#qqs');if(s&&Date.now()-t0>12000&&!QQ.found.length)s.textContent='لم يُقرأ رمز بعد — قرّب الكاميرا وحسّن الإضاءة أو استعمل الفلاش.';continue}
   draw(r,v,c.width);
   if(QQ.batch){const fresh=r.filter(x=>!QQ.found.some(y=>y.t==x.t));if(fresh.length){QQ.found.push(...fresh);cue();badge();const s=$('#qqs');if(s)s.textContent='✔ قُرئ '+QQ.found.length+' — تابع المسح أو اضغط «عرض»'}QQ.hold=Date.now()+1100;continue}
   cue();QQ.hold=Infinity;const s=$('#qqs');if(s)s.textContent='✔ تم تحديد الرمز';await wait(550);if(id!==QQ.run)return;result(r);return}}
 async function scan(){
  const id=++QQ.run;removeUi();QQ.found=[];QQ.hold=0;
  if(!BD&&(typeof OC=='undefined'||!OC.decode)){toast('الماسح غير جاهز بعد — أعد المحاولة',2500);return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){none('الكاميرا غير متاحة في هذا المتصفح. اختر صورة تحوي الرمز.');return}
  const o=document.createElement('div');o.id='qqo';o.className='qqo';o.setAttribute('role','dialog');o.setAttribute('aria-label','ماسح QR');o.innerHTML=UI();document.body.appendChild(o);document.body.classList.add('lock');
  $('#qqm').classList.toggle('on',QQ.batch);
  try{if(!await attach(id))return}catch(e){none('تعذّر فتح الكاميرا — اسمح بالإذن من إعدادات المتصفح، أو اختر صورة تحوي الرمز.');return}
  loop(id)}
 async function fromFile(f){
  QQ.run++;removeUi();
  try{const b=await createImageBitmap(f);let rs=await detect(frame(b,1600),true);if(!rs.length)rs=await detect(frame(b,900),true);if(b.close)b.close();
   rs=rs.filter(x=>x.t);if(rs.length){cue();result(rs)}else none('لم أجد رمزاً مقروءاً في الصورة. جرّب صورة أوضح أو أقرب.')}
  catch(e){none('تعذّرت قراءة الصورة.')}}
 const closeScan=()=>{QQ.run++;removeUi()};
 document.addEventListener('click',async e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act;
  if(a=='qrquick')scan().catch(x=>toast('تعذّر تشغيل الماسح: '+String(x&&x.message||x).slice(0,70),3500));
  else if(a=='close')QQ.run++;
  else if(a=='qqx')closeScan();
  else if(a=='qqh'){closeScan();histSheet()}
  else if(a=='qqdone'){const r=QQ.found.slice();QQ.run++;if(r.length)result(r);else closeScan()}
  else if(a=='qqm'){QQ.batch=!QQ.batch;QQ.found=[];badge();el.classList.toggle('on',QQ.batch);const s=$('#qqs');if(s)s.textContent=QQ.batch?'الوضع المتتابع: امسح عدة رموز ثم اضغط «عرض»':'وجّه الكاميرا نحو الرمز — يُحدَّد ويُقرأ تلقائياً'}
  else if(a=='qqt'){const tr=QQ.st&&QQ.st.getVideoTracks()[0];if(!tr)return;const on=!el.classList.contains('on');try{await tr.applyConstraints({advanced:[{torch:on}]});el.classList.toggle('on',on)}catch(x){toast('الفلاش غير متاح',1800)}}
  else if(a=='qqw'){QQ.face=QQ.face=='environment'?'user':'environment';const id=QQ.run;try{await attach(id)}catch(x){QQ.face='environment';toast('تعذّر قلب الكاميرا',2000)}}
  else if(a=='qqgo'){const u=el.dataset.t||'';if(libLink(u))location.href=u}
  else if(a=='qqshare'){const t=el.dataset.t||'';if(navigator.share)navigator.share({text:t}).catch(()=>{});else{try{await navigator.clipboard.writeText(t);toast('📋 نُسخ',1500)}catch(x){toast('تعذّرت المشاركة',2000)}}}});
 document.addEventListener('input',e=>{if(e.target.id=='qqz'){const tr=QQ.st&&QQ.st.getVideoTracks()[0];if(tr)tr.applyConstraints({advanced:[{zoom:+e.target.value}]}).catch(()=>{})}});
 document.addEventListener('change',e=>{const el=e.target;if(el.id=='qqf'){const f=el.files[0];el.value='';if(f)fromFile(f)}});
 document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#qqo'))closeScan()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('#qqo'))closeScan();else if(document.hidden&&QQ.st){QQ.run++;stop()}});
})();
