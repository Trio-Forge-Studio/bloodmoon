-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a generic type's members are bound by decides which operators and macros they get.
local Watched
do
	Watched = setmetatable({}, {
		__tostring = function()
			return "Watched"
		end,
	})
	Watched.__index = Watched
	function Watched.new(...)
		local self = setmetatable({}, Watched)
		return self:constructor(...) or self
	end
	function Watched:constructor(stats)
		self.stats = stats
	end
	function Watched:on(key, run)
		run(self.stats[key])
	end
	function Watched:start()
		self:on("health", function(now, old)
			if now <= 0 and old > 0 then
				print(now + 1, `{now}`)
			end
			if now ~= 0 and now == now and now then
				print("not zero")
			end
			local _condition = old
			if _condition == nil then
				_condition = 1
			end
			print(_condition, if old ~= 0 and old == old and old then 1 else 2)
		end)
		self:on("name", function(now)
			if now < "a" then
				print(#now, now .. "x", if now ~= "" and now then 1 else 2)
			end
		end)
		self:on("list", function(now)
			print(now[1], #now, if now then 1 else 2)
			for _, x in now do
				print(x)
			end
		end)
		self:on("either", function(now)
			return print(if now ~= 0 and now == now and now ~= "" and now then 1 else 2, `{now}`)
		end)
		self:on("maybe", function(now)
			return print(if now ~= 0 and now == now and now then 1 else 2)
		end)
		self:on("flag", function(now)
			return print(if now then 1 else 2, not now)
		end)
	end
end
local function both(it, key, kept, only)
	local n = it[key]
	local m = n
	print(n + m, if n ~= 0 and n == n and n then 1 else 2, n > m, if kept ~= 0 and kept == kept and kept then 1 else 2, if only then 1 else 2, only .. "z")
	local _exp = it.tags
	local _arg0 = function(tag)
		return tag .. "!"
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
return {
	both = both,
	Watched = Watched,
}
