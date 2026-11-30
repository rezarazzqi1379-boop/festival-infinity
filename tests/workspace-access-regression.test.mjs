import test from 'node:test';
import assert from 'node:assert/strict';
import {workspaceController} from '../src/workspace/controller.mjs';
function fixture(role){
 let writes=0, reads=0;
 const client={auth:{getUser:async()=>({data:{user:{id:'fixture-user'}}})},from(table){
 if(table==='festival_members')return {select:()=>({eq:()=>({maybeSingle:async()=>({data:role?{role}:null})})})};
 return {select:()=>({order:()=>({range:async()=>{reads++;return {data:[]}}})}),insert:()=>{writes++;return {select:()=>({single:async()=>({data:{id:'fixture'}})})}}};
 }};
 return {controller:workspaceController(client),counts:()=>({writes,reads})};
}
for(const role of [null,'viewer','editor','admin','unknown']){
 test('workspace access: '+role,async()=>{
 const f=fixture(role), record={id:'fixture',kind:'idea',title:'Test'};
 if(['viewer','editor','admin'].includes(role))await f.controller.load();else await assert.rejects(f.controller.load(),/Access denied/);
 if(['editor','admin'].includes(role))await f.controller.create(record);else await assert.rejects(f.controller.create(record),/Access denied/);
 assert.deepEqual(f.counts(),{reads:['viewer','editor','admin'].includes(role)?1:0,writes:['editor','admin'].includes(role)?1:0});
 });
}
