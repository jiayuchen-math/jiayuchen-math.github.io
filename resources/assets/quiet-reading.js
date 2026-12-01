/* Move existing controls, preserving their IDs, listeners and form ownership. */
(()=>{
 const zh=()=>document.documentElement.dataset.interfaceLanguage==='zh';
 const summary=(name,en,cn)=>{const node=document.createElement('summary');node.dataset.quietLabel=name;node.dataset.en=en;node.dataset.zh=cn;node.textContent=zh()?cn:en;return node};
 const disclosure=(className,name,en,cn)=>{const node=document.createElement('details');node.className=className;node.append(summary(name,en,cn));return node};
 const top=document.querySelector('.portal-topbar>nav');
 if(top&&!top.querySelector('.quiet-settings')){
  const settings=disclosure('quiet-settings','settings','Aa','Aa');settings.firstElementChild.setAttribute('aria-label','阅读设置 / Reading settings');
  const body=document.createElement('div');body.className='quiet-settings-body';
  for(const control of [document.getElementById('theme-toggle'),document.getElementById('language-toggle'),document.getElementById('language-content-status')])if(control)body.append(control);
  settings.append(body);top.append(settings);
  const home=top.querySelector('a');if(home){home.textContent='Jiayu Chen';home.setAttribute('aria-label','Jiayu Chen · Home')}
 }
 document.querySelectorAll('.portal-nav-section').forEach(section=>{
  const heading=section.querySelector('h2'),list=section.querySelector('ul');if(!heading||!list)return;
  const group=disclosure('quiet-nav-group','nav',heading.textContent,heading.textContent);group.firstElementChild.id=heading.id;group.open=!!list.querySelector('[aria-current=page]');heading.replaceWith(group);group.append(list);
 });
 document.querySelectorAll('.portal-toc').forEach(toc=>{
  const content=toc.querySelector('.portal-toc-inner');if(!content)return;
  const group=disclosure('quiet-contents','contents','Contents','目录');toc.append(group);group.append(content);
 });
 const labels=()=>document.querySelectorAll('[data-quiet-label]:not([data-quiet-label=nav])').forEach(node=>{const next=node.dataset[zh()?'zh':'en'];if(node.textContent!==next)node.textContent=next});
 const preparePdf=anchor=>{
  if(!anchor?.href)return;
  try{
   const url=new URL(anchor.href);
   if(!/^https?:$/.test(url.protocol)||!(/\.pdf$/i.test(decodeURIComponent(url.pathname))||url.hostname==='arxiv.org'&&url.pathname.startsWith('/pdf/')))return;
   anchor.target='_blank';anchor.relList.add('noopener');
  }catch{}
 };
 const compact=()=>{
  observer.disconnect();
  document.querySelectorAll('a[href]').forEach(preparePdf);
  document.querySelectorAll('.entry-actions').forEach(actions=>{
   const buttons=[...actions.querySelectorAll(':scope>button')];if(!buttons.length)return;
   let group=actions.querySelector(':scope>.quiet-entry-tools');if(!group){group=disclosure('quiet-entry-tools','tools','More','更多');actions.append(group)}
   buttons.forEach(button=>group.append(button));
  });
  document.querySelectorAll('form.controls').forEach(form=>{
   if(form.querySelector(':scope>.quiet-filter-tools'))return;
   const nodes=[...form.children].filter(n=>n.matches('.portal-filters,.more-filters,button[type=reset]'));
   if(!nodes.length)return;
   const group=disclosure('quiet-filter-tools','filters','Filters and sorting','筛选与排序');form.append(group);nodes.forEach(node=>group.append(node));
  });
  labels();observer.observe(document.body,{childList:true,subtree:true});
 };
 let queued=false;const observer=new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;compact()})}});
 document.addEventListener('interface-language-change',labels);
 document.addEventListener('click',event=>preparePdf(event.target.closest?.('a[href]')),true);
 document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;const open=document.activeElement?.closest('.quiet-settings[open],.quiet-entry-tools[open],.quiet-filter-tools[open]');if(open){open.open=false;open.firstElementChild.focus()}});
 document.addEventListener('click',event=>{const settings=top?.querySelector('.quiet-settings[open]');if(settings&&!settings.contains(event.target))settings.open=false});
 compact();
})();
