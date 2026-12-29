-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx make
-- The factory of the elements can be the variable of a loop, too, and get another name.
local make = function()
	return 9
end
local function elements()
	do
		local _make = function()
			return 0
		end
		local _n = 0
		while true do
			local make = _make
			local n = _n
			local _original = n
			n += 1
			if not (_original < 2) then
				break
			end
			print(make("box"))
			make = function()
				return n
			end
			print(make("box", nil, n))
			if n == 1 then
				local make = "text"
				print(make)
				_make = make
				_n = n
				continue
			end
			_make = make
			_n = n
		end
	end
	return make("box")
end
return {
	elements = elements,
}
