local task = require("@lune/task")
local get = { x = function(self) task.wait(0.01) return 5 end }
local C = {}
C.__index = function(self, k) local g = get[k] if g then return g(self) end return C[k] end
C.__newindex = function(self, k, v) task.wait(0.01) rawset(self, k, v) end
local o = setmetatable({}, C)
local co = coroutine.create(function()
	print("read", pcall(function() return o.x end))
	print("write", pcall(function() o.y = 1 end))
	print("direct", pcall(function() return get.x(o) end))
	print("iter", pcall(function() for k, v in setmetatable({}, {__iter = function() task.wait(0.01) return next, {} end}) do end end))
end)
coroutine.resume(co)
task.wait(0.2)
print(coroutine.status(co))
