import test from 'node:test';import assert from 'node:assert/strict';import {normalize,selectRecords,readDetail} from '../preview/proposal-model.mjs';
const rows=[{id:'F100',kind:'idea',title:'خريد',body:{editorial_fa:{description:'اولیه'}}},{id:'F02',kind:'idea',title:'سبد',body:{editorial_v11:{problem:'مقدار غذا',related_ids:['F100']}}},{id:'C01',kind:'concept',title:'کانسپت',body:{dossier_v11:{scenario:'داستان',related_ids:['F02']}}},{id:'CH01',kind:'report',title:'فصل',body:{chapter_v11:{content:'شرح',decision:'تصمیم'}}},{id:'R1',kind:'report',title:'داخلی',body:{}}];
test('Persian Arabic variants normalize',()=>assert.equal(normalize('خريد'),normalize('خرید')));
test('reader selects only eligible rows and natural order',()=>assert.deepEqual(selectRecords(rows).map(r=>r.id),['CH01','C01','F02','F100']));
test('search includes full content',()=>assert.deepEqual(selectRecords(rows,'idea','مقدار').map(r=>r.id),['F02']));
test('detail maintains old editorial fallback',()=>assert.equal(readDetail(rows[0]).sections[0][1],'اولیه'));
test('chapter managerial decision is rendered',()=>assert.equal(readDetail(rows[3]).sections[1][1],'تصمیم'));
test('concept and idea relations preserved',()=>{assert.deepEqual(readDetail(rows[2]).related,['F02']);assert.deepEqual(readDetail(rows[1]).related,['F100'])});
