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
 const {error}=await db.from('prep_lists').upsert({prep_date:date,content,updated_at:new Date().toISOString(),updated_by:signedInUser.id},{onConflict:'prep_date'});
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