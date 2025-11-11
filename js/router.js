export default class Router {
  constructor(outlet) {
    this.outlet = outlet;
    this.routes = {};
    window.addEventListener('hashchange', () => this._onRouteChange());
    window.addEventListener('load', () => this._onRouteChange());
  }
  register(path, handler) {
    this.routes[path] = handler;
  }
  _getPath() {
    const hash = location.hash || '#/';
    return hash.replace(/^#/, '');
  }
  async _onRouteChange() {
    const path = this._getPath();
    const handler = this.routes[path] || this.routes['/404'] || (()=>this.outlet.innerHTML='<h2>Não encontrado</h2>');
    try {
      const content = await handler();
      if (typeof content === 'string') this.outlet.innerHTML = content;
      else if (content instanceof Node) {
        this.outlet.innerHTML = '';
        this.outlet.appendChild(content);
      }
    } catch (err) {
      console.error(err);
      this.outlet.innerHTML = '<h2>Erro ao carregar</h2>';
    }
  }
}