-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local divisors = {
			[0] = 2,
		}
		local i = 0
		local log = ""
		local function bump()
			log ..= tostring(i)
			return 0
		end
		local function run(xs, value)
			local _result = xs
			if _result ~= nil then
				local _ = table.find(_result, bump()) ~= nil
			end
			local _result_1 = xs
			if _result_1 ~= nil then
				local _original = i
				i += 1
				local _arg1 = bump()
				local _ = (table.find(_result_1, _original, math.max(0, if _arg1 <= -1 then #_result_1 + math.ceil(_arg1) else math.min(_arg1, #_result_1)) + 1) or 0) - 1
			end
			local _result_2 = value
			if _result_2 ~= nil then
				local _ = _result_2 // divisors[bump()]
			end
			local _result_3 = value
			if _result_3 ~= nil then
				i += 1
			end
		end
		run(nil, nil)
		expect(log).to.equal("")
		expect(i).to.equal(0)
		run({ 1 }, Vector3.new(8, 0, 0))
		expect(log).to.equal("011")
		expect(i).to.equal(2)
	end
end
return {
	test = test,
}
