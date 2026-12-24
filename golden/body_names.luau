-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function whose return type names a variable of its own body, as templates of stores do.
local function createStore()
	local store = combine({
		page = "home",
		list = { 1, 2 },
	})
	return store
end
local store = createStore()
store.subscribe(function(state)
	for _, item in state.list do
		print(item, #state.page)
	end
end)
local lazy = function()
	local held = {}
	return held
end
for key, value in lazy() do
	print(key, value)
end
local Keeper
do
	Keeper = setmetatable({}, {
		__tostring = function()
			return "Keeper"
		end,
	})
	Keeper.__index = Keeper
	function Keeper.new(...)
		local self = setmetatable({}, Keeper)
		return self:constructor(...) or self
	end
	function Keeper:constructor()
		self.kept = "a"
		self.list = { 1 }
		self.change = function(to, all)
			self.kept = string.upper(to)
			local _arg0 = function(x)
				return x + #to
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#all)
			for _k, _v in all do
				_newValue[_k] = _arg0(_v, _k - 1, all)
			end
			-- ▲ ReadonlyArray.map ▲
			return _newValue
		end
	end
end
local function without(cache, name)
	cache[name] = nil
	for key in pairs(cache) do
		cache[key] = nil
	end
	return #some
end
return {
	createStore = createStore,
	without = without,
	store = store,
	lazy = lazy,
	Keeper = Keeper,
}
