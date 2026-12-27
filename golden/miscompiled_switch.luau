-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: declarations in a case. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_switch.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("function of an earlier case", function()
	local _exp = one + 1
	repeat
		local _fallthrough = false
		if _exp == 1 then
			local function helper()
				return 1
			end
			_fallthrough = true
		end
		if _fallthrough or _exp == 2 then
			return helper()
		end
	until true
end)
show("function of a later case", function()
	repeat
		if one == 1 then
			return helper()
		end
		local function helper()
			return 1
		end
	until true
end)
show("class of an earlier case", function()
	repeat
		local _fallthrough = false
		if one == 1 then
			local Box
			do
				Box = setmetatable({}, {
					__tostring = function()
						return "Box"
					end,
				})
				Box.__index = Box
				function Box.new(...)
					local self = setmetatable({}, Box)
					return self:constructor(...) or self
				end
				function Box:constructor()
					self.value = 1
				end
			end
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			return Box.new().value
		end
	until true
end)
show("enum of an earlier case", function()
	repeat
		local _fallthrough = false
		if one == 1 then
			local Kind
			do
				local _inverse = {}
				Kind = setmetatable({}, {
					__index = _inverse,
				})
				Kind.Only = 1
				_inverse[1] = "Only"
			end
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			return Kind.Only
		end
	until true
end)
show("variable of an earlier case", function()
	repeat
		local _fallthrough = false
		local value
		if one == 1 then
			value = 1
			_fallthrough = true
		end
		if _fallthrough or one == 2 then
			value = 2
			return value
		end
	until true
end)
show("in the same case", function()
	repeat
		if one == 1 then
			local function helper()
				return 1
			end
			return helper()
		end
	until true
end)
show("before the switch", function()
	local function helper()
		return 1
	end
	local _exp = one + 1
	repeat
		local _fallthrough = false
		if _exp == 1 then
			_fallthrough = true
		end
		if _fallthrough or _exp == 2 then
			return helper()
		end
	until true
end)
return nil
