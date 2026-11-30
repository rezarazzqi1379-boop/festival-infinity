import {authRepository} from '../data/auth.mjs';
import {recordsRepository} from '../data/records.mjs';
// UI controller: authorization remains enforced by database RLS.
export function workspaceController(client){
 const auth=authRepository(client), records=recordsRepository(client);
 async function requireMember(write=false){
   const member=await auth.membership();
   if(!member || (write&&!member.canWrite)) throw new Error('Access denied');
   return member;
 }
 return {
   login:(email,password)=>auth.signIn(email,password),
   logout:()=>auth.signOut(),
   async load(offset=0){const member=await requireMember();return {member,records:await records.list(offset)}},
   async create(record){await requireMember(true);return records.create(record)},
   async update(record,revision){await requireMember(true);return records.update(record,revision)}
 };
}
