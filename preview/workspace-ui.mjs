import {workspaceController} from '../src/workspace/controller.mjs';
export function mountWorkspace(client){
 const c=workspaceController(client), get=id=>document.getElementById(id);
 const login=get('login'), form=get('create'), area=get('workspace'), status=get('status'), list=get('records');
 let busy=false;
 async function run(fn){if(busy)return;busy=true;try{await fn()}catch{status.textContent='عملیات ناموفق بود. دسترسی یا اتصال را بررسی کنید.'}finally{busy=false}}
 function clear(){area.hidden=true;form.hidden=true;list.replaceChildren()}
 async function refresh(){clear();const data=await c.load();for(const record of data.records){const li=document.createElement('li');li.textContent=record.title;list.append(li)}area.hidden=false;form.hidden=!data.member.canWrite;status.textContent='اطلاعات دریافت شد.'}
 login.querySelector('button').disabled=false;
 login.addEventListener('submit',e=>{e.preventDefault();run(async()=>{clear();const d=new FormData(login);try{await c.login(d.get('email'),d.get('password'));await refresh()}finally{login.reset()}})});
 form.addEventListener('submit',e=>{e.preventDefault();run(async()=>{const d=new FormData(form);await c.create({id:crypto.randomUUID(),title:d.get('title'),kind:d.get('kind')});form.reset();await refresh()})});
 get('logout').addEventListener('click',()=>run(async()=>{clear();await c.logout();status.textContent='خارج شدید.'}));
}
