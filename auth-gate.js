import {requireStaff} from './prep-sync.js';
const headerText='Endast för personal';
async function verify(){
 try{
  await requireStaff();
  document.documentElement.classList.add('staff-authorized');
  document.getElementById('access-screen')?.remove();
 }catch(error){
  document.documentElement.classList.remove('staff-authorized');
  const existing=document.getElementById('access-screen');
  if(existing)existing.remove();
  const layer=document.createElement('section');
  layer.id='access-screen';
  layer.style.cssText='position:fixed;inset:0;z-index:9999;overflow:auto;background:white;color:#111;display:flex;align-items:flex-start;justify-content:center;padding:11vh 20px 24px;font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif';
  const panel=document.createElement('div');
  panel.style.cssText='max-width:390px;width:100%;border:1px solid #ddd;border-radius:18px;padding:26px;box-shadow:0 12px 35px #0000000a';
  const h=document.createElement('h1');h.style.cssText='margin:0 0 8px;font-size:26px';h.textContent=headerText;
  const p=document.createElement('p');p.style.cssText='margin:0 0 24px;color:#444';
  p.textContent=error.message==='LOGGA_IN'?'Logga in med ditt godkända personalkonto för att öppna kökshandboken.':error.message==='SAKNAR_BEHORIGHET'?'Kontot saknar aktiv personalbehörighet. Kontakta administratören.':'Kunde inte verifiera din behörighet. Kontrollera internetanslutningen och försök igen.';
  const link=document.createElement('a');link.textContent='Gå till inloggningen';link.href=new URL('konto/',new URL('./',import.meta.url)).href;
  link.style.cssText='display:inline-block;background:#111;color:#fff;text-decoration:none;padding:12px 16px;border-radius:9px;font-weight:650';
  const retry=document.createElement('button');retry.type='button';retry.textContent='Försök igen';retry.style.cssText='display:block;margin-top:12px;padding:9px 14px;background:white;color:#111;border:1px solid #aaa;border-radius:8px;font:inherit;cursor:pointer';retry.onclick=verify;
  panel.append(h,p,link,retry);layer.append(panel);document.body.append(layer);
 }
}
verify();
window.addEventListener('focus',()=>{if(document.documentElement.classList.contains('staff-authorized'))verify()});
