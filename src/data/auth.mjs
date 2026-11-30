import {resolveMembership} from './membership.mjs';
// Single membership policy adapter; database RLS is authoritative.
export function authRepository(client) {
  async function membership() {
    const member=await resolveMembership(client);
    if(!member.canRead) return null;
    return {userId:member.userId,role:member.role,canWrite:member.canWrite};
  }
  async function signOut(){
    const {error}=await client.auth.signOut();
    if(error) throw new Error(error.message);
  }
  return {membership,signOut,async signIn(email,password){
    const {error}=await client.auth.signInWithPassword({email,password});
    if(error) throw new Error(error.message);
    try {
      const member=await membership();
      if(!member) throw new Error('Membership required');
      return member;
    } catch(error) {
      await signOut();
      throw error;
    }
  }};
}
