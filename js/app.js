/* منطق التطبيق: بحث، تصفح، تصفية (نافذة سفلية)، مفضلة، آخر المفتوح */
const $=s=>document.querySelector(s);
const D=DATA;enrich(D);prep(D);
const byId=Object.fromEntries(D.map(d=>[d[0],d]));
const ALT=dedupe(D),BK=new Set(typeof BROKEN!=='undefined'?BROKEN:[]);
const FA=[['b','الفرع','landmark'],['t','النوع','files'],['p','الموضوع','tag'],['s','المرحلة','clock'],['j','المحكمة / الجهة','scale']];
const TI={'إنذار':'alert','إعلان':'megaphone','دعوى':'scale','عقد':'doc','محضر':'clipboard','توكيل':'pen','إشكال':'ban','تظلم':'msg','طلب / مستندات':'files','نموذج':'layout','مبادئ وأحكام':'gavel','دفوع ومذكرات':'shield','مراجع وإجراءات':'bookmark','تشريعات وقرارات':'landmark','موسوعة':'layers','كتاب':'book'};
const BI={'أحوال شخصية':'users','جنائي':'shieldalert','مدني وعقود':'doc','إيجارات':'home','تنفيذ وبيوع وشفعة':'gavel','تجاري وشركات':'briefcase','إداري':'building','ملكية وحيازة':'key','حكومي وضرائب وتأمينات':'receipt','مرافعات وإجراءات':'layers'};
/* الأيقونات SVG (js/ui2.js) بدل الإيموجي: نفس التوقيع icon(k,v) فيبقى كل مستدعٍ كما هو */
const icon=(k,v)=>svg(k=='t'?TI[v]||'doc':k=='b'?BI[v]||'folder':k=='p'?'tag':k=='s'?'clock':'scale');
const ld=(k,x)=>{try{return JSON.parse(localStorage.getItem(k))||x}catch(e){return x}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S={tab:'home',cl:null,g:'b',f:{t:'',b:'',p:'',s:'',j:''},q:'',n:40},FAV=ld('fav',[]),REC=ld('rec',[]),TH=ld('theme','auto'),obs;
const uniq=k=>[...new Set(D.map(d=>d[k]))];
const match=(d,skip)=>{for(const k in S.f)if(k!==skip&&S.f[k]&&d[k]!==S.f[k])return false;return true};
let _pq=['',null];const PQ=()=>{if(S.q!==_pq[0])_pq=[S.q,parseQ(S.q)];return _pq[1]};
const qm=d=>{const p=PQ();return !p||score(d,p)>0};
const nf=()=>Object.values(S.f).filter(Boolean).length;
const gd=id=>!!byId[id]&&byId[id][1].includes('مستند جوجل'),isEnc=id=>!!PARTS[id];
const pv=id=>isEnc(id)?'https://drive.google.com/drive/folders/'+id:gd(id)?'https://docs.google.com/document/d/'+id+'/preview':'https://drive.google.com/file/d/'+id+'/preview',dl=id=>isEnc(id)?'https://drive.google.com/drive/folders/'+id:gd(id)?'https://docs.google.com/document/d/'+id+'/export?format=docx':'https://drive.usercontent.google.com/download?id='+id+'&export=download&confirm=t';
function list(){const b=S.tab=='fav'||S.tab=='favs'?FAV.map(i=>byId[i]).filter(Boolean):S.tab=='rec'?REC.map(i=>byId[i]).filter(Boolean):D,p=PQ(),fl=d=>S.tab=='all'||S.tab=='home'?match(d):true;
 let L=b.filter(d=>fl(d)&&qm(d));
 if(p&&(S.tab=='all'||S.tab=='home'))L=L.map(d=>[d,score(d,p)]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
 if(!L.length&&p&&p.ws.length>1){L=b.filter(fl).map(d=>[d,score(d,p,true)]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);L.near=L.length>0}
 return L}
const row=d=>{const f=FAV.includes(d[0]);return `<div class="row" data-act="open" data-id="${d[0]}"><div class="ic">${icon('t',d.t)}</div><div class="rt"><div class="rn">${BK.has(d[0])?'⚠️ ':''}${d[1]}</div><div class="rm">${d.t} · ${d.b}${d.p!='عام'?' · '+d.p:''}${ALT[d[0]]?' · '+(ALT[d[0]].length+1)+' نسخ':''}</div>${typeof stageChip=='function'?stageChip(d):''}</div><button class="st ${f?'on':''}" data-act="fav" data-id="${d[0]}" aria-label="مفضلة">${svg('star',f?'fill':'')}</button></div>`};
function render(){{const q=$('#q');if(q)q.placeholder=S.tab=='bc'?'ابحث عن محكمة أو نيابة…':S.tab=='favs'?'ابحث في المفضلة…':LVTABS.includes(S.tab)&&typeof lvPh=='function'?lvPh():'ابحث في '+(D.length+(typeof FORMS_BONUS!='undefined'?FORMS_BONUS:0))+' صيغة…'}
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab==S.tab||(b.dataset.alt||'').split(' ').includes(S.tab)));
 {const sg=$('#seg');if(sg){sg.hidden=!(S.tab=='all'||LVTABS.includes(S.tab)||S.tab=='favs');sg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.tab==S.tab));const on=sg.querySelector('.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}}
 $('#fe').textContent=CLS.length||'';$('#fn').textContent=nf()||'';$('#fn').hidden=!nf();$('#clr').hidden=!S.q;
 const all=S.tab=='all',gn=FA.find(x=>x[0]==S.g)[1];
 $('#qt').hidden=!all;$('#qt').innerHTML=['',...uniq('t')].map(x=>`<button class="chip ${S.f.t==x?'on':''}" data-act="ftype" data-v="${x}">${x||'الكل'}</button>`).join('');
 const act=Object.entries(S.f).filter(([k,v])=>v&&k!='t');
 $('#af').hidden=!(all&&act.length);$('#af').innerHTML=act.map(([k,v])=>`<button class="chip x" data-act="rm" data-k="${k}">${v} ✕</button>`).join('')+(act.length>1?'<button class="chip" data-act="fclear">مسح الكل</button>':'');
 const m=$('#m');if(obs)obs.disconnect();
 if(S.tab=='bc')m.innerHTML=typeof bcHtml=='function'?bcHtml():'';
 else if(LVTABS.includes(S.tab))m.innerHTML=liveHtml();
 else if(S.tab=='fav')m.innerHTML=casesView();
 else if(S.tab=='home'){const c={};D.forEach(d=>c[d[S.g]]=(c[d[S.g]]||0)+1);
  m.innerHTML=(typeof homeBanners=='function'?homeBanners():'')+(typeof homeHero=='function'?homeHero():'')+`<div class="bar2 sec"><b>تصفّح الصيغ</b><button class="pill" data-act="gmenu">${gn} ▾</button></div><div class="grid">`+Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([v,n])=>`<button class="cat" data-act="cat" data-v="${v}"><span class="csh" role="button" tabindex="0" data-act="shgrp" data-k="${S.g}" data-v="${v}" aria-label="مشاركة ${v}">${svg('send','sm')}</span><span class="ci">${icon(S.g,v)}</span><b>${v}</b><span>${n} صيغة</span></button>`).join('')+'</div>'+(typeof homeContinue=='function'?homeContinue():'')+(typeof homePopular=='function'?homePopular():'')}
 else{const L=list();let h=(S.tab=='all'?artCard(S.q):'')+(L.near?'<div class="wn">لا توجد صيغة تطابق كل الكلمات — هذه نتائج تطابق بعضها</div>':'')+`<div class="bar2"><b>${L.length} صيغة</b>${S.tab=='rec'&&L.length?'<button class="lnk" data-act="recclr">مسح السجل</button>':''}${S.tab=='all'?'<button class="lnk" data-act="shsec">📤 مشاركة</button>':''}</div>`;
  if(!L.length)h+=`<div class="em"><div>${svg(S.tab=='fav'||S.tab=='favs'?'star':S.tab=='rec'?'clock':'search','xl')}</div>${S.tab=='fav'||S.tab=='favs'?'لم تضف صيغاً للمفضلة بعد.<br>اضغط ☆ بجانب أي صيغة':S.tab=='rec'?'ستظهر هنا آخر الصيغ التي فتحتها':'لا توجد نتائج مطابقة'}</div>`;
  h+=L.slice(0,S.n).map(row).join('');if(L.length>S.n)h+='<div class="more" id="more">جارٍ تحميل المزيد…</div>';m.innerHTML=h;
  const mo=$('#more');if(mo&&'IntersectionObserver' in window){obs=new IntersectionObserver(e=>{if(e[0].isIntersecting){S.n+=40;render()}},{rootMargin:'300px'});obs.observe(mo)}}
}
function sheet(h){$('#sh').innerHTML='<div class="grab"></div>'+h;$('#bd').hidden=false;requestAnimationFrame(()=>{$('#bd').classList.add('open');$('#sh').classList.add('open')});document.body.classList.add('lock')}
function closeSheet(){$('#bd').classList.remove('open');$('#sh').classList.remove('open');document.body.classList.remove('lock');setTimeout(()=>{if(!$('#sh').classList.contains('open'))$('#bd').hidden=true},250)}
function toast(t,ms){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),ms||1600)}
/* تغذية راجعة واضحة عند بدء التحميل: الزر يتغير + رسالة */
function dlFeedback(el){if(el.classList.contains('busy'))return;const o=el.innerHTML;el.classList.add('busy');el.innerHTML='<span class="spin"></span> جارٍ التحميل…';toast('⬇ بدأ التحميل — ستجد الملف في مجلد التنزيلات',4000);setTimeout(()=>{el.innerHTML='✔ بدأ التحميل — افتحه من إشعار التنزيلات'},1500);setTimeout(()=>{el.classList.remove('busy');el.innerHTML=o},6000)}
const wa=t=>'https://wa.me/'+CONTACT.wa+'?text='+encodeURIComponent(t);
function partsSheet(id){const d=byId[id];sheet(`<h2 class="sht">${d[1]}</h2><div class="shm">${d.t} · ${d.b} · ${d.p}</div><div class="acts one"><a class="btn pri" data-act="rec" data-id="${id}" target="_blank" rel="noopener" href="${pv(id)}">📂 فتح الموسوعة بكامل أجزائها</a></div><h3 class="sht" style="margin:16px 0 6px">الأجزاء (${PARTS[id].length})</h3>`+PARTS[id].map(([pid,nm])=>`<div class="pr"><span>${nm}</span><a class="pb" data-act="rec" data-id="${id}" target="_blank" rel="noopener" href="https://drive.google.com/file/d/${pid}/preview" aria-label="معاينة">👁</a><a class="pb" data-act="rec" data-id="${id}" href="https://drive.usercontent.google.com/download?id=${pid}&export=download&confirm=t" aria-label="تحميل">⬇</a></div>`).join('')+`<div class="acts" style="margin-top:12px"><button class="btn span2" data-act="addto" data-id="${id}">➕ إضافة إلى قائمة قضية</button><button class="btn" data-act="share" data-id="${id}">📤 مشاركة</button><a class="btn" target="_blank" rel="noopener" href="${wa('أبلغ عن ملاحظة على موسوعة في المكتبة القانونية:\n'+d[1])}">⚠️ إبلاغ عن خطأ</a></div>`)}
function itemSheet(id){bumpOpen(id);if(isEnc(id))return partsSheet(id);const d=byId[id],dlo=d[1].includes('تحميل فقط');
 const al=ALT[id]||[];
 sheet(`<h2 class="sht">${d[1]}</h2><div class="shm">${d.t} · ${d.b} · ${d.p} · ${d.j}</div>${BK.has(id)?'<div class="wn">⚠️ تعذّر التحقق من رابط هذه الصيغة في آخر فحص؛ قد يكون محذوفاً أو غير مشارك. يمكنك الإبلاغ بالزر أسفله.</div>':''}<div class="acts">${dlo||'bqkxv'.includes(d[2])?'':`<button class="btn acc span2" data-act="fill" data-id="${id}">${svg('pen')} تعبئة بياناتك وتنزيل Word</button>`}${dlo?'':`<a class="btn pri" data-act="rec" data-id="${id}" target="_blank" rel="noopener" href="${pv(id)}">${svg('eye')} معاينة</a>`}<a class="btn${dlo?' pri span2':''}" data-act="rec" data-dl="1" data-id="${id}" href="${dl(id)}">${svg('download')} تحميل الملف</a><button class="btn${DLT.includes(d.t)?'':' span2'}" data-act="addto" data-id="${id}">${svg('plus')} إضافة إلى قائمة قضية</button>${DLT.includes(d.t)?`<button class="btn" data-act="calc" data-b="${d.b}">${svg('calendar')} حاسبة المواعيد</button>`:''}<button class="btn" data-act="copy" data-id="${id}">${svg('link')} نسخ رابط المشاركة</button><button class="btn" data-act="share" data-id="${id}">${svg('send')} مشاركة</button><a class="btn wide2" target="_blank" rel="noopener" href="${wa('أبلغ عن ملاحظة على صيغة في المكتبة القانونية:\n'+d[1]+'\n'+pv(id))}">${svg('alert')} إبلاغ عن خطأ أو ملاحظة</a></div>${al.length?'<div class="shm" style="margin:14px 0 6px">نسخ أخرى من هذه الصيغة</div><div class="acts one">'+al.map(a=>`<button class="btn" data-act="open" data-id="${a[0]}">${a[1]}</button>`).join('')+'</div>':''}${relatedHtml(id)}`)}
