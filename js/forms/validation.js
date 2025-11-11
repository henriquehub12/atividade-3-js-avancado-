export function isEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
export function isRequired(v){return v!=null&&String(v).trim()!=='';}
export function minLength(v,n){return String(v||'').trim().length>=n;}