-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The index signature of a mapped type can lead back to the type it is a part of.
local function run()
	local name = maybe(words())
	local count = maybe(counts())
	local text = name.read(name.write("abc"))
	local size = count.read(count.write(2))
	local _condition = size
	if _condition == nil then
		_condition = 0
	end
	print(if text ~= nil then string.upper(text) else "none", _condition + 1)
	print(name.read(name.write()) == nil)
end
return {
	run = run,
}
