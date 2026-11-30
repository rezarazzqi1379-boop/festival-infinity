// Uses an injected Supabase client; no keys or credentials stored here.
export function authRepository(client) {
  async function membership() {
    const {data:{user},error}=await client.auth.getUser();
    if(error || !user) return null;
    const result=await client.from('festival_members').select('role').eq('user_id',user.id).maybeSingle();
    if(result.error) throw new Error(result.error.message);
    if(!['viewer','editor','admin'].includes(result.data?.role)) return null;
    return {userId:user.id,role:result.data.role,canWrite:result.data.role!=='viewer'};
  }
  return {membership,async signIn(email,password){
    const {error}=await client.auth.signInWithPassword({email,password});
    if(error) throw new Error(error.message);
    const member=await membership();
    if(!member){await client.auth.signOut();throw new Error('Membership required')}
    return member;
  },async signOut(){const {error}=await client.auth.signOut();if(error)throw new Error(error.message)}};
}
