// rules: simple-import-sort/imports, simple-import-sort/exports
// fixes differ: the last statement is not ended, and more code stands on its line.
import a from "a"; 
import b from "b"const c = 1;
export * from "a"; 
export * from "b"const d = 1;
