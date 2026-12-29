local o = setmetatable({a=1}, { __metatable = {}, __iter = function(t) return next, {z=1} end })
print("clone", pcall(table.clone, o))
print("freeze", pcall(table.freeze, o))
print("getmt", getmetatable(o))
for k, v in o do print("iter", k, v) end