function contactSheet(){sheet(`<h2 class="sht">تواصل مع المكتبة القانونية</h2><div class="shm">للاستفسار، أو إرسال صيغ جديدة لمراجعتها وإضافتها</div><div class="acts one"><a class="btn pri" target="_blank" rel="noopener" href="${wa('السلام عليكم، أرغب في الاستفسار بخصوص المكتبة القانونية.')}">💬 محادثة واتساب مباشرة</a><a class="btn" target="_blank" rel="noopener" href="${wa('السلام عليكم، لدي صيغة جديدة أرغب في مشاركتها لمراجعتها وإضافتها إلى المكتبة القانونية. سأرسل الملف في هذه المحادثة.')}">📤 مشاركة صيغة جديدة للمراجعة</a><a class="btn" href="mailto:${CONTACT.mail}?subject=${encodeURIComponent('المكتبة القانونية - مراسلة')}">✉️ مراسلة بالبريد الإلكتروني</a><a class="btn" href="tel:${CONTACT.phone}">📞 اتصال ${CONTACT.phone}</a></div><div class="shm" style="margin:14px 0 0">${CONTACT.mail}</div>`)}
function filterSheet(open){const sc=$('.fl')?$('.fl').scrollTop:0;
 const body=FA.map(([k,l,ic])=>{const c={};D.forEach(d=>{if(match(d,k)&&qm(d))c[d[k]]=(c[d[k]]||0)+1});const o=Object.entries(c).sort((a,b)=>b[1]-a[1]);if(S.f[k]&&!c[S.f[k]])o.unshift([S.f[k],0]);
  return `<details ${open==k?'open':''}><summary><span class="ficn">${svg(ic,'sm')} ${l}</span><b>${S.f[k]||'الكل'}</b></summary><div class="opts">${o.map(([v,n])=>`<button class="opt ${S.f[k]==v?'on':''}" data-act="fset" data-k="${k}" data-v="${v}">${v}<i>${n}</i></button>`).join('')}</div></details>`}).join('');
 sheet(`<div class="shh"><h2 class="sht">تصفية النتائج</h2><button class="lnk" data-act="fclear2">مسح الكل</button></div><div class="fl">${body}</div><button class="btn pri wide" data-act="close">عرض ${list().length} نتيجة</button>`);
 const f=$('.fl');if(f)f.scrollTop=sc}
