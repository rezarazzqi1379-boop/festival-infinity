import test from 'node:test';import assert from 'node:assert/strict';import {editorialPanels} from '../preview/proposal-editorial-visual.mjs';
const panel={layout:'menu',title:'عنوان',subtitle:'شرح',labels:['الف','ب','ج','د'],note:'مفهومی'};
test('executive mockups preserve two distinct panels',()=>{const p=editorialPanels({body:{visual_v112:{panels:[panel,{...panel,layout:'receipt'}]}}});assert.equal(p.length,2);assert.equal(p[1].layout,'receipt');assert.notEqual(p[0].labels,panel.labels)});
test('mockups reject arbitrary layout and missing labels',()=>assert.equal(editorialPanels({body:{visual_v112:{panels:[{...panel,layout:'evil'},{...panel,labels:['الف']}]}}}).length,0));
test('older records retain visual fallback',()=>assert.deepEqual(editorialPanels({body:{visual_v11:{}}}),[]));
test('mockups reject invalid text and bound record display',()=>{assert.equal(editorialPanels({body:{visual_v112:{panels:[{...panel,note:{}},...Array(5).fill(panel)]}}}).length,3)});
