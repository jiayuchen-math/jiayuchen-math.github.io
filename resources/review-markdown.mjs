import {createMarkdown,escape} from './knowledge-markdown.mjs';

const markdown=createMarkdown();
const imageRule=markdown.renderer.rules.image;
markdown.renderer.rules.image=(tokens,i,options,env,self)=>{
 const token=tokens[i],src=token.attrGet('src');
 if(!/^figures\/week\d{2}\.png$/.test(src))throw Error('Unexpected review figure: '+src);
 token.attrSet('loading','lazy');
 return '<a href="'+escape(src)+'" target="_blank" rel="noopener" title="Open figure at full size">'+imageRule(tokens,i,options,env,self)+'</a>';
};
markdown.block.ruler.before('fence','review_card',(state,start,end,silent)=>{
 const line=n=>state.src.slice(state.bMarks[n]+state.tShift[n],state.eMarks[n]).trim();
 const match=line(start).match(/^:::\s*\{\.(definition|theorem|example|remark|proof|exercise)(\s+\.web-only)?\}\s*$/);
 if(!match)return false;
 let close=start+1;while(close<end&&line(close)!==':::')close++;
 if(close===end)throw Error('Unclosed review card at line '+(start+1));
 if(silent)return true;
 const tag=match[2]?'details':'section';
 const open=state.push('review_card_open',tag,1);open.block=true;open.attrSet('class',match[2]?'note-index web-only':'note-card '+match[1]);open.map=[start,close+1];
 if(match[2]){const label=state.push('html_block','',0);label.content='<summary>Lecture index</summary>\n'}
 const oldMax=state.lineMax;state.lineMax=close;state.md.block.tokenize(state,start+1,close);state.lineMax=oldMax;
 const shut=state.push('review_card_close',tag,-1);shut.block=true;state.line=close+1;return true;
},{alt:['paragraph','reference','blockquote','list']});
export function renderReview(source){
 const tokens=markdown.parse(source,{}),contents=[],used=new Set();
 for(let i=0;i<tokens.length;i++)if(tokens[i].type==='heading_open'){
  const label=tokens[i+1].content;let id=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section',n=2,base=id;while(used.has(id))id=base+'-'+n++;used.add(id);tokens[i].attrSet('id',id);if(tokens[i].tag==='h2')contents.push({id,label});
 }
 return {html:markdown.renderer.render(tokens,markdown.options,{}),contents};
}
