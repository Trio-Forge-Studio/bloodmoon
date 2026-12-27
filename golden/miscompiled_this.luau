-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: a function that is assigned and reads this. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_this.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
local plain = {
	value = 1,
	run = function(self)
		return 0
	end,
	add = function(self, by)
		return by
	end,
}
show("assigned", function()
	plain.run = function()
		return self.value
	end
	return plain:run()
end)
show("assigned by a key", function()
	plain.run = function()
		return self.value
	end
	return plain:run()
end)
show("assigned to a field", function()
	plain.field = function()
		return self.value
	end
	return plain.field()
end)
show("arrow in it", function()
	plain.run = function()
		local _exp = { 1 }
		local _arg0 = function(by)
			return self.value + by
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue[1]
	end
	return plain:run()
end)
show("in another class", function()
	local Other
	do
		Other = setmetatable({}, {
			__tostring = function()
				return "Other"
			end,
		})
		Other.__index = Other
		function Other.new(...)
			local self = setmetatable({}, Other)
			return self:constructor(...) or self
		end
		function Other:constructor()
			self.value = 9
		end
		function Other:take()
			plain.run = function()
				return self.value
			end
			return plain:run()
		end
	end
	return Other.new():take()
end)
show("with this among its parameters", function()
	plain.run = function(self)
		return self.value
	end
	return plain:run()
end)
show("with this and another", function()
	plain.add = function(self, by)
		return self.value + by
	end
	return plain:add(1)
end)
show("without this", function()
	plain.run = function()
		return 5
	end
	return plain:run()
end)
show("method", function()
	local made = {
		value = 6,
		run = function(self)
			return self.value
		end,
	}
	return made:run()
end)
show("function in an object", function()
	local made = {
		value = 7,
		run = function(self)
			return self.value
		end,
	}
	return made:run()
end)
return nil
