import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {reviewWeeks,reviewDirectory,addedFinalReviewFiles} from './final-review.mjs';
import {renderReview as renderArticle} from './review-markdown.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r\n','\n');
const coverage=JSON.parse(read('resources/data/mat1011-final-coverage.json'));
const pageCounts=JSON.parse(read('resources/data/mat1011-review-pages.json'));
assert.equal(pageCounts.length,12);assert(pageCounts.every(w=>Number.isInteger(w.pages)&&w.pages>=1),'Weekly PDFs have valid page counts');
assert.deepEqual(coverage.flatMap(w=>w.lectures.map(([n])=>n)),Array.from({length:49},(_,i)=>i+1));
assert.equal(reviewWeeks.length,12);
assert.deepEqual(reviewWeeks.flatMap(w=>Array.from({length:w.last-w.first+1},(_,i)=>w.first+i)),Array.from({length:49},(_,i)=>i+1),'Every Lecture covered exactly once');
let formulas=0;
for(const w of reviewWeeks){
 const original=read('resources/content/final-review/'+w.slug+'.md'),html=read(reviewDirectory+'/'+w.slug+'.html');
 assert.equal(read(reviewDirectory+'/'+w.slug+'.md'),original);
 assert(html.includes(renderArticle(original).html),'Full authored review body preserved');
 assert(html.includes(`Lectures ${w.first}–${w.last}`));
 assert(!html.includes('katex-error'));
 assert(!html.includes('&amp;amp;'),'No double-escaped titles');
 assert(html.includes('class="note-card theorem"')||html.includes('class="note-card definition"'),'Core statement cards');
 assert(html.includes('class="note-card example"'),'Worked example cards');
 assert(html.includes(`src="figures/${w.slug}.png"`),'A mathematical figure in each week');
 for(const [lecture,topic] of coverage[w.week-1].lectures){assert(lecture>=w.first&&lecture<=w.last);assert(original.includes(`**L${lecture}:** ${topic}`),'Every lecture route retained');}
 formulas+=[...html.matchAll(/<annotation encoding="application\/x-tex">/g)].length;
 assert(html.includes('Markdown 源文'));
 assert(html.includes('class="portal-topbar"'),'Use the shared site navigation');
 assert(html.includes('id="theme-toggle"')&&html.includes('id="language-toggle"'),'Use shared theme and language controls');
}
assert(formulas>170,'Substantive mathematical content');
for(const f of addedFinalReviewFiles)assert(fs.existsSync(path.join(root,f)),f);
for(const f of [...addedFinalReviewFiles].filter(f=>f.endsWith('.html'))){
 const html=read(f),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length,'No duplicate anchors: '+f);
 for(const match of html.matchAll(/\bhref="([^"]+)"/g)){
  const link=match[1].split('?')[0];
  if(link.startsWith('#'))assert(ids.includes(link.slice(1)),f+' '+link);
  else if(!/^(https?:|\/)/.test(link))assert(fs.existsSync(path.resolve(root,path.dirname(f),decodeURI(link))),f+' '+link);
 }
}
const pdf=fs.readFileSync(path.join(root,reviewDirectory,'MAT1011-final-review.pdf'));assert(pdf.subarray(0,5).toString()==='%PDF-');
console.log(JSON.stringify({finalReview:true,weeks:12,lectures:49,formulas}));
