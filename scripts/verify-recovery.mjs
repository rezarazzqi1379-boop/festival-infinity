import {readFileSync,realpathSync,statSync} from 'node:fs';
import {resolve,relative,isAbsolute} from 'node:path';
import {createHash} from 'node:crypto';
const root=realpathSync(process.argv[2]||'.');
const manifest=JSON.parse(readFileSync(process.argv[3]||'recovery-manifest.json','utf8'));
if(!Array.isArray(manifest.files)||manifest.files.length!==101) throw Error('Expected 101 RAPID paths');
const seen=new Set(), failures=[];
for(const f of manifest.files){
 try{
 if(typeof f.path!=='string'||isAbsolute(f.path)||f.path.split(/[\\/]/).includes('..')||seen.has(f.path)) throw Error('Unsafe or duplicate path');
 seen.add(f.path);
 const p=realpathSync(resolve(root,f.path)), rel=relative(root,p);
 if(rel==='..'||rel.startsWith('../')||rel.startsWith('..\\')||isAbsolute(rel)||!statSync(p).isFile()) throw Error('Invalid file');
 if(!/^[a-f0-9]{64}$/.test(f.sha256)) throw Error('Missing authoritative SHA256');
 const bytes=readFileSync(p);
 if(createHash('sha256').update(bytes).digest('hex')!==f.sha256) throw Error('Hash mismatch');
 }catch(e){failures.push({path:f.path,error:e.message});}
}
console.log(JSON.stringify({expected:101,verified:101-failures.length,failures},null,2));
if(failures.length) process.exitCode=1;
