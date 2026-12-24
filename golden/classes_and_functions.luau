-- Compiled with roblox-ts v3.0.0-dev-d850993
local function make(n)
	return n + 1
end
print(make(1))
local size = make.size
print(size)
print(outer(), outer.new().held)
local Tools = {}
do
	local _container = Tools
	local function build()
		return 1
	end
	_container.build = build
end
print(Tools.build())
return nil
