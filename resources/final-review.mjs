import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {escape as E} from './knowledge-markdown.mjs';
import {renderReview} from './review-markdown.mjs';
import {shell} from './ui-shell.mjs';

export const reviewDirectory='notes/mathematical-notes/calculus/final-review';
export const reviewWeeks=[
 ['Limits & continuity','极限与连续',1,4],['Sequences & completeness','数列与完备性',5,7],
 ['Differentiation','导数与微分',8,10],['Mean value & Newton','中值定理与 Newton 方法',11,14],
 ['Riemann integration & FTC','Riemann 积分与微积分基本定理',15,18],['Integral applications & logarithm','积分应用与对数',19,23],
 ['Exponential & inverse functions','指数与反函数',24,27],['L’Hôpital & Taylor','L’Hôpital 法则与 Taylor 公式',28,31],
 ['Integration techniques','积分技巧',32,37],['Improper integrals','反常积分',38,43],['Numerical series','数项级数',44,46],['First-order ODEs','一阶微分方程',47,49]
].map(([title,chinese,first,last],i)=>({week:i+1,title,chinese,first,last,slug:'week'+String(i+1).padStart(2,'0')}));
export const addedFinalReviewFiles=new Set([
 ...reviewWeeks.flatMap(w=>['html','md','pdf'].map(ext=>`${reviewDirectory}/${w.slug}.${ext}`)),
 ...reviewWeeks.map(w=>`${reviewDirectory}/figures/${w.slug}.png`),
 ...['index.html','all.html','all.md','MAT1011-final-review.pdf'].map(f=>`${reviewDirectory}/${f}`)
]);
export function buildFinalReview(root){
 const read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r\n','\n');
 const asset=name=>'/en/resources/assets/'+name+'?v='+createHash('sha256').update(read('resources/assets/'+name)).digest('hex').slice(0,12);
 const save=(file,value)=>{fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});fs.writeFileSync(path.join(root,file),value)};
 const prefix='/en/'+reviewDirectory+'/';
 const toc=contents=>'<ul>'+contents.map(c=>`<li><a href="#${E(c.id)}">${E(c.label)}</a></li>`).join('')+'</ul>';
 const page=(file,title,body,contents=[])=>shell({title,url:prefix+file,kind:contents.length?'article':'directory',body:'<div class="final-review">'+body+'</div>',toc:contents.length?toc(contents):'',head:'<link rel="stylesheet" href="/en/resources/assets/katex/katex.min.css"><link rel="stylesheet" href="'+asset('final-review.css')+'">',scripts:[asset('final-review.js')]});
 const options=w=>'<details class="note-options"><summary>资料</summary><nav aria-label="Note formats">'+(w?`<a href="${w.slug}.pdf">本周 PDF</a>`:'')+`<a href="MAT1011-final-review.pdf">整册 PDF</a><a href="${w?w.slug:'all'}.md" download>Markdown 源文</a><button type="button" data-print>打印</button></nav></details>`;
 const weeks=reviewWeeks.map(w=>({...w,body:read('resources/content/final-review/'+w.slug+'.md')}));
 for(const w of weeks){
  const rendered=renderReview(w.body),previous=weeks[w.week-2],next=weeks[w.week];
  const navigation='<nav class="weeknav" aria-label="Weeks">'+(previous?`<a rel="prev" href="${previous.slug}.html">← Week ${previous.week}</a>`:'<span></span>')+'<a href="index.html">课程目录</a>'+(next?`<a rel="next" href="${next.slug}.html">Week ${next.week} →</a>`:'<span></span>')+'</nav>';
  save(`${reviewDirectory}/${w.slug}.md`,w.body);
  save(`${reviewDirectory}/${w.slug}.html`,page(w.slug+'.html',`Week ${w.week} · ${w.title}`,`<div class="review-meta"><span>MAT1011 · Lectures ${w.first}–${w.last}</span>${options(w)}</div><article>${rendered.html}</article>`+navigation,rendered.contents));
 }
 const all='# MAT1011 · Final Review\n\nLectures 1–49. Week numbers group topics and are not the official timetable.\n\n'+weeks.map(w=>`# Week ${w.week} · ${w.title}\n\n${w.body.trim()}\n`).join('\n');
 save(`${reviewDirectory}/all.md`,all);
 const allRendered=renderReview(all),weekContents=weeks.map(w=>({id:'week-'+w.week+'-'+w.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),label:'Week '+w.week+' · '+w.chinese}));
 save(`${reviewDirectory}/all.html`,page('all.html','MAT1011 · 复习讲义',options()+`<article class="complete">${allRendered.html.replace(/^<h1[^>]*>[\s\S]*?<\/h1>/,'')}</article>`,weekContents));
 const rows=weeks.map(w=>`<li><a href="${w.slug}.html"><span class="weeknumber">${String(w.week).padStart(2,'0')}</span><span>${E(w.chinese)}</span></a><small>Lectures ${w.first}–${w.last}</small></li>`).join('');
 const archive='<details class="review-archive"><summary>课件说明与旧版笔记</summary><p>周次按课件主题推定。Lecture46 文件封面误写 Lecture45，此处按文件顺序编号。Homework 5 保留禁用 FTC 的题目要求。</p><p>'+[1,2,3,4,5].map(n=>`<a href="../MAweek${n}.html">旧版 Week ${n}</a>`).join(' · ')+'</p></details>';
 save(`${reviewDirectory}/index.html`,page('','MAT1011 · 微积分',`<p class="review-intro">期末复习讲义 · Lectures 1–49</p><p class="review-downloads"><a href="all.html">整册阅读</a> · <a href="MAT1011-final-review.pdf">PDF 下载</a></p><ol class="weekgrid">${rows}</ol>`+archive));
}
