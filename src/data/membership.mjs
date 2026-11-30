// Framework-independent membership adapter. Server RLS remains authoritative.
export async function resolveMembership(client) {
  const {data,error}=await client.auth.getUser();
  if(error) throw new Error(error.message);
  if(!data?.user?.id) return {state:'signed-out',role:null,canRead:false,canWrite:false};
  const result=await client.from('festival_members').select('role').eq('user_id',data.user.id).maybeSingle();
  if(result.error) throw new Error(result.error.message);
  const role=result.data?.role;
  if(!['viewer','editor','admin'].includes(role)) return {state:'unassigned',role:null,canRead:false,canWrite:false};
  return {state:'member',userId:data.user.id,role,canRead:true,canWrite:role==='editor'||role==='admin'};
}
