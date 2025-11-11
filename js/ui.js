let toastTimeout=null;
export function showToast(msg,duration=3500){
  clearToast();
  const t=document.createElement('div');
  t.className='toast';t.textContent=msg;
  document.body.appendChild(t);
  toastTimeout=setTimeout(()=>clearToast(),duration);
}
export function clearToast(){
  if(toastTimeout)clearTimeout(toastTimeout);
  document.querySelectorAll('.toast').forEach(n=>n.remove());
}