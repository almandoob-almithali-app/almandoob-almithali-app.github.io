// Reconstructed from the approved preview. Only group buttons already rendered by Pilot.
const groups=[
 ['home','الرئيسية','Home','ہوم',[/^الدور:/,/^تقرير المالك المجمع/]],
 ['operations','التشغيل','Operations','آپریشنز',[/^طلبات المنصات اليومية/,/^الحضور/,/^التقارير$/,/^رسائل المناديب/,/مركز الرفع العام/]],
 ['couriers','المناديب','Couriers','کوریرز',[/^المناديب والمنصات/,/^مستندات المناديب/,/^الوقائع والتقييم/]],
 ['fleet','الأسطول','Fleet','بیڑا',[/^ملف العربيات/,/^الأسطول المؤجر/]],
 ['finance','المالية','Finance','مالیات',[/^كشف المستحقات/,/^المالية —/,/^المالية الموسعة/,/^الفواتير الضريبية/]],
 ['platforms','المنصات','Platforms','پلیٹ فارم',[/^تشغيل منصات/,/^استيراد أداء المنصات/,/^تقارير المنصات/]],
 ['settings','الإعدادات','Settings','ترتیبات',[/^الصلاحيات/,/^صلاحيات الأقسام/,/^إعدادات قواعد الشركة/]],
 ['other','أقسام أخرى','Other sections','دیگر سیکشن',[]],
];
const app=document.getElementById('app');
const mobile=matchMedia('(max-width:820px)');
const sharedLabels={heading:['إدارة التشغيل','Operations management','آپریشنز مینجمنٹ'],nav:['التبويبات الرئيسية والفرعية','Main sections and subsections','اہم اور ذیلی سیکشن'],all:['عرض كل الأقسام','Show all sections','تمام سیکشن دکھائیں']};
let sequence=0;
const create=(tag,cls)=>{const node=document.createElement(tag);node.className=cls;return node;};
const groupFor=label=>groups.find(row=>row[4].some(pattern=>pattern.test(label)))?.[0]??'other';
const text=list=>list[({ar:0,en:1,ur:2})[document.documentElement.lang]??0];
function syncLabels(){
 document.getElementById('pilot-operations-heading').textContent=text(sharedLabels.heading);
 const nav=app.querySelector('.sidebar-nav[data-grouped]');if(!nav)return;
 nav.setAttribute('aria-label',text(sharedLabels.nav));
 for(const item of nav.querySelectorAll('.pilot-nav-group')){
  const row=groups.find(g=>g[0]===item.dataset.group);
  const label=item.querySelector('.pilot-group-name');const next=text(row.slice(1,4));if(label.textContent!==next)label.textContent=next;
 }
 const all=nav.querySelector('.sidebar-all');if(all&&all.textContent!==text(sharedLabels.all))all.textContent=text(sharedLabels.all);
}
function upgrade(){
 const layout=app.querySelector(':scope > .layout');if(!layout)return;
 const aside=layout.querySelector(':scope > .sidebar'); const nav=aside?.querySelector(':scope > .sidebar-nav');
 const toggle=layout.querySelector(':scope > .sidebar-toggle');
 if(!nav||!toggle||nav.dataset.grouped)return;
 const buttons=[...nav.querySelectorAll(':scope > .sidebar-tab:not(.sidebar-all)')];
 const sections=[...layout.querySelectorAll(':scope > .content > section')];
 if(!buttons.length||buttons.length!==sections.length||sections.some(s=>!s.dataset.tabKey))return;
 const entries=buttons.map((button,i)=>({button,key:groupFor(sections[i].dataset.tabKey)}));
 const preferred=entries.find(({button})=>button.getAttribute('aria-current')==='true')?.key
  ??(entries.some(({key})=>key==='operations')?'operations':entries[0].key);
 nav.dataset.grouped='1';nav.id=`pilot-grouped-${++sequence}`;toggle.setAttribute('aria-controls',nav.id);
 for(const [key] of groups){
  const matches=entries.filter(entry=>entry.key===key);if(!matches.length)continue;
  const group=create('div','pilot-nav-group');group.dataset.group=key;
  const trigger=create('button','pilot-group-trigger');trigger.type='button';
  const name=create('span','pilot-group-name');const glyph=create('span','pilot-group-chevron');glyph.textContent='⌄';glyph.setAttribute('aria-hidden','true');trigger.append(name,glyph);
  const children=create('div','pilot-group-subtabs');children.id=`${nav.id}-${key}`;trigger.setAttribute('aria-controls',children.id);
  const activate=open=>{children.hidden=!open;trigger.setAttribute('aria-expanded',String(open));};
  activate(key===preferred);trigger.addEventListener('click',()=>activate(children.hidden));
  for(const {button} of matches){
   children.append(button); // The original Node, event handler, current state and permissions are retained.
   button.addEventListener('click',()=>{if(mobile.matches&&toggle.getAttribute('aria-expanded')==='false')toggle.focus({preventScroll:true});});
  }
  group.append(trigger,children);nav.append(group);
 }
 const all=nav.querySelector('.sidebar-all');if(all)nav.append(all);
 const syncInert=()=>{aside.inert=toggle.getAttribute('aria-expanded')==='false';};
 // The observer's target lives and dies with this rendered sidebar.
 new MutationObserver(syncInert).observe(toggle,{attributes:true,attributeFilter:['aria-expanded']});syncInert();
 aside.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||!mobile.matches||toggle.getAttribute('aria-expanded')!=='true')return;
  event.preventDefault();toggle.click();toggle.focus({preventScroll:true});
 });
 syncLabels();
}
new MutationObserver(upgrade).observe(app,{childList:true});
document.getElementById('lang-switch').addEventListener('change',()=>queueMicrotask(syncLabels));
upgrade();syncLabels();
