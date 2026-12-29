-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	local function pair()
		return 7, 8
	end
	do
		local function none()
		end
		local function values()
			return 7, (none())
		end
		local function relay()
			local _success, _left, _value = xpcall(function()
				return true, table.pack(values())
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			expect(true).to.equal(true)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return unpack(_value, 1, _value.n)
			end
		end
		expect(select("#", values())).to.equal(2)
		expect(select("#", relay())).to.equal(2)
		local function stop()
			local _success, _left = xpcall(function()
				return true
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			expect(true).to.equal(true)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return nil
			end
		end
		expect(select("#", pcall(stop))).to.equal(2)
		local count = { utf8.len("abc") }
		expect(select("#", unpack(count))).to.equal(1)
		if count[1] ~= false then
			expect(select("#", unpack(count))).to.equal(1)
		end
	end
end
return {
	test = test,
}
