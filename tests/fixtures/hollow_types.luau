-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A mapped type whose keys are not known says nothing of its values, so they may be falsy.
local function partial(p, q)
	if p ~= 0 and p == p and p ~= "" and p then
		print(1)
	end
	local _condition = p
	if _condition ~= 0 and _condition == _condition and _condition ~= "" and _condition then
		_condition = q
	end
	return _condition
end
local function known(p)
	if p then
		print(2)
	end
	return if p then 1 else 2
end
local function byKey(p, q)
	if p ~= 0 and p == p and p ~= "" and p then
		print(3)
	end
	local _condition = q
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = p
	end
	return _condition
end
local function some(p, q)
	if p ~= 0 and p == p and p ~= "" and p then
		print(4)
	end
	if q then
		print(5)
	end
end
local function picked(p, q)
	if p ~= 0 and p == p and p ~= "" and p then
		print(6)
	end
	if not q then
		print(7)
	end
end
local function renamed(p)
	while p ~= 0 and p == p and p ~= "" and p do
		print(8)
		break
	end
end
local function whole(p, q, r)
	if p then
		print(9)
	end
	if q then
		print(10)
	end
	if r then
		print(11)
	end
end
local function listed(p)
	if p then
		print(12)
	end
end
local function mixed(p)
	if p ~= 0 and p == p and p ~= "" and p then
		print(13)
	end
end
local function without(p, q, r, s)
	if p then
		print(14)
	end
	if q then
		print(15)
	end
	if r then
		print(16)
	end
	if s ~= 0 and s == s and s ~= "" and s then
		print(17)
	end
	return p and q
end
local function chosen(p, q, r)
	if p ~= "" and p then
		print(18)
	end
	if q ~= 0 and q == q and q ~= "" and q then
		print(19)
	end
	if r ~= "" and r then
		print(20)
	end
end
local function found(p, q, r, s)
	if p ~= 0 and p == p and p ~= "" and p then
		print(21)
	end
	if q ~= 0 and q == q and q ~= "" and q then
		print(22)
	end
	if r then
		print(23)
	end
	if s then
		print(24)
	end
end
found({
	a = 1,
}, 0, nil, {})
without(1, 1, {}, {})
chosen(1, 0, nil)
partial({}, {})
known({
	a = 1,
})
byKey({
	a = 1,
}, {
	a = 1,
})
some({
	a = 1,
}, {
	c = 1,
})
picked({
	a = 1,
}, nil)
renamed({})
whole({}, {}, {})
listed({})
mixed({})
local Part_
do
	Part_ = setmetatable({}, {
		__tostring = function()
			return "Part_"
		end,
	})
	Part_.__index = Part_
	function Part_.new(...)
		local self = setmetatable({}, Part_)
		return self:constructor(...) or self
	end
	function Part_:constructor()
		self.x = 1
	end
end
local Read
do
	Read = setmetatable({}, {
		__tostring = function()
			return "Read"
		end,
	})
	Read.__index = Read
	function Read.new(...)
		local self = setmetatable({}, Read)
		return self:constructor(...) or self
	end
	function Read:constructor()
		self.x = 2
	end
end
local None_
do
	None_ = setmetatable({}, {
		__tostring = function()
			return "None_"
		end,
	})
	None_.__index = None_
	function None_.new(...)
		local self = setmetatable({}, None_)
		return self:constructor(...) or self
	end
	function None_:constructor()
	end
end
print(Part_.new().x, Read.new().x, None_.new() ~= nil)
return nil
