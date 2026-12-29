-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions inside each other, each tried with several signatures.
local deep = pick(function(x0)
	return pick(function(x1)
		return pick(function(x2)
			return pick(function(x3)
				return pick(function(x4)
					return x0 + x1 + x2 + x3 + x4
				end)
			end)
		end)
	end)
end)
local generic = run(function(x0)
	return run(function(x1)
		return run(function(x2)
			return run(function(x3)
				return run(function(x4)
					return x0 + x1 + x2 + x3 + x4
				end)
			end)
		end)
	end)
end)
local rows = pick(function(x)
	local inner = { x, run(function(y)
		local both = { x + y, pick(function(z)
			return x + y + z
		end) }
		return both[1] + both[2]
	end) }
	local _arg0 = function(z)
		local _arg0_1 = function(w)
			return z + w + x
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#inner)
		for _k, _v in inner do
			_newValue[_k] = _arg0_1(_v, _k - 1, inner)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#inner)
	for _k, _v in inner do
		_newValue[_k] = _arg0(_v, _k - 1, inner)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end)
return {
	deep = deep,
	generic = generic,
	rows = rows,
}
