import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveMembership} from '../src/data/membership.mjs';
function fixture(role,user={id:'test'},error=null){
 const q={select(){return q},eq(){return q},async maybeSingle(){return {data:role?{role}:null,error}}};
 return {auth:{async getUser(){return {data:{user},error:null}}},from(){return q}};
}
for(const role of ['viewer','editor','admin']) test(role,async()=>{const r=await resolveMembership(fixture(role));assert.equal(r.canRead,true);assert.equal(r.canWrite,role!=='viewer')});
for(const role of [null,'unknown']) test('deny '+role,async()=>assert.equal((await resolveMembership(fixture(role))).canRead,false));
test('signed out',async()=>assert.equal((await resolveMembership(fixture(null,null))).state,'signed-out'));
test('API failure',async()=>assert.rejects(resolveMembership(fixture(null,{id:'test'},{message:'denied'})),/denied/));
