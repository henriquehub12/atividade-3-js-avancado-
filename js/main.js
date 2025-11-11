import Router from './router.js';
import {homeTemplate,aboutTemplate,contactFormTemplate} from './templates.js';
import {initContactForm} from './forms/form-contact.js';
const outlet=document.getElementById('app');
const router=new Router(outlet);
router.register('/',()=>homeTemplate());
router.register('/sobre',()=>aboutTemplate());
router.register('/cadastro',()=>contactFormTemplate());
router.register('/404',()=>'<h2>Página não encontrada</h2>');
window.addEventListener('hashchange',()=>postRouteInit());
window.addEventListener('load',()=>postRouteInit());
function postRouteInit(){
  const path=(location.hash||'#/').replace(/^#/,'');if(path==='/cadastro')requestAnimationFrame(()=>initContactForm());
}