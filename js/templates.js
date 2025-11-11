export function homeTemplate() {
  return `<section><h2>Bem-vindo(a)</h2><p>Esta é uma SPA demonstrativa.</p></section>`;
}
export function aboutTemplate(){
  return `<section><h2>Sobre</h2><p>Projeto didático com JS Avançado.</p></section>`;
}
export function contactFormTemplate(data={}){
  const {nome='',email='',idade=''}=data;
  return `<section><h2>Cadastro</h2>
  <form id='contact-form' novalidate>
  <div class='form-row'><label for='nome'>Nome</label><input id='nome' name='nome' value='${nome}' required minlength='3'><div class='error' data-error-for='nome'></div></div>
  <div class='form-row'><label for='email'>Email</label><input id='email' name='email' value='${email}' required><div class='error' data-error-for='email'></div></div>
  <div class='form-row'><label for='idade'>Idade</label><input id='idade' name='idade' value='${idade}' type='number' min='0' max='120'><div class='error' data-error-for='idade'></div></div>
  <button type='submit'>Enviar</button>
  </form></section>`;
}