// rules: no-irregular-whitespace [{ "skipStrings": false, "skipTemplates": true, "skipComments": true }]
declare const n: number;
export 　const a = 1;   
export const b = " ​"; 
export const c = ` ${n} ${  n } x`;
export const d = ''; // a comment​
/*  
    */ export const e = 1;export const f = 2; export const g = 3;
export const h = 4;
export type T = " " | ` ${number} `;
export const i = ``;
export const j = { " ": 1, k: "é " + n }; /* é𝄞 */ 
export const tagged = (x: TemplateStringsArray) => x;
export const m = tagged` `;