function groupSheet(){sheet('<h2 class="sht">تصفّح حسب</h2>'+FA.map(([k,l,ic])=>`<button class="mrow ${S.g==k?'on':''}" data-act="gset" data-k="${k}"><span class="ficn">${svg(ic,'sm')} ${l}</span><span>${S.g==k?'✓':''}</span></button>`).join(''))}
function addRec(id){REC=[id,...REC.filter(x=>x!=id)].slice(0,40);sv('rec',REC)}
function copy(t){if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('تم نسخ الرابط'),()=>toast(t));else toast(t)}
function applyTheme(){const r=document.documentElement;TH=='auto'?r.removeAttribute('data-theme'):r.setAttribute('data-theme',TH);$('#theme').dataset.t=TH}
function go(tab){S.sect=null;if(tab=='fav')S.cl=null;if(LVTABS.includes(tab)&&typeof LV!='undefined'){LV.stack=[];LV.cur=null}S.tab=tab;S.n=40;render();scrollTo(0,0)}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,id=el.dataset.id,k=el.dataset.k,v=el.dataset.v;
 if(a=='rec'){addRec(id);if(el.dataset.dl)dlFeedback(el);return}
 if(a=='fill'&&typeof fillOpen=='undefined'){toast('حدّث الصفحة (إعادة تحميل كاملة) ثم أعد المحاولة',3500);return}
 if(a=='open')itemSheet(id);
 else if(a=='fav'){const i=FAV.indexOf(id);i<0?FAV.push(id):FAV.splice(i,1);sv('fav',FAV);if(navigator.vibrate)navigator.vibrate(8);render()}
 else if(a=='tab')go(el.dataset.tab);
 else if(a=='cat'){S.f[S.g]=v;S.tab='all';S.n=40;render();scrollTo(0,0)}
 else if(a=='ftype'){S.f.t=v;S.n=40;render()}
 else if(a=='rm'){S.f[k]='';render()}
 else if(a=='fclear'){S.f={t:S.f.t,b:'',p:'',s:'',j:''};render()}
 else if(a=='fclear2'){S.f={t:'',b:'',p:'',s:'',j:''};if(S.tab=='home')S.tab='all';render();filterSheet()}
 else if(a=='filters')filterSheet('b');
 else if(a=='fset'){S.f[k]=S.f[k]==v?'':v;S.n=40;if(S.tab=='home')S.tab='all';render();filterSheet(k)}
 else if(a=='gmenu')groupSheet();
 else if(a=='gset'){S.g=k;closeSheet();render()}
 else if(a=='copy'){shCopy(shItemUrl(id))}
 else if(a=='share'){shItem(id)}
 else if(a=='recclr'){REC=[];sv('rec',REC);render()}
 else if(a=='theme'){TH=TH=='auto'?'dark':TH=='dark'?'light':'auto';sv('theme',TH);applyTheme()}
 else if(a=='clr'){$('#q').value='';S.q='';render()}
 else if(a=='contact')contactSheet();
 else if(a=='close')closeSheet()});
$('#q').addEventListener('input',e=>{S.q=e.target.value;S.n=40;if(S.q.trim()&&S.tab=='home')S.tab='all';render()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')closeSheet()});
$('#q').placeholder='ابحث في '+(D.length+(typeof FORMS_BONUS!='undefined'?FORMS_BONUS:0))+' صيغة…';$('#cnt').textContent='صحف وصيغ ونماذج · '+(D.length+(typeof FORMS_BONUS!='undefined'?FORMS_BONUS:0))+' ملفاً';
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(e){}}).catch(()=>{});
const v=$('#ver');if(v)v.textContent='الإصدار '+APP.version;
applyTheme();render();
