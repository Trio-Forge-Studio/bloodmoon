-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local failure = {
			message = "failed",
		}
		local failures = { failure }
		local remaining = {}
		local function read(enabled)
			local _success, _left, _value = pcall(function()
				if enabled then
					-- ▼ Array.pop ▼
					local _length = #values
					local _result = values[_length]
					values[_length] = nil
					-- ▲ Array.pop ▲
					-- ▼ Array.pop ▼
					local _length_1 = #values
					local _result_1 = values[_length_1]
					values[_length_1] = nil
					-- ▲ Array.pop ▲
					return true, table.pack(_result, _result_1)
				end
				-- ▼ Array.pop ▼
				local _length = #failures
				local _result = failures[_length]
				failures[_length] = nil
				-- ▲ Array.pop ▲
				error(_result)
			end)
			local _thrown
			if not _success then
				_success, _left, _value = xpcall(function(error)
					expect(error).to.equal(failure)
					-- ▼ Array.pop ▼
					local _length = #values
					local _result = values[_length]
					values[_length] = nil
					-- ▲ Array.pop ▲
					return true, table.pack(0, _result)
				end, TS.keep, _left)
				_thrown = not _success and TS.kept(_left)
			end
			table.insert(remaining, #values)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return unpack(_value, 1, _value.n)
			end
		end
		local first = { read(true) }
		expect(first[1]).to.equal(4)
		expect(first[2]).to.equal(3)
		expect(#failures).to.equal(1)
		local second = { read(false) }
		expect(second[1]).to.equal(0)
		expect(second[2]).to.equal(2)
		expect(#failures).to.equal(0)
		expect(table.concat(remaining, ",")).to.equal("2,1")
		expect(table.concat(values, ",")).to.equal("1")
	end
end
return {
	test = test,
}
