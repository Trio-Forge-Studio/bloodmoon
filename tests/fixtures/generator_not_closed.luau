-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- JavaScript closes a generator that a loop leaves early: what its `finally` holds runs then. In Luau it stays where it was.
local said = {}
local function numbers(name)
	return TS.generator(function()
		local _success, _error = xpcall(function()
			coroutine.yield(1)
			coroutine.yield(2)
		end, TS.keep)
		local _thrown = not _success and TS.kept(_error)
		table.insert(said, `{name} closed`)
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
	end)
end
-- Prints what was said since the last time.
local function told(what)
	print(what, if #said == 0 then "nothing" else table.concat(said, ", "))
	table.clear(said)
end
for _result in numbers("whole").next do
	if _result.done then
		break
	end
	local n = _result.value
	table.insert(said, `{n}`)
end
told("to its end:")
for _result in numbers("break").next do
	if _result.done then
		break
	end
	local n = _result.value
	table.insert(said, `{n}`)
	break
end
told("break:")
local function first()
	for _result in numbers("return").next do
		if _result.done then
			break
		end
		local n = _result.value
		return n
	end
	return 0
end
table.insert(said, `{first()}`)
told("return:")
for _, a in { 1, 2 } do
	for _result in numbers("continue").next do
		if _result.done then
			break
		end
		local n = _result.value
		if n == 1 then
			continue
		end
		table.insert(said, `{a}{n}`)
	end
end
told("continue:")
local ok = pcall(function()
	for _result in numbers("error").next do
		if _result.done then
			break
		end
		local n = _result.value
		error(`{n}`, 0)
	end
end)
table.insert(said, `{ok}`)
told("an error in the loop:")
local _binding = numbers("pattern")
local _next = _binding.next
local _result = _next()
local _done = _result.done
local one = if _done then nil else _result.value
table.insert(said, `{one}`)
told("a pattern:")
return nil
