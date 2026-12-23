-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local foo = (function()
			return "bar"
		end)
		local _result = foo
		if _result ~= nil then
			_result = _result()
		end
		expect(_result).to.equal("bar")
	end
end
return {
	test = test,
}
