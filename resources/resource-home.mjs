import {escape as E} from './knowledge-markdown.mjs';
import {compilationRecord} from './editorial-support.mjs';
import {renderRevisionList} from './learning-editorial.mjs';
import {translateEntranceHTML} from './entrance-translations.mjs';

const subjects=[
 ['foundations','基础与逻辑','foundations.html'],
 ['algebra','代数与代数几何','algebra.html'],
 ['analysis','分析、测度与偏微分方程','analysis.html'],
 ['geometry-topology','几何与拓扑','geometry-topology.html'],
 ['number-theory','数论','number-theory.html'],
 ['probability','概率论','probability-dynamics/probability.html'],
 ['combinatorics','组合数学','discrete-mathematics.html'],
 ['dynamics','动力系统','probability-dynamics/dynamics.html'],
 ['category-theory','范畴论','algebra/category-theory.html'],
];

export function resourceHome({areas,revisions,locale='en'}){
 const zh=locale==='zh',say=(en,cn)=>zh?cn:en;
 const link=(url,en,cn)=>`<a href="${E(url)}">${E(say(en,cn))}</a>`;
 const list=rows=>'<ul>'+rows.map(([url,en,cn])=>'<li>'+link(url,en,cn)+'</li>').join('')+'</ul>';
 const references=[
  ['/en/notes/reading-notes/library/catalogue.html','Library','书库','Books, lecture notes and papers.','书籍、讲义与论文'],
  ['/en/resources/encyclopedia/','Encyclopedia','数学百科','Definitions, theorems and examples.','定义、定理与例子'],
  ['/en/resources/terminology/','Terminology','术语译解','English–Chinese mathematical terms.','数学术语中英对照'],
  ['/en/resources/links/','Web resources','网络资源','Courses, archives and tools.','课程、资料网站与工具'],
 ];
 const learning=[
  ['/en/resources/library-paths/','Learning paths','学习路线'],
  ['/en/resources/links/study-advice.html','Study advice','学习建议'],
  ['/en/resources/topics/algebraic-geometry/','Algebraic geometry topics','代数几何专题'],
  ['/en/resources/bookshelf/','My bookshelf','我的书架'],
 ];
 const careers=[
  ['/en/resources/study-careers/','Programs','申请项目'],
  ['/en/resources/study-careers/researchers.html','Researchers','导师目录'],
  ['/en/resources/study-careers/guides.html','Application guides','申请指南'],
  ['/en/resources/study-careers/experiences.html','Application experiences','申请经历'],
  ['/en/resources/study-careers/compare/','Compare programs','项目比较'],
 ];
 const recent=renderRevisionList(revisions);
 const record=compilationRecord({locale,en:'A selected collection of mathematical reading. Sources and review dates are recorded on the individual resource pages.',zh:'整理数学学习资料；来源与核查日期见各条目。'});
 const body=`<section class="resource-home">
<form action="/en/resources/search/" class="hub-search"><label class="resource-search-label" for="hub-q">${say('Search the collection','搜索站内资料')}</label><div><input id="hub-q" name="q" type="search" placeholder="${say('Search concepts, books or authors','搜索概念、书名或作者')}"><button type="submit">${say('Search','搜索')}</button></div></form>
<nav id="reference" aria-label="${say('Reference & Reading','常用资料')}"><dl class="resource-index">${references.map(([url,en,cn,description,descriptionZh])=>`<div><dt>${link(url,en,cn)}</dt><dd>${E(say(description,descriptionZh))}</dd></div>`).join('')}</dl></nav>
<div class="resource-more">
<details id="subjects"><summary>${say('Browse by subject','按学科浏览')}</summary><ul class="resource-subjects">${subjects.map(([id,cn,file])=>'<li>'+link('/en/notes/reading-notes/library/'+file,areas[id].title,cn)+'</li>').join('')}</ul></details>
<details id="learn"><summary>${say('Learn Mathematics','学习与进阶')}</summary>${list(learning)}</details>
<details id="careers"><summary>${say('Study & Careers','升学资料')}</summary>${list(careers)}</details>
<details class="resource-about"><summary>${say('About this collection','关于资料')}</summary>${zh?translateEntranceHTML(recent).html:recent}${record}</details>
</div></section>`;
 return {title:say('Mathematics Resources','数学资源'),body};
}
