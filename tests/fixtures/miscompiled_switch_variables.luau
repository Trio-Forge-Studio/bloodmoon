-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The clauses of a `switch` share their variables. In Luau a variable that a function reads before its line, or that
-- has the name of what is switched over, is taken for another one, without an error.
local tell = function(name, f)
	return print(`{name}: {tostring((f()))}`)
end
tell("read by a function of the clause before", function()
	local read = function()
		return "nothing"
	end
	repeat
		local _fallthrough = false
		local late
		if one == 1 then
			read = function()
				return late
			end
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			late = "late"
		end
	until true
	return read()
end)
tell("the name of what is switched over", function()
	local key = one
	local _exp = key
	repeat
		local _fallthrough = false
		local key
		if _exp == 1 then
			key = "inside"
			_fallthrough = true
		end
		if _fallthrough or _exp == 2 then
			return key
		end
	until true
	return "no clause"
end)
tell("the name of one outside", function()
	local held = "outside"
	repeat
		local _fallthrough = false
		local held
		if one == 1 then
			local read = function()
				return held
			end
			held = "inside"
			read()
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			held = "changed"
		end
	until true
	return held
end)
tell("set in the next clause", function()
	repeat
		local _fallthrough = false
		local held
		if one == 1 then
			held = 1
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			held = 2
			local read = function()
				return held
			end
			return read()
		end
	until true
	return nil
end)
tell("in one clause", function()
	repeat
		if one == 1 then
			local held = "held"
			return held
		end
	until true
	return nil
end)
return nil
