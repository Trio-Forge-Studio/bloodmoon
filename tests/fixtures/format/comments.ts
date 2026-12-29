#!/usr/bin/env node
/**
   * A block that is out of line.
 */
// first

// second
const a = 1 // behind
/* before */ const b /* after name */ = /* before value */ 2 /* behind value */

function f(/* none */) { /* empty */ }
function g(a /* first */, /* second */ b: number // third
) {
  // only this
}
const o = {
  // leading
  a: 1, // of a
  /* of b */ b: 2,
  // last
}
if (a) {
  // yes
} // behind the block
// before else
else {
  // no
}
call(a, b, /* inline */ c, () => {
  // nothing
})
call(// first
  a)
switch (a) {
  // before the case
  case 1: // of the case
    break
  // at the end
}
const chain = object
  // about first
  .first()
  // about second
  .second().third()
type U =
  // of a
  | 'a'
  // of b
  | 'b'
interface I {
  // in it
  a: string // behind a

  /** of b */
  b: string
}
const sum = a + // one
  b + // two
  c
return_(
  // before
  value
)
// prettier-ignore
const matrix = [
  1,0,0,
  0,1,0 ]
class C {
  // prettier-ignore
  method( a,b ) { }

  // at the end
}
let x = /** @type {number} */ (y)
/* last */
// the very last
