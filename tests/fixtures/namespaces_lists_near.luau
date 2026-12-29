-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A name in the `export { }` of a namespace is all that it means where it is declared nearest:
-- what has that name further out, and be it only as another kind of thing, has no part in it.
local one = second.one
print(one)
local all = whole.all
local run = whole.run
run()
local Shape = 1
local Sized = shapes.Shape
local sized = {
	size = Shape,
}
print(sized.size)
local kind = again.kind
local text = "a"
print(text)
local deep = outer.inner.deep
print(deep)
return {
	one = one,
	all = all,
	run = run,
	deep = deep,
}
