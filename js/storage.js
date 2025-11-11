const PREFIX='entrega3:';
export function save(k,v){localStorage.setItem(PREFIX+k,JSON.stringify(v));}
export function load(k){const r=localStorage.getItem(PREFIX+k);return r?JSON.parse(r):null;}
export function remove(k){localStorage.removeItem(PREFIX+k);}