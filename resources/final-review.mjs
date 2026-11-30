import fs from 'node:fs';
import path from 'node:path';
import {escape as E} from './knowledge-markdown.mjs';
import {renderReview as renderArticle} from './review-markdown.mjs';
import {shell} from './ui-shell.mjs';
import {decodeHTML} from 'entities';
import {createHash} from 'node:crypto';

export const reviewDirectory='notes/mathematical-notes/calculus/final-review';
export const reviewWeeks=[
 ['Limits & continuity','极限与连续',1,4],
 ['Sequences & completeness','数列与完备性',5,7],
 ['Differentiation','导数与微分',8,10],
 ['Mean value & Newton','中值定理与 Newton 方法',11,14],
 ['Riemann integration & FTC','Riemann 积分与微积分基本定理',15,18],
 ['Integral applications & logarithm','积分应用与对数',19,23],
 ['Exponential & inverse functions','指数与反函数',24,27],
 ['L’Hôpital & Taylor','L’Hôpital 法则与 Taylor 公式',28,31],
 ['Integration techniques','积分技巧',32,37],
 ['Improper integrals','反常积分',38,43],
 ['Numerical series','数项级数',44,46],
 ['First-order ODEs','一阶微分方程',47,49]
].map(([title,chinese,first,last],i)=>({week:i+1,title,chinese,first,last,slug:'week'+String(i+1).padStart(2,'0')}));
export const addedFinalReviewFiles=new Set([
 ...reviewWeeks.flatMap(w=>['html','md'].map(ext=>`${reviewDirectory}/${w.slug}.${ext}`)),
 ...reviewWeeks.flatMap(w=>[`${reviewDirectory}/figures/${w.slug}.png`,`${reviewDirectory}/${w.slug}.pdf`]),
 ...['index.html','all.html','all.md','MAT1011-final-review.pdf'].map(f=>`${reviewDirectory}/${f}`)
]);
const range=w=>`Lectures ${w.first}–${w.last}`;
const explanation='周次按 Lecture 主题推定，并非官方课表。以课件编号核对内容；正文沿用课程英文术语。';
export function buildFinalReview(root){
 const read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r\n','\n');
 const version=name=>createHash('sha256').update(read('resources/assets/'+name)).digest('hex').slice(0,12);
 const save=(f,v)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),f.endsWith('.html')?unify(f,v):v)};
 function unify(file,html){
  let body=html.match(/<main>([\s\S]*?)<\/main>/)[1];
  const title=file.endsWith('/index.html')?'MAT1011 · Final Review':file.endsWith('/all.html')?'MAT1011 · Final Review · Complete notes':'MAT1011 · '+decodeHTML(body.match(/<h1>([\s\S]*?)<\/h1>/)[1]);
  const toc=body.match(/<nav class="contents"[\s\S]*?<\/nav>/)?.[0]||'';
  body=body.replace(/<nav class="contents"[\s\S]*?<\/nav>/,'').replace(/<h1[^>]*>[\s\S]*?<\/h1>/,'');
  if(file.endsWith('/index.html'))body=body.replace('<p>Definitions · hypotheses · worked examples · short proofs</p>','<p class="review-key"><span class="statement">定义与定理</span><span class="example">例题与练习</span><span class="remark">备注与易错点</span><span class="proof">证明</span></p><p class="meta">12 幅数学示意图 · 每周 2–3 页 · 可逐周下载 PDF</p>');
  return shell({title,body:'<div class="final-review">'+body+'<p class="review-date">MAT1011 · Revision notes · 2026-11-30</p></div>',url:'/en/'+file,kind:toc?'article':'directory',toc,head:'<meta name="description" content="MAT1011 final revision: 12 concise weeks, Lectures 1–49, worked examples and proof sketches."><link rel="stylesheet" href="/en/resources/assets/katex/katex.min.css"><link rel="stylesheet" href="/en/resources/assets/final-review.css?v='+version('final-review.css')+'">',scripts:['/en/resources/assets/final-review.js?v='+version('final-review.js')]});
 }
 const prefix='/en/'+reviewDirectory+'/';
 const source=w=>read('resources/content/final-review/'+w.slug+'.md');
 const weeks=reviewWeeks.map(w=>({...w,body:source(w)}));
 const head=(title)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="MAT1011 final revision: 12 concise weeks, Lectures 1–49, worked examples and proof sketches."><title>${E(title)} · MAT1011 Final Review</title><link rel="stylesheet" href="/en/resources/assets/katex/katex.min.css"><link rel="stylesheet" href="/en/resources/assets/final-review.css"><script src="/en/resources/assets/final-review.js" defer></script></head><body><main><nav class="topnav" aria-label="Navigation"><a href="/en/notes/mathematical-notes/page.html">课程笔记</a><a href="${prefix}">MAT1011 · Final Review</a><a href="${prefix}all.html">整册阅读</a><a href="${prefix}MAT1011-final-review.pdf">下载 PDF</a><button type="button" data-print>打印</button></nav>`;
 const foot='</main><footer>Jiayu Chen · MAT1011 · Revision notes · 2026-11-30</footer></body></html>\n';
 const toc=contents=>'<nav class="contents" aria-label="On this page">'+contents.map(c=>`<a href="#${E(c.id)}">${E(c.label)}</a>`).join('')+'</nav>';
 for(const w of weeks){
  const rendered=renderArticle(w.body),prev=weeks[w.week-2],next=weeks[w.week];
  const title=`Week ${w.week} · ${w.title}`;
  const nav='<nav class="weeknav" aria-label="Weeks">'+(prev?`<a rel="prev" href="${prev.slug}.html">← Week ${prev.week}</a>`:'<span></span>')+`<a href="index.html">全部 12 周</a>`+(next?`<a rel="next" href="${next.slug}.html">Week ${next.week} →</a>`:'<span></span>')+'</nav>';
  save(`${reviewDirectory}/${w.slug}.md`,w.body);
  save(`${reviewDirectory}/${w.slug}.html`,head(title)+`<header><p class="eyebrow">${range(w)} · FINAL REVISION</p><h1>${E(title)}</h1><p class="chinese" lang="zh-CN">${E(w.chinese)}</p><p class="meta" lang="zh-CN">${explanation}</p></header>`+toc(rendered.contents)+`<article>${rendered.html}</article>`+nav+`<p class="source"><a href="${w.slug}.pdf">本周 PDF</a> · <a href="${w.slug}.md" download>Markdown 源文</a> · <a href="/en/notes/mathematical-notes/weekly.html?course=calculus&amp;type=html">周次入口</a></p>`+foot);
 }
 const all='# MAT1011 · Final Review\n\nLectures 1–49. Twelve topic-based revision weeks; week numbers are inferred, not the official timetable. Prepared for final revision, with selected homework examples and proof sketches.\n\n'+weeks.map(w=>`# Week ${w.week} · ${w.title}\n\n${w.body.trim()}\n`).join('\n');
 save(`${reviewDirectory}/all.md`,all);
 const rendered=renderArticle(all);
 save(`${reviewDirectory}/all.html`,head('Complete notes')+`<p class="meta" lang="zh-CN">${explanation} PDF 与网页正文一致；点击打印可另存 PDF。</p>`+`<nav class="contents" aria-label="Weeks">`+weeks.map(w=>`<a href="#week-${w.week}-${w.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}">Week ${w.week}</a>`).join('')+`</nav><article class="complete">${rendered.html}</article><p><a href="all.md" download>整册 Markdown</a></p>`+foot);
 const cards=weeks.map(w=>`<li><a href="${w.slug}.html"><span class="weeknumber">Week ${String(w.week).padStart(2,'0')}</span><strong>${E(w.chinese)}</strong><span>${E(w.title)}</span><small>${range(w)}</small></a></li>`).join('');
 const readMethod='<section class="method" lang="zh-CN"><h2>复习时怎么用</h2><p>先盖住推导做一遍，再检查定理条件、端点和定义域。写证明时保留量词与关键估计；计算题先选方法，再动笔。</p><p>精选作业按原题号标注，解答经过压缩。Homework 5 禁用 FTC 的限制仍保留；本文不是考试范围声明。</p></section>';
 save(`${reviewDirectory}/index.html`,head('12-week revision notes')+`<header><p class="eyebrow">CUHK-SHENZH · LECTURES 1–49</p><h1>MAT1011<br>Final Review</h1><p class="chinese" lang="zh-CN">12 周微积分复习笔记</p><p class="meta" lang="zh-CN">${explanation}</p><p>Definitions · hypotheses · worked examples · short proofs</p><p class="downloads"><a href="all.html">整册阅读</a><a href="MAT1011-final-review.pdf">下载整册 PDF</a><a href="all.md" download>Markdown</a></p></header><ol class="weekgrid">${cards}</ol>`+readMethod+`<section class="method"><h2>课件对应</h2><p lang="zh-CN">按本地 Lecture1–Lecture49 课件整理。Lecture46 文件封面误写 Lecture45，此处按文件顺序编号。原有第 1–5 周笔记仍可从下方访问。</p><p>${[1,2,3,4,5].map(n=>`<a href="../MAweek${n}.html">旧版 Week ${n}</a>`).join(' · ')}</p></section>`+foot);
}
