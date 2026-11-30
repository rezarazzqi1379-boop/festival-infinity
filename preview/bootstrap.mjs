// Bundler entry. Supply only a publishable key via build configuration.
import {createClient} from '@supabase/supabase-js';
import {mountWorkspace} from './workspace-ui.mjs';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if(url && key?.startsWith('sb_publishable_')){
 mountWorkspace(createClient(url,key));
}else{
 document.getElementById('status').textContent='پیکربندی اتصال عمومی تکمیل نشده است.';
}
