// rules: @typescript-eslint/ban-ts-comment
// @ts-check
// @ts-nocheck
//@ts-ignore
/// @ts-ignore: some reason
//// @ts-ignore
///// @ts-expect-error
/* @ts-ignore */
/** @ts-ignore why */
/*
 * @ts-ignore
 */
/*
 * @ts-ignore */
/* @ts-ignore
 */
/*@ts-expect-error*/
/* // @ts-expect-error ab */
/* // @ts-expect-error abc */
/// @ts-nocheck
//// @ts-nocheck
/* @ts-nocheck */
export const a = 1; // @ts-nocheck
// @ts-nocheck
// @ts-expect-error
// @ts-expect-error a
// @ts-expect-error   ab
// @ts-expect-error: a
// @ts-expect-error abc
// @ts-expect-error TS2322 is wrong here
// @ts-expect-errorabc
// @ts-ignores
// see @ts-ignore
// @TS-ignore
// @ts- ignore
// ts-ignore
// @ts-check
export const b = "// @ts-ignore";
export const c = `
// @ts-ignore
${/* @ts-ignore */ a}`;
