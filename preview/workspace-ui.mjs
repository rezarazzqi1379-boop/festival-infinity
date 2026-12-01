import {workspaceController} from '../src/workspace/controller.mjs';
export function mountWorkspace(client){
 const c=workspaceController(client), get=id=>document.getElementById(id);
 const login=get('login'), form=get('create'), area=get('workspace'), status=get('status'), list=get('records');
 let busy=false,offset=0,current=null;
 const search=document.createElement('input');search.type='search';search.placeholder='جست‌وجو در صفحه فعلی';search.setAttribute('aria-label','جست‌وجو در صفحه فعلی');list.before(search);search.addEventListener('input',()=>{if(current)render(current)});
 async function run(fn){if(busy)return;busy=true;try{await fn()}catch{status.textContent='عملیات ناموفق بود. دسترسی، اتصال یا نسخه رکورد را بررسی کنید.'}finally{busy=false}}
 function clear(){current=null;area.hidden=true;form.hidden=true;list.replaceChildren();login.hidden=false}
 async function refresh(){const data=await c.load(offset);current=data;render(data);login.hidden=true;area.hidden=false;form.hidden=!data.member.canWrite;get('prev').disabled=offset===0;get('next').disabled=data.records.length<100;status.textContent='اطلاعات دریافت شد. صفحه '+(offset/100+1);}
 function render(data){list.replaceChildren();const term=search.value.trim().toLocaleLowerCase('fa');
 for(const record of data.records.filter(r=>[r.id,r.title,r.kind,r.status].some(v=>String(v??'').toLocaleLowerCase('fa').includes(term)))){const li=document.createElement('li');const title=document.createElement('span');title.textContent=record.title;li.append(title);const editorial=record.body?.editorial_fa;if(editorial){li.classList.add('idea-card');const p=document.createElement('p');p.textContent=editorial.description;const pilot=document.createElement('p');pilot.textContent='اجرای آزمایشی و سنجش: '+editorial.pilot_and_metric;li.append(p,pilot)}const detail=document.createElement('details');const summary=document.createElement('summary');summary.textContent=record.id+' | '+record.kind+' | '+record.status;const body=document.createElement('pre');body.style.whiteSpace='pre-wrap';body.style.overflowWrap='anywhere';body.textContent=JSON.stringify(record.body??{},null,2);detail.append(summary,body);li.append(detail);
 if(data.member.canWrite){const edit=document.createElement('button');edit.type='button';edit.textContent='ویرایش عنوان';edit.addEventListener('click',()=>run(async()=>{const value=window.prompt('عنوان جدید',record.title);if(value===null)return;await c.update({...record,title:value},record.updated_at);await refresh()}));li.append(' ',edit)}list.append(li)}
 }
 login.querySelector('button').disabled=false;
 login.addEventListener('submit',e=>{e.preventDefault();run(async()=>{clear();offset=0;const d=new FormData(login);try{await c.login(d.get('email'),d.get('password'));await refresh()}finally{login.reset()}})});
 form.addEventListener('submit',e=>{e.preventDefault();run(async()=>{const d=new FormData(form);await c.create({id:crypto.randomUUID(),title:d.get('title'),kind:d.get('kind')});form.reset();offset=0;await refresh()})});
 get('prev').addEventListener('click',()=>run(async()=>{const old=offset;offset=Math.max(0,offset-100);try{await refresh()}catch(e){offset=old;throw e}}));
 get('next').addEventListener('click',()=>run(async()=>{const old=offset;offset+=100;try{await refresh()}catch(e){offset=old;throw e}}));
 get('logout').addEventListener('click',()=>run(async()=>{clear();offset=0;await c.logout();status.textContent='خارج شدید.'}));
}
