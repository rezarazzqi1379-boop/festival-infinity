// Editorial concept mockups. All labels are sourced from protected records, never interpolated into markup.
const layouts=new Set(['menu','receipt','mobile','shelf','timeline','comparison','route']);
export function editorialPanels(record){
 const data=record?.body?.visual_v112?.panels;
 if(!Array.isArray(data))return [];
 return data.slice(0,4).filter(p=>p&&layouts.has(p.layout)&&typeof p.title==='string'&&typeof p.subtitle==='string'&&typeof p.note==='string'&&Array.isArray(p.labels)&&p.labels.length===4&&p.labels.every(x=>typeof x==='string'&&x.trim())).map(p=>({...p,labels:p.labels.slice()}));
}
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
export function renderEditorialPanel(p){
 const fig=node('figure',undefined,'editorial-visual');fig.dataset.layout=p.layout;
 const title=node('div',undefined,'ev-heading');title.append(node('span','نمونه پیشنهادی / نه خدمت فعال','ev-kicker'),node('h4',p.title),node('p',p.subtitle));
 const surface=node('div',undefined,'ev-surface');
 const body=node('div',undefined,'ev-items');
 const symbols={menu:['dish','leaf','basket','time'],receipt:['line','line','line','line'],mobile:['query','option','option','check'],shelf:['jar','bottle','box','jar'],timeline:['circle','circle','circle','circle'],comparison:['before','after','cost','check'],route:['entrance','aisle','aisle','exit']};
 for(const [i,label] of p.labels.entries()){
  const item=node('div',undefined,'ev-item');
  const icon=node('span',undefined,'ev-symbol');icon.dataset.symbol=symbols[p.layout][i];icon.setAttribute('aria-hidden','true');
  item.append(icon,node('span',label,'ev-label'));body.append(item);
 }
 surface.append(body);fig.append(title,surface,node('figcaption',p.note));return fig;
}
