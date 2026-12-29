// Modules named by a string, in a file that is a module itself.
export {};
// ---
declare module "none" { const a: number; }
declare module "./none" { const a: number; }
declare module "none";
declare module "none" { const a: strin; }
declare module "none" { const a: number; } declare module "other" {}
module "none" { }
namespace "none" { }
namespace "none" { const a = 1; }
export namespace "none" { }
namespace N { module "none" { } }
{ declare module "none" { } }
declare namespace N { module "none" { } }
function f() { module "none" { } }
