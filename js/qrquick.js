/* ماسح QR مباشر من الرئيسية (1.31.6): بطاقة «ماسح QR» في «أدوات سريعة» تفتح الكاميرا فوراً وتقرأ الرمز دون المرور بالحسام سكان.
   إضافة فقط: لا يُعدَّل ocr.js؛ يستعمل OC.decode (BarcodeDetector ثم jsQR) ويُحمَّل بعده. كل المعالجة داخل المتصفح ولا يُرفع شيء.
   - يُغلق الكاميرا عند إغلاق النافذة السفلية أو العثور على رمز أو إعادة الفتح (رمز تشغيل QQ.run).
   - بديل بلا كاميرا: قراءة الرمز من صورة في المعرض.
   - لا يُفتح رابط تلقائياً: زر «فتح» لروابط http/https فقط، مع تنبيه التأكد من الرابط. نسخ النص يعيد استعمال زر qrcopy الموجود في ocr.js. */
const QQ={run:0,st:null};
(function(){
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),wait=ms=>new Promise(r=>setTimeout(r,ms));
 const isUrl=t=>/^https?:\/\/[^\s]+$/i.test(t);
 const open=()=>{const e=$('#sh');return !!e&&e.classList.contains('open')};
 const stop=()=>{try{if(QQ.st)QQ.st.getTracks().forEach(t=>t.stop())}catch(e){}QQ.st=null};
 const frame=src=>{const w=src.videoWidth||src.width,h=src.videoHeight||src.height,k=Math.min(1,960/w),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c};
 const row=r=>`<div class="pr"><span><b dir="auto" style="word-break:break-all">${E(r.t)}</b><br><small>${E(r.f)}</small></span><button class="pb" data-act="qrcopy" data-t="${E(r.t)}" aria-label="نسخ">📋</button>${isUrl(r.t)?`<a class="pb" href="${E(r.t)}" target="_blank" rel="noopener noreferrer" aria-label="فتح الرابط" style="text-decoration:none">🔗</a>`:''}</div>`;
 const head=t=>`<div class="shh"><h2 class="sht">${t}</h2><button class="lnk" data-act="close">إغلاق</button></div>`;
 const pick='<label class="btn" style="text-align:center">🖼 من صورة<input type="file" id="qqf" accept="image/*" hidden></label>';
 function result(rs){stop();if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
  sheet(head('🔳 نتيجة المسح')+rs.map(row).join('')+'<div class="shm">تأكد من الرابط قبل فتحه؛ لا يُفتح شيء تلقائياً.</div><div class="acts"><button class="btn" data-act="qrquick">🔳 مسح رمز آخر</button></div>')}
 function none(msg){stop();sheet(head('🔳 ماسح QR')+`<div class="shm">${msg}</div><div class="acts"><button class="btn" data-act="qrquick">📷 الكاميرا</button>${pick}</div>`)}
 async function scan(){
  const id=++QQ.run;stop();
  if(typeof OC=='undefined'||!OC.decode){toast('الماسح غير جاهز بعد — أعد المحاولة',2500);return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){none('الكاميرا غير متاحة في هذا المتصفح. اختر صورة تحوي الرمز.');return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false})}
  catch(e){none('تعذّر فتح الكاميرا — اسمح بالإذن من إعدادات المتصفح، أو اختر صورة تحوي الرمز.');return}
  if(id!==QQ.run){st.getTracks().forEach(t=>t.stop());return}
  QQ.st=st;
  sheet(head('📷 وجّه الكاميرا إلى الرمز')+'<div class="dpcv"><video id="qqv" playsinline muted autoplay style="width:100%;border-radius:12px;background:#000"></video></div><div class="shm" id="qqs">جارٍ البحث عن رمز…</div><div class="acts">'+pick+'</div>');
  const v=$('#qqv');v.srcObject=st;try{await v.play()}catch(e){}
  let found=null;const t0=Date.now();
  while(id===QQ.run&&open()&&$('#qqv')===v&&!found){
   await wait(250);if(!v.videoWidth)continue;
   try{const r=await OC.decode(frame(v));if(r.length)found=r}catch(e){}
   const s=$('#qqs');if(s&&!found&&Date.now()-t0>12000)s.textContent='لم يُقرأ رمز بعد — قرّب الكاميرا وحسّن الإضاءة.'}
  if(id!==QQ.run)return;
  if(found)result(found);else stop()}
 async function fromFile(f){
  QQ.run++;stop();
  try{const b=await createImageBitmap(f),rs=await OC.decode(frame(b));if(b.close)b.close();
   if(rs.length)result(rs);else none('لم أجد رمزاً مقروءاً في الصورة. جرّب صورة أوضح أو أقرب.')}
  catch(e){none('تعذّرت قراءة الصورة.')}}
 document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;if(el.dataset.act=='qrquick')scan().catch(x=>toast('تعذّر تشغيل الماسح: '+String(x&&x.message||x).slice(0,70),3500));else if(el.dataset.act=='close')QQ.run++});
 document.addEventListener('change',e=>{const el=e.target;if(el.id=='qqf'){const f=el.files[0];el.value='';if(f)fromFile(f)}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&QQ.st){QQ.run++;stop()}});
})();
