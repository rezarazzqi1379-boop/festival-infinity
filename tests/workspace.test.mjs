import {test} from 'node:test';
import assert from 'node:assert/strict';
import {workspaceController} from '../src/workspace/controller.mjs';
function fixture(role){let writes=0;const q={then(resolve){resolve({data:[],error:null})},maybeSingle:async()=>({data:role?{role}:null,error:null})};for(const m of ['select','eq','order','range','single','update'])q[m]=()=>q;q.insert=()=>{writes++;return q};q.update=()=>{writes++;return q};const client={auth:{getUser:async()=>({data:{user:{id:'u'}},error:null})},from:()=>q};return {controller:workspaceController(client),writes:()=>writes}}
test('nonmember cannot load',async()=>assert.rejects(fixture(null).controller.load(),/Access denied/));
test('viewer cannot create',async()=>{const f=fixture('viewer');await assert.rejects(f.controller.create({}),/Access denied/);assert.equal(f.writes(),0)});
test('viewer can load',async()=>assert.equal((await fixture('viewer').controller.load()).member.role,'viewer'));
test('editor can create',async()=>{const f=fixture('editor');await f.controller.create({id:'a',kind:'idea',title:'test'});assert.equal(f.writes(),1)});

test('viewer cannot update',async()=>{const f=fixture('viewer');await assert.rejects(f.controller.update({id:'a',kind:'idea',title:'new'},'revision'),/Access denied/);assert.equal(f.writes(),0)});
test('editor can update',async()=>{const f=fixture('editor');await f.controller.update({id:'a',kind:'idea',title:'new'},'revision');assert.equal(f.writes(),1)});
test('editor update requires revision',async()=>{const f=fixture('editor');await assert.rejects(f.controller.update({id:'a',kind:'idea',title:'new'}),/Expected revision required/);assert.equal(f.writes(),0)});
