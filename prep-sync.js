import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.58.0';
export const db=createClient('https://rqsnikwztvdkkzgzhjnc.supabase.co','sb_publishable_HSbjnpo0bxgl35sWqq2c8A_2iSDEbh4',{auth:{persistSession:true,autoRefreshToken:true}});
let signedInUser=null;
export async function requireStaff(){
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user)throw new Error('LOGGA_IN');
 const {data:staff,error:staffError}=await db.from('staff_members').select('role,active').eq('user_id',user.id).maybeSingle();
 if(staffError)throw staffError;
 if(!staff?.active)throw new Error('SAKNAR_BEHORIGHET');
 signedInUser=user;return {user,staff};
}
export function localLists(){try{const x=JSON.parse(localStorage.getItem('800-prep-lists-v2'));return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
export async function fetchLists(){
 const [a,b]=await Promise.all([db.from('prep_lists').select('prep_date,content').order('prep_date',{ascending:false}).limit(800),db.from('prep_checks').select('prep_date,task_id,completed').limit(10000)]);
 if(a.error)throw a.error;if(b.error)throw b.error;
 const lists={};
 for(const item of a.data||[]){lists[item.prep_date]={...item.content,date:item.prep_date,completed:{}}}
 for(const item of b.data||[]){if(lists[item.prep_date])lists[item.prep_date].completed[item.task_id]=!!item.completed}
 return lists;
}
export async function saveList(date,list){
 if(!signedInUser)await requireStaff();
 const content={...list};delete content.completed;delete content.date;
 const {error}=await db.rpc('save_prep_list',{p_date:date,p_content:content});
 if(error)throw error;
}
export async function setChecked(date,id,completed){
 if(!signedInUser)await requireStaff();
 const {error}=await db.from('prep_checks').upsert({prep_date:date,task_id:id,completed:!!completed,updated_at:new Date().toISOString(),updated_by:signedInUser.id},{onConflict:'prep_date,task_id'});
 if(error)throw error;
}
export function loginNotice(error){
 if(error?.message==='LOGGA_IN')return 'Du behöver logga in för att använda gemensamma prepplistor.';
 if(error?.message==='SAKNAR_BEHORIGHET')return 'Ditt konto saknar aktiv personalbehörighet.';
 return 'Kunde inte ansluta till den gemensamma prepplistan. Kontrollera internetanslutningen och försök igen.';
}
export const DEFAULT_PIZZAS=['margherita','pepperoni','cavolo-nero','chili-cheese'];
export async function fetchActivePizzaIds(){
 const {data,error}=await db.from('kitchen_settings').select('value').eq('id','active_pizzas').single();
 if(error)throw error;
 if(!Array.isArray(data.value))throw new Error('Ogiltigt pizzaval från databasen.');
 return data.value;
}
export async function updateActivePizzaIds(ids){
 if(!signedInUser)await requireStaff();
 const {data,error}=await db.from('staff_members').select('role,active').eq('user_id',signedInUser.id).single();
 if(error||data?.role!=='admin'||!data.active)throw new Error('Endast administratören kan ändra aktuella pizzor.');
 if(!Array.isArray(ids)||ids.length>4||ids.length<2||new Set(ids).size!==ids.length||!ids.includes('margherita')||!ids.includes('pepperoni'))
   throw new Error('Ogiltigt pizzaval.');
 const {error:saveError}=await db.from('kitchen_settings').update({value:ids,updated_at:new Date().toISOString(),updated_by:signedInUser.id}).eq('id','active_pizzas');
 if(saveError)throw saveError;
}

export async function fetchDraft(date){
 const {data,error}=await db.from('prep_lists').select('draft_content').eq('prep_date',date).maybeSingle();
 if(error)throw error;
 return data?.draft_content || null;
}
