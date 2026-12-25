// rules: simple-import-sort/imports, simple-import-sort/exports
// fixes differ: the last statement is not ended, and more code stands on its line.
import b from "b"
import a from "a"; const c = 1;
export * from "b"
export * from "a"; const d = 1;
