-- Compiled with roblox-ts v3.0.0-dev-d850993
local net = {
	define = function(self, options)
		return function(id)
			local callbacks = {}
			return {
				send = function(self, value)
					print(id, options.value ~= nil)
					local _arg0 = function(callback)
						return callback(value)
					end
					for _k, _v in callbacks do
						_arg0(_v, _k - 1, callbacks)
					end
				end,
				listen = function(self, callback)
					table.insert(callbacks, callback)
					return function()
						table.clear(callbacks)
						return nil
					end
				end,
			}
		end
	end,
}
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(value)
		self.value = value
	end
end
local function pick(...)
	local args = { ... }
	return args
end
local packets = {
	move = net:define({
		value = {
			x = 0,
			name = "",
		},
	})(1),
	ready = net:define({
		value = false,
	})(2),
}
local function route(name, callback)
	(packets[name]):listen(callback)
end
local function run()
	route("move", function(_param)
		local x = _param.x
		local name = _param.name
		return print(x + 1, #name)
	end)
	route("ready", function(ready)
		return print(if ready then "ready" else "waiting")
	end)
	packets.move:send({
		x = 2,
		name = "abc",
	})
	packets.ready:send(true)
	local box = Box.new(3)
	print(box.value + 1)
	local both = { 1, "b" }
	local first = both[1]
	local second = both[2]
	print(first + 1, string.upper(second))
	local swap = pick
	print(swap("j", "k")[2])
end
return {
	run = run,
}
