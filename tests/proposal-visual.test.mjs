import test from 'node:test';import assert from 'node:assert/strict';import {visualData} from '../preview/proposal-visual.mjs';
test('valid diagram returns three independent stages',()=>{const r={body:{visual_v11:{theme:'meal',stages:['انتخاب','تأیید','دریافت'],label:'مفهومی'}}};const d=visualData(r);assert.deepEqual(d.stages,['انتخاب','تأیید','دریافت']);assert.notEqual(d.stages,r.body.visual_v11.stages)});
test('rejects invalid theme and invalid stage count',()=>{assert.equal(visualData({body:{visual_v11:{theme:'__proto__',stages:['a','b','c']}}}),null);assert.equal(visualData({body:{visual_v11:{theme:'meal',stages:['a']}}}),null)});
test('rejects non-string stages without HTML interpretation',()=>assert.equal(visualData({body:{visual_v11:{theme:'meal',stages:['a',{},'c']}}}),null));
