import {test} from 'node:test';
import assert from 'node:assert/strict';
import {recordsRepository} from '../src/data/records.mjs';
function fixture(error=null){const calls=[];const q={then(resolve){resolve({data:[{id:'a'}],error})}};for(const m of ['from','select','order','range','insert','update','eq','single'])q[m]=(...args)=>{calls.push([m,...args]);return q};return {repo:recordsRepository(q),calls}}
const record={id:'a',kind:'idea',title:' test '};
test('list pagination',async()=>{const {repo,calls}=fixture();await repo.list(100);assert.deepEqual(calls.at(-1),['range',100,199])});
test('create normalization',async()=>{const {repo,calls}=fixture();await repo.create(record);assert.equal(calls.find(x=>x[0]==='insert')[1].title,'test')});
test('invalid kind',()=>assert.throws(()=>fixture().repo.create({...record,kind:'bad'})));
test('missing revision',()=>assert.throws(()=>fixture().repo.update(record)));
test('update revision filter',async()=>{const {repo,calls}=fixture();await repo.update(record,'revision');assert.ok(calls.some(x=>x[0]==='eq'&&x[1]==='updated_at'&&x[2]==='revision'))});
test('API error propagation',async()=>{await assert.rejects(fixture({message:'denied'}).repo.list(),/denied/)});
