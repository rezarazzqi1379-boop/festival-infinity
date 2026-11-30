import {test} from 'node:test';
import assert from 'node:assert/strict';
import {authRepository} from '../src/data/auth.mjs';
function fixture(role,user={id:'u'}){let signedOut=false;const client={auth:{getUser:async()=>({data:{user},error:null}),signInWithPassword:async()=>({error:null}),signOut:async()=>{signedOut=true;return {error:null}}},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:role?{role}:null,error:null})})})})};return {repo:authRepository(client),signedOut:()=>signedOut}}
test('viewer cannot write',async()=>assert.equal((await fixture('viewer').repo.membership()).canWrite,false));
test('editor can write',async()=>assert.equal((await fixture('editor').repo.membership()).canWrite,true));
test('admin can write',async()=>assert.equal((await fixture('admin').repo.membership()).canWrite,true));
test('no session',async()=>assert.equal(await fixture(null,null).repo.membership(),null));
test('nonmember signs out',async()=>{const f=fixture(null);await assert.rejects(f.repo.signIn('test@example.invalid','test'),/Membership required/);assert.equal(f.signedOut(),true)});

test('membership preserves user identity',async()=>assert.equal((await fixture('viewer').repo.membership()).userId,'u'));
