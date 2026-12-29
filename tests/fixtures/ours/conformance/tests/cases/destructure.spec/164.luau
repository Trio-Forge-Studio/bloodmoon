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
		local original = (function()
			calls += 1
			return if calls <= 3 then calls else nil, nil
		end)
		local replacement = (function()
			error("replacement iterator must not be called", 0)
		end)
		local iterator = original
		local _binding = iterator
		local _value = { _binding() }
		local _done = _value[1] == nil
		local _binding_1 = if _done then nil else _value
		local first = _binding_1[1]
		local value = _binding_1[2]
		if value == nil then
			iterator = replacement
			local _ = iterator
			value = 99
		end
		local _value_1
		if not _done then
			local _value_2 = { _binding() }
			_done = _value_2[1] == nil
			_value_1 = if _done then nil else _value_2
		end
		local second = _value_1
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = { _binding() }
				if _value_2[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		local rest = _rest
		expect(first).to.equal(1)
		expect(value).to.equal(99)
		expect(second[1]).to.equal(2)
		expect(rest[1][1]).to.equal(3)
		expect(#rest).to.equal(1)
		expect(calls).to.equal(4)
		expect(iterator).to.equal(replacement)
	end
end
return {
	test = test,
}
