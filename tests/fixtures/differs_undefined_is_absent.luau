-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A field or a key whose value is `undefined` is not there in Luau.
local patch = {
	hp = nil,
}
print("in:", patch.hp ~= nil)
local _object = {
	hp = 7,
}
for _k, _v in patch do
	_object[_k] = _v
end
print("a spread over another:", _object.hp)
local rewards = {}
rewards.win = nil
print("has:", rewards.win ~= nil)
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in rewards do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print("size:", _size)
print("get:", (rewards.win))
return nil
