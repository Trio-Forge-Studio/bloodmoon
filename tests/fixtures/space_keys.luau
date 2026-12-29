-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members of a namespace, and of the type of `globalThis`, read, written and called by their key.
local Store = {}
do
	local _container = Store
	_container.count = 2
	_container.label = "a"
	_container.size = function()
		return 1
	end
	_container.place = {
		x = 1,
	}
	local fixed = 7
	_container.fixed = fixed
	local function add(by)
		_container.count += by
		return _container.count
	end
	_container.add = add
	local Inner = {}
	do
		local _container_1 = Inner
		_container_1.deep = 1
	end
	_container.Inner = Inner
end
local function writes()
	Store.count = 3
	Store.count += 1
	local _original = Store.count
	Store.count += 1
	local before = _original
	Store.count += 1
	local after = Store.count
	Store.count += Store.fixed
	Store.label ..= "b"
	Store.label = Store.label .. "c"
	local given = (Store.label)
	if Store.maybe == nil then
		Store.maybe = 5
	end
	Store.place.x = 4
	Store.place.x += 1
	Store.Inner.deep = 9
	Store.Inner.deep -= 1
	Store.maybe = Store.maybe + 1
	Store.size = function()
		return 12
	end
	return { before, after, Store.count, Store.label, given, Store.maybe, Store.place.x, Store.Inner.deep, Store.size(), Store.add(1) }
end
local function keys(key)
	Store[key] = 1
	local name = "label"
	Store[name] = "z"
	return { Store.count, Store.maybe, Store.label }
end
local function others(all)
	all.held = 1
	all.held += 2
	all.held += 1
	return all.held + all.made(all.held)
end
return {
	writes = writes,
	keys = keys,
	others = others,
}
