'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const canonical = $('link[rel=canonical]').href;
const landing = new URL(location.href);
let lang = Number(landing.searchParams.get('lang')==='en');
const now = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part = id => +now.find(f => f.type===id).value;
const isFestival = part('year')===2027 && part('month')===1 && part('day')>=18 && part('day')<=24;
const dayParam = Number(landing.searchParams.get('day'));
let active = dayParam>=18 && dayParam<=24 && Number.isInteger(dayParam) ? dayParam-18 : isFestival?part('day')-18:0;
const tr = (ml,en) => lang?en:ml;
const venue = ['കളത്തിൽ ശ്രീ വേട്ടയ്ക്കൊരുമകൻ ക്ഷേത്രം, എടത്തല, ആലുവ, കേരളം','Kalathil Sree Vettakkorumakan Temple, Edathala, Aluva, Kerala, India'];
const title = ['പാട്ടും പന്തീരായിരവും','Pattum Pantheerayiravum'];
const fixed = all('[data-en]').map(el=>[el,el.textContent,el.dataset.en]);
const labels = all('[data-label]').map(el=>[el,el.getAttribute('aria-label'),el.dataset.label]);
const alts = all('[data-en-alt]').map(el=>[el,el.alt,el.dataset.enAlt]);
function make(tag, cls, text){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
}
function dayName(i) {
  return tr('ജനുവരി '+(18+i)+' · '+ceremonies[i].day[0],ceremonies[i].day[1]+', '+(18+i)+' January');
}
function renderTime(input){
  if(input==='usual')return [tr('ദിവസവും','Daily')];
  if(input==='after')return [tr('തുടർന്ന്','Next')];
  if(input==='end')return [tr('അവസാനം','Finally')];
  if(input==='7.00')return ['7.00'];
  const [h,m]=input.split(':').map(Number);
  const time=(h%12||12)+'.'+String(m).padStart(2,'0');
  if(lang)return [time+(h>=12?' pm':' am')];
  return [time,h<12?'രാവിലെ':h===12?'ഉച്ചയ്ക്ക്':h<16?'ഉച്ചയ്ക്ക്':h<19?'വൈകിട്ട്':'രാത്രി'];
}
let fullWeek=landing.searchParams.get('view')==='week';
let viewedDay=active;
const byDay=i=>canonical+'?day='+(18+i)+(lang?'&lang=en':'')+'#programme';
const noticeUrl=()=>canonical+'?notice=pattu2027'+(lang?'&lang=en':'');
function icon(id) {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use=document.createElementNS(svg.namespaceURI,'use');
  svg.setAttribute('class','ico');
  svg.setAttribute('aria-hidden','true');
  use.setAttribute('href','#'+id);
  svg.append(use);
  return svg;
}
function shareHref(i) {
  const specific=Number.isInteger(i);
  const date=specific?dayName(i)+' 2027':tr('2027 ജനുവരി 18 മുതൽ 24 വരെ','18–24 January 2027');
  const subject=specific?highlights[i][lang]:tr('ഉത്സവ അറിയിപ്പും ഏഴു ദിവസത്തെ പരിപാടികളും','Festival notice and daily programme');
  const message=[title[lang],tr('കളത്തിൽ ശ്രീ വേട്ടയ്ക്കൊരുമകൻ ക്ഷേത്രം, എടത്തല','Kalathil Sree Vettakkorumakan Temple, Edathala'),date,'',subject,specific?byDay(i):noticeUrl()].join('\n');
  return 'https://wa.me/?text='+encodeURIComponent(message);
}
function share(i) {
  const specific=Number.isInteger(i);
  $('#share-caption').textContent=specific?dayName(i)+' · 2027':title[lang]+' · 2027';
  $('#shareTitle').textContent=specific?tr('പരിപാടികൾ പങ്കിടുക','Share day’s programme'):tr('അറിയിപ്പ് പങ്കിടുക','Share notice');
  $('#share .whatsapp').href=shareHref(i);
  $('#shareurl').value=specific?byDay(i):noticeUrl();
  $('#feedback').textContent='';
  $('#shareurl').hidden=true;
}
function control(svg,label,action){
  const b=make('button','textbtn');
  b.append(icon(svg),make('span','',label));
  b.addEventListener('click',action);
  return b;
}
function daySheet(i){
  const day=ceremonies[i];
  const sheet=make('section','day-sheet');
  sheet.id='jan'+(18+i);
  const head=make('div','date-header');
  const label=make('div','date-label');
  const heading=make('h3','',dayName(i));
  heading.id='heading'+i;
  sheet.setAttribute('aria-labelledby',heading.id);
  label.append(heading,make('p','star',tr('1202 മകരം '+(i+4),'Makaram '+(i+4)+', 1202')+'  ·  '+day.star[lang]));
  const controls=make('div','day-tools');
  controls.append(control('save',tr('കലണ്ടറിൽ ചേർക്കുക','Add to calendar'),()=>openDialog('calendar',i)),
    control('send',tr('പങ്കിടുക','Share day'),()=>openDialog('share',i)));
  head.append(label,controls);
  const list=make('ol','schedule');
  day.events.forEach(ev=>{
    const [clock,period]=renderTime(ev.time);
    const timed=/^\d/.test(clock);
    const item=make('li',timed?'timed':'sequence');
    if(i===6 && ev.title[0].includes('നാളീകേരമേറ്'))item.classList.add('peak');
    const time=make('div','time',clock);
    if(period)time.append(make('small','',period));
    const text=make('div','event');
    text.append(make('b','',ev.title[lang]));
    if(ev.note[lang])text.append(make('p','',ev.note[lang]));
    item.append(time,text);
    list.append(item);
  });
  sheet.append(head,list);
  return sheet;
}
function mark(i){
  viewedDay=i;
  all('#tabs button').forEach((b,n)=>{
    b.setAttribute('aria-pressed',String(n===i));
    b.tabIndex=n===i?0:-1;
  });
}
function renderDays(){
  $('#week').setAttribute('aria-pressed',String(fullWeek));
  $('#week span').textContent=fullWeek?tr('ഒരു ദിവസം','Single day'):tr('ഏഴു ദിവസവും','All seven days');
  $('#week use').setAttribute('href',fullWeek?'#cal':'#list');
  $('#panel').replaceChildren(...(fullWeek?ceremonies.map((d,i)=>daySheet(i)):[daySheet(active)]));
  $('#prev-day').hidden=active===0;
  $('#next-day').hidden=active===6;
  $('.nextrow').hidden=fullWeek;
  const shortDate=i=>tr('ജനുവരി '+(18+i),(18+i)+' January');
  $('#prev-day span').textContent=active>0?shortDate(active-1):'';
  $('#next-day span').textContent=active<6?shortDate(active+1):'';
  mark(active);
}
function scrollDay(i){
  const top=$('#jan'+(i+18)).getBoundingClientRect().top+scrollY-$('.date-nav').offsetHeight;
  window.scrollTo({top:Math.round(top),behavior:'instant'});
}
function selectDay(i,focus=false){
  const stuck=$('.programme-inner').getBoundingClientRect().top<0;
  active=i;
  if(fullWeek)mark(i);else renderDays();
  if(focus)$('#date'+i).focus({preventScroll:true});
  if(fullWeek||stuck||focus)scrollDay(i);
  syncAddress();
}
function syncAddress(target='#programme'){
  const u=new URL(location.href);
  if(lang)u.searchParams.set('lang','en');else u.searchParams.delete('lang');
  if(fullWeek)u.searchParams.set('view','week');else u.searchParams.delete('view');
  u.hash=target;
  if(target==='#home'&&active===0)u.searchParams.delete('day');
  else u.searchParams.set('day',18+active);
  history.replaceState(null,'',u);
}
function jumpDay(i){
  active=i;
  fullWeek=false;
  renderDays();
  const u=new URL(location.href);
  u.hash='programme';
  if(location.hash!=='#programme')history.pushState(null,'',u);
  syncAddress();
  $('#programme').scrollIntoView({behavior:'instant'});
  $('#date'+active).focus({preventScroll:true});
}
window.addEventListener('popstate',()=>{
  const target=new URL(location.href);
  const restored=Number(target.searchParams.get('day'));
  const idx=Number.isInteger(restored)&&restored>=18&&restored<=24?restored-18:isFestival?part('day')-18:0;
  const nextLang=Number(target.searchParams.get('lang')==='en');
  const nextWeek=target.searchParams.get('view')==='week';
  if(idx===active&&nextLang===lang&&nextWeek===fullWeek)return;
  active=idx;
  lang=nextLang;
  fullWeek=nextWeek;
  renderLanguage();
});
function renderLanguage(){
  document.documentElement.lang=lang?'en':'ml';
  document.title=title[lang]+' 2027 | '+venue[lang];
  fixed.forEach(([el,ml,en])=>el.textContent=tr(ml,en));
  labels.forEach(([el,ml,en])=>el.setAttribute('aria-label',tr(ml,en)));
  alts.forEach(([el,ml,en])=>el.alt=tr(ml,en));
  for(const label of all('#language span,#second-language')){
    label.lang=lang?'ml':'en';
    label.textContent=tr('English','മലയാളം');
  }
  $('#tabs').replaceChildren(...ceremonies.map((day,i)=>{
    const btn=make('button');
    btn.id='date'+i;
    btn.setAttribute('aria-controls','panel');
    btn.setAttribute('aria-label',dayName(i));
    btn.append(make('strong','',String(i+18)),make('span','weekday',day.short[lang]),make('span','weekday-mini',tr(['തി','ചൊ','ബു','വ്യാ','വെ','ശ','ഞാ'][i],day.short[1])));
    btn.addEventListener('click',()=>selectDay(i));
    return btn;
  }));
  renderDays();
  $('#notice-list').replaceChildren(...offerings.map(o=>{
    const item=make('article');
    item.append(make('h3','',o.heading[lang]),make('p','',o.body[lang]));
    if(o.day!==undefined){
      const link=make('a','textbtn',dayName(o.day));
      link.href='?day='+(o.day+18)+(lang?'&lang=en':'')+'#programme';
      link.append(icon('right'));
      link.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();jumpDay(o.day)}});
      item.append(link);
    }
    return item;
  }));
  $('footer .whatsapp').href=shareHref();
  $('#finalday').href='?day=24'+(lang?'&lang=en':'')+'#programme';
}
all('#language,#second-language').forEach(b=>b.addEventListener('click',()=>{
  lang=1-lang;
  active=viewedDay;
  renderLanguage();
  const target=b.id==='language'?'#home':'#programme';
  syncAddress(target);
  $(target).scrollIntoView({behavior:'instant'});
}));
$('#week').addEventListener('click',()=>{
  active=viewedDay;
  fullWeek=!fullWeek;
  renderDays();
  syncAddress();
  scrollDay(active);
});
$('#tabs').addEventListener('keydown',e=>{
  const idx={ArrowLeft:(viewedDay+6)%7,ArrowRight:(viewedDay+1)%7,Home:0,End:6}[e.key];
  if(typeof idx==='number'){e.preventDefault();selectDay(idx,true)}
});
$('#prev-day').addEventListener('click',()=>selectDay(Math.max(0,active-1),true));
$('#next-day').addEventListener('click',()=>selectDay(Math.min(6,active+1),true));
$('#finalday').addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();jumpDay(6)}});
let scrollPending=false;
window.addEventListener('scroll',()=>{
  if(!fullWeek||scrollPending)return;
  scrollPending=true;
  requestAnimationFrame(()=>{
    scrollPending=false;
    if(!fullWeek)return;
    const threshold=$('.date-nav').offsetHeight+35;
    let current=0;
    all('.day-sheet').forEach((sheet,i)=>{if(sheet.getBoundingClientRect().top<=threshold)current=i});
    if(current!==viewedDay)mark(current);
  });
},{passive:true});
let previousUrl;
const escapeICS = text => text.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;').replace(/\r?\n/g,'\\n');
function fold(line){
  const enc=new TextEncoder();
  let len=0,result='';
  for(const cp of line){
    const n=enc.encode(cp).length;
    if(len+n>74){result+='\r\n ';len=1}
    len+=n; result+=cp;
  }
  return result;
}
function calendar(i){
  const d=18+i;
  const first='202701'+d,last='202701'+(d+1);
  const day=ceremonies[i];
  const name=title[lang]+' · '+tr('എടത്തല','Edathala');
  const link=canonical+'?day='+d+(lang?'&lang=en':'')+'#programme';
  const description=day.events.map(ev=>{
    const [number,period]=renderTime(ev.time);
    return (period?period+' ':'')+number+' · '+ev.title[lang]+(i===4&&ev.note[lang]?' ('+ev.note[lang]+')':'');
  }).join('\n')+'\n\n'+tr('ഇന്ത്യൻ സമയം','India Standard Time')+'\n'+link;
  const fullLocation=venue[lang];
  const google = new URL('https://calendar.google.com/calendar/render');
  google.search=new URLSearchParams({action:'TEMPLATE',text:name,dates:first+'/'+last,details:description,location:fullLocation,ctz:'Asia/Kolkata'}).toString();
  if(google.href.length>1850){
    google.searchParams.set('details',(i===4?tr('ലക്ഷാർച്ചന · രാവിലെ 6.30–12.00, വൈകിട്ട് 4.00–6.30','Laksharchana · 6.30 am–noon and 4.00–6.30 pm')+'\n':'')+dayName(i)+' · '+day.star[lang]+'\n'+tr('ഈ ദിവസത്തെ പരിപാടികൾ','Programme for this day')+'\n'+link);
  }
  $('#gcal').href=google.href;
  $('#caldate').textContent=dayName(i)+' · 2027';
  const contents=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Edathala//Pattu 2027//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:pattu-'+first+'@'+new URL(canonical).hostname,'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART;VALUE=DATE:'+first,'DTEND;VALUE=DATE:'+last,'SUMMARY:'+escapeICS(name),'LOCATION:'+escapeICS(fullLocation),'DESCRIPTION:'+escapeICS(description),'URL:'+link,'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
  if(previousUrl) URL.revokeObjectURL(previousUrl);
  previousUrl=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'}));
  $('#ics').href=previousUrl;
  $('#ics').download='Edathala-'+first+'.ics';
}
function openDialog(id,i){
  if(id==='calendar')calendar(i);
  if(id==='share')share(i);
  const dlg=document.getElementById(id);
  dlg.showModal();
  dlg.scrollTop=0;
  dlg.querySelector('[data-close]').focus({preventScroll:true});
}
all('[data-open]').forEach(b=>b.addEventListener('click',()=>openDialog(b.dataset.open)));
all('[data-close], [data-programme]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
all('dialog').forEach(d=>d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
}));
$('#copy-link').addEventListener('click',async()=>{
  const input=$('#shareurl');
  try{
    await navigator.clipboard.writeText(input.value);
    $('#feedback').textContent=tr('ലിങ്ക് പകർത്തി','Link copied');
  }catch{
    input.hidden=false;
    input.focus();
    input.select();
    $('#feedback').textContent=tr('ലിങ്ക് തിരഞ്ഞെടുത്ത് പകർത്തുക','Select the link and copy it.');
  }
});
const bell=$('#chime');
let ringTimer;
$('#bell').addEventListener('click',()=>{
  bell.currentTime=0;
  bell.play().catch(err=>{if(err.name!=='AbortError'){bell.controls=true;bell.className='manual'}});
  const hero=$('.cover');
  clearTimeout(ringTimer);
  hero.classList.remove('ringing');
  void hero.offsetWidth;
  hero.classList.add('ringing');
  ringTimer=setTimeout(()=>hero.classList.remove('ringing'),1850);
});
renderLanguage();
if(landing.hash==='#programme'||(!landing.hash&&Number.isInteger(dayParam)&&dayParam>=18&&dayParam<=24)){
  document.fonts.ready.then(()=>{
    if(location.hash&&location.hash!=='#programme')return;
    if(fullWeek&&active>0)scrollDay(active);
    else $('#programme').scrollIntoView({behavior:'instant'});
  });
}
