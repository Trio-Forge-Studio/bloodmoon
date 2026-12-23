-- Compiled with roblox-ts v3.0.0
local exports = {}
--!native
exports.count = 0
exports.last = "a"
local quiet = 1
local fixed = 5
local function bump()
	exports.count += 1
	exports.last ..= tostring(exports.count)
	quiet = exports.count
	return quiet
end
if exports.count > 1 then
	exports.last = "b"
end
local _binding = {
	p = 1,
}
exports.p = _binding.p
exports.q = _binding.q
if exports.q == nil then
	exports.q = 2
end
print(exports.p, exports.q, exports.empty)
exports.bump = bump
exports.fixed = fixed
return exports
