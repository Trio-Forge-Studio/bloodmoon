// Names of namespaces that are kept words.
// ---
namespace await { } namespace yield { } namespace a.await { } namespace let.b { export const c = 1; } declare namespace d.public { }
declare namespace e { namespace await { } } namespace public { } namespace private { export const a = 1; } namespace a.public.b { export const a = 1; } declare namespace let { }
