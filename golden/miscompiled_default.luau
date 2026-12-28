-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `default` that is not the last clause. For roblox-ts no clause below it is ever reached.
local function middle(kind)
	repeat
		if kind == "x" then
			return 1
		end
		if kind ~= "y" then
			return 2
		end
		if kind == "y" then
			return 3
		end
	until true
end
print(middle("x"), middle("z"))
print(middle("y"))
local function first(n)
	local said = ""
	repeat
		local _fallthrough = false
		if n ~= 1 then
			said ..= "default "
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			said ..= "one"
		end
	until true
	return said
end
print(first(1))
print(first(2))
-- At the end roblox-ts has it right, also where the clause above falls into it.
local function last(n)
	local said = ""
	repeat
		if n == 1 then
			said ..= "one "
		end
		said ..= "default"
	until true
	return said
end
print(last(1), last(2))
return nil
