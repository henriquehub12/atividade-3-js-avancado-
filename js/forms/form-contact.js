import {isEmail,isRequired,minLength} from './validation.js';
import * as storage from '../storage.js';
import {showToast,clearToast} from '../ui.js';
const STORAGE_KEY='contato';
export function initContactForm(){
  const form=document.getElementById('contact-form');
  if(!form)return;
  const saved=storage.load(STORAGE_KEY)||{};
  if(Object.keys(saved).length){
    form.nome.value=saved.nome||'';
    form.email.value=saved.email||'';
    form.idade.value=saved.idade||'';
  }
  form.addEventListener('submit',ev=>{
    ev.preventDefault();
    clearErrors(form);
    const data={nome:form.nome.value.trim(),email:form.email.value.trim(),idade:form.idade.value.trim()};
    const errors=validate(data);
    if(Object.keys(errors).length){renderErrors(form,errors);showToast('Corrija os campos.');return;}
    if(data.idade&&Number(data.idade)<13){renderErrors(form,{idade:'Idade mínima: 13 anos.'});showToast('Idade abaixo do permitido.');return;}
    storage.save(STORAGE_KEY,data);showToast('Cadastro salvo!');
  });
}
function validate(d){
  const e={};
  if(!isRequired(d.nome))e.nome='Nome obrigatório.';
  else if(!minLength(d.nome,3))e.nome='Nome curto.';
  if(!isRequired(d.email))e.email='Email obrigatório.';
  else if(!isEmail(d.email))e.email='Email inválido.';
  if(d.idade){const n=Number(d.idade);if(isNaN(n)||n<0||n>120)e.idade='Idade inválida.';}
  return e;
}
function renderErrors(form,errors){Object.keys(errors).forEach(k=>{const i=form[k];if(i)i.classList.add('field-invalid');const e=form.querySelector(`.error[data-error-for='${k}']`);if(e)e.textContent=errors[k];});}
function clearErrors(form){form.querySelectorAll('.error').forEach(e=>e.textContent='');form.querySelectorAll('.field-invalid').forEach(i=>i.classList.remove('field-invalid'));}