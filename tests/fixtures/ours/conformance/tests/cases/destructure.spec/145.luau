-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local iterator
		iterator = (function()
			calls += 1
			iterator = (function()
				error("replacement iterator must not be called", 0)
			end)
			return if calls <= 3 then calls else nil
		end)
		local _binding = iterator
		local _value = _binding()
		local _done = _value == nil
		local first = _value
		local _value_1
		if not _done then
			local _value_2 = _binding()
			_done = _value_2 == nil
			_value_1 = _value_2
		end
		local second = _value_1
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = _binding()
				if _value_2 == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		local rest = _rest
		expect(first).to.equal(1)
		expect(second).to.equal(2)
		expect(table.concat(rest, ",")).to.equal("3")
		expect(calls).to.equal(4)
	end
end
return {
	test = test,
}
