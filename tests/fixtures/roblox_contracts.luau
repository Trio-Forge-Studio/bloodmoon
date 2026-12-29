-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Networking: contracts, middleware over tuples, and pages of results.
local function client(names)
	local out = {}
	for _, name in names do
		out[name] = {
			fire = function(...)
				local args = { ... }
				return event:FireServer(name, args)
			end,
			call = function(...)
				local args = { ... }
				return TS.Promise.new(function(done, fail)
					local ok, v = pcall(function()
						return remote:InvokeServer(name, args)
					end)
					if ok then
						done(v)
					else
						fail(v)
					end
				end)
			end,
		}
	end
	return out
end
local function serve(handlers, limit)
	if limit == nil then
		limit = 10
	end
	local used = {}
	remote.OnServerInvoke = function(player, name, args)
		if not (type(name) == "string") or not (type(args) == "table") then
			return nil
		end
		local _condition = used[player]
		if _condition == nil then
			_condition = 0
		end
		local n = _condition + 1
		used[player] = n
		if n > limit then
			error(`{player.Name} asks too much`, 0)
		end
		local f = handlers[name]
		local _result = f
		if _result ~= nil then
			_result = _result(player, unpack(args))
		end
		return _result
	end
	task.spawn(function()
		while true do
			local _value = task.wait(1)
			if not (_value ~= 0 and _value == _value and _value) then
				break
			end
			table.clear(used)
		end
	end)
end
local shop = client({ "buy", "stock", "tip" })
shop.buy:call("hat", 2):andThen(function(ok)
	return print(if ok then "yes" else "no")
end):catch(function(e)
	return warn(e)
end)
shop.tip:fire(5)
local total = TS.async(function()
	local s = TS.await(shop.stock:call())
	local n = 0
	for _, c in s do
		n += c
	end
	return n
end)
serve({
	buy = function(p, id, n)
		return p.UserId > 0 and id ~= "" and n > 0
	end,
	stock = function()
		return {
			hat = 1,
		}
	end,
})
local curry = function(f, ...)
	local a = { ... }
	return function(...)
		local b = { ... }
		local _array = {}
		local _length = #_array
		local _aLength = #a
		table.move(a, 1, _aLength, _length + 1, _array)
		_length += _aLength
		table.move(b, 1, #b, _length + 1, _array)
		return f(unpack(_array))
	end
end
print(curry(function(x, y, z)
	return `{x}{y}{z}`
end, 1, "a")(true))
local function pages(p)
	return TS.generator(function()
		while true do
			for _, v in p:GetCurrentPage() do
				coroutine.yield(v)
			end
			if p.IsFinished then
				return nil
			end
			p:AdvanceToNextPageAsync()
		end
	end)
end
for _result in pages({}).next do
	if _result.done then
		break
	end
	local f = _result.value
	print(f.Username, f.Id, f.IsOnline)
end
return {
	client = client,
	serve = serve,
	total = total,
}
