// Framework-independent adapter; caller supplies a configured Supabase JS client.
export function recordsRepository(client) {
  async function unwrap(query) {
    const {data,error}=await query;
    if(error) throw new Error(error.message);
    return data;
  }
  const kinds=new Set(['idea','concept','research','report','decision','task','experiment','asset','campaign','metric','version','workflow']);
  function validate(record) {
    if(!record || typeof record.id!=='string' || !record.id.trim() || !kinds.has(record.kind) || typeof record.title!=='string' || !record.title.trim() || record.title.length>500) throw new Error('Invalid record');
    return {id:record.id,kind:record.kind,title:record.title.trim(),body:record.body??{},status:record.status??'proposed'};
  }
  return {
    list: (offset=0)=>unwrap(client.from('festival_records').select('*').order('id').range(offset,offset+99)),
    create: record=>unwrap(client.from('festival_records').insert(validate(record)).select().single()),
    update: (record,expectedUpdatedAt)=>{
      if(!expectedUpdatedAt) throw new Error('Expected revision required');
      const {id,...fields}=validate(record);
      return unwrap(client.from('festival_records').update({...fields,updated_at:new Date().toISOString()}).eq('id',id).eq('updated_at',expectedUpdatedAt).select().single());
    }
  };
}
