const courses={
 "calculus":{name:"Calculus",weeks:{1:{pdf:"MAweek1.pdf",html:"MAweek1.html",exercises:"Homework1.pdf"},2:{pdf:"week2.pdf",html:"MAweek2.html",exercises:"Homework2.pdf"},3:{pdf:"MAweek3.pdf",html:"MAweek3.html",exercises:"Homework3.pdf"},4:{pdf:"MAweek4.pdf",html:"MAweek4.html",exercises:"Homework4.pdf"},5:{pdf:"MAweek5.pdf",html:"MAweek5.html",exercises:"HW5.pdf"}}},
 "linear-algebra":{name:"Linear Algebra",weeks:{1:{pdf:"LAweek1.pdf",html:"LAweek1.html",exercises:"LAexercises1.pdf"},2:{pdf:"LAweek2.pdf",html:"LAweek2.html",exercises:"LAexercises2.pdf"},3:{pdf:"LAweek3.pdf",html:"LAweek3.html",exercises:"LAexercises3.pdf"},4:{pdf:"LAweek4.pdf",html:"LAweek4.html",exercises:"LAexercises4.pdf"},5:{pdf:"LAweek5.pdf",html:"LAweek5.html",exercises:"LAexercises5.pdf"}}}
};
const params=new URLSearchParams(location.search),course=params.get("course")||"calculus",type=params.get("type")||"pdf",data=courses[course];
if(!data){location.replace("/en/notes/mathematical-notes/page.html");}
if(data){
 if(course==='calculus'&&(type==='html'||type==='pdf')){
  data.weeks=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,{...data.weeks[i+1],html:'final-review/week'+String(i+1).padStart(2,'0')+'.html',pdf:'final-review/week'+String(i+1).padStart(2,'0')+'.pdf'}]));
 }
 const base="/en/notes/mathematical-notes/"+(course==="calculus"?"calculus/":"linear-algebra/"),weeks=document.getElementById("weeks");
 if(course==='calculus'){
  const review=document.createElement('p'),link=document.createElement('a');link.href=base+'final-review/';link.textContent='12 周 Final Review · Lectures 1–49 · 整册 PDF';review.appendChild(link);weeks.before(review);
 }
 for(let week=1;week<=12;week++){const files=data.weeks[week]||{},link=document.createElement("a");link.className="week";link.dataset.week=String(week);link.href=files[type]?base+files[type]:"#";if(files[type]&&type!=="html"){link.target="_blank";link.rel="noopener"}weeks.appendChild(link)}
 let previousLanguage;
 const render=()=>{
  const language=document.documentElement.dataset.interfaceLanguage||new URLSearchParams(location.search).get('lang')||'en';if(language===previousLanguage)return;previousLanguage=language;
  const zh=language==='zh',courseName=zh?(course==='calculus'?'微积分':'线性代数'):data.name,typeName=type==='html'?'HTML':type==='exercises'?(zh?'习题':'Exercises'):'PDF';
  document.title=courseName+' · '+typeName+' · Jiayu Chen';
  document.getElementById('title').textContent=courseName;document.getElementById('subtitle').textContent=typeName+' · '+(zh?'每周资料':'Weekly materials');
  document.getElementById('heading').textContent=zh?'可用周次':'Available weeks';document.getElementById('empty').textContent=zh?'这类资料暂未上传。':'No materials are available for this category yet.';
  for(const link of weeks.querySelectorAll('[data-week]'))link.textContent=zh?'第 '+link.dataset.week+' 周':'Week '+link.dataset.week;
 };
 document.addEventListener('interface-language-change',render);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['data-interface-language']});render();
}
