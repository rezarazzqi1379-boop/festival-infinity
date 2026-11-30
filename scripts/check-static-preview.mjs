import {readFileSync,realpathSync,statSync} from 'node:fs';
import {resolve,relative,isAbsolute} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=realpathSync(process.argv[2]||'.');
const html=readFileSync(resolve(root,'index.html'),'utf8');
const errors=[]; let checked=0;
for(const m of html.matchAll(/<(script|link)\b[^>]*?\b(src|href)\s*=\s*["']([^"']+)["'][^>]*>/gi)){
 const url=m[3]; if(!/\.(js|mjs|css)(?:[?#]|$)/i.test(url))continue;
 try{
 if(/^(?:[a-z]+:|\/\/)/i.test(url))throw Error('External dependency');
 const p=realpathSync(resolve(root,url.split(/[?#]/)[0].replace(/^\//,'')));
 const rel=relative(root,p);
 if(rel==='..'||rel.startsWith('../')||rel.startsWith('..\\')||isAbsolute(rel)||!statSync(p).isFile())throw Error('Invalid dependency path');
 if(/\.(js|mjs)$/i.test(p)&&spawnSync(process.execPath,['--check',p]).status!==0)throw Error('JS syntax check failed');
 checked++;
 }catch(e){errors.push({url,error:e.message});}
}
if(!checked)errors.push({error:'No local JS/CSS dependencies checked'});
console.log(JSON.stringify({checked,errors},null,2));
if(errors.length)process.exitCode=1;
