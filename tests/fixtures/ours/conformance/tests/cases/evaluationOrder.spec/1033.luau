-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local log = ""
		local function classify(n)
			local out = ""
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < n) then
						break
					end
					if i == 2 then
						continue
					end
					out ..= "i"
				end
			end
			local j = n
			while j > 0 do
				j -= 1
				if j == 0 then
					break
				end
			end
			repeat
				do
					out ..= "d"
				end
			until not false
			repeat
				if n == 3 then
					out ..= "3"
					break
				end
				out ..= "?"
				break
			until true
			local _success, _error = pcall(function()
				if n > 100 then
					error("too big", 0)
				end
				out ..= "t"
			end)
			local _thrown
			if not _success then
				_success, _error = xpcall(function(e)
					local _readable = log
					log = _readable .. tostring(e)
				end, TS.keep, _error)
				_thrown = not _success and TS.kept(_error)
			end
			out ..= "f"
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
			return out
		end
		local arr = { 1, 2, 3 }
		local _exp = classify(3)
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal("iid3tf")
		expect(values[2]).to.equal(3)
		expect(log).to.equal("")
	end
end
return {
	test = test,
}
