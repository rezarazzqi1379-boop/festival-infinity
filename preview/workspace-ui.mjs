import {workspaceController} from '../src/workspace/controller.mjs';
export function mountWorkspace(client){
 const c=workspaceController(client), get=id=>document.getElementById(id);
 const login=get('login'), form=get('create'), area=get('workspace'), status=get('status'), list=get('records');
 let busy=false,offset=0;
 async function run(fn){if(busy)return;busy=true;try{await fn()}catch{status.textContent='عملیات ناموفق بود. دسترسی، اتصال یا نسخه رکورد را بررسی کنید.'}finally{busy=false}}
 function clear(){area.hidden=true;form.hidden=true;list.replaceChildren()}
 async function refresh(){clear();const data=await c.load(offset);
 for(const record of data.records){const li=document.createElement('li');const title=document.createElement('span');title.textContent=record.title;li.append(title);
 if(data.member.canWrite){const edit=document.createElement('button');edit.type='button';edit.textContent='ویرایش عنوان';edit.addEventListener('click',()=>run(async()=>{const value=window.prompt('عنوان جدید',record.title);if(value===null)return;await c.update({...record,title:value},record.updated_at);await refresh()}));li.append(' ',edit)}list.append(li)}
 area.hidden=false;form.hidden=!data.member.canWrite;get('prev').disabled=offset===0;get('next').disabled=data.records.length<100;status.textContent='اطلاعات دریافت شد. صفحه '+(offset/100+1);}
 login.querySelector('button').disabled=false;
 login.addEventListener('submit',e=>{e.preventDefault();run(async()=>{clear();offset=0;const d=new FormData(login);try{await c.login(d.get('email'),d.get('password'));await refresh()}finally{login.reset()}})});
 form.addEventListener('submit',e=>{e.preventDefault();run(async()=>{const d=new FormData(form);await c.create({id:crypto.randomUUID(),title:d.get('title'),kind:d.get('kind')});form.reset();offset=0;await refresh()})});
 get('prev').addEventListener('click',()=>run(async()=>{offset=Math.max(0,offset-100);await refresh()}));
 get('next').addEventListener('click',()=>run(async()=>{offset+=100;await refresh()}));
 get('logout').addEventListener('click',()=>run(async()=>{clear();offset=0;await c.logout();status.textContent='خارج شدید.'}));
}
