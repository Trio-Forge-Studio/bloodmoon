-- TweenInfo.

local enum = require("./enum")
local value = require("./value")

local function field(name: string): (any) -> any
	return function(raw: any): any
		return raw[name]
	end
end

local T: any = value.define("TweenInfo", {
	get = {
		Time = field("time"),
		EasingStyle = field("style"),
		EasingDirection = field("direction"),
		RepeatCount = field("count"),
		Reverses = field("reverses"),
		DelayTime = field("delay"),
	},
	tostring = function(raw: any): string
		return `Time:{value.short(raw.time)} DelayTime:{value.short(raw.delay)} RepeatCount:{raw.count}`
			.. ` Reverses:{if raw.reverses then "True" else "False"} EasingDirection:{raw.direction.Name}`
			.. ` EasingStyle:{raw.style.Name}`
	end,
})
T.__eq = function(a: any, b: any): boolean
	for name, one in value.raw(a) do
		if value.raw(b)[name] ~= one then
			return false
		end
	end
	return true
end

return value.library("TweenInfo", {
	new = function(time: any, style: any, direction: any, count: any, reverses: any, delay: any): any
		return value.new(T, {
			time = value.float(value.number(time, 1, "new", 1)),
			style = enum.item(style, "EasingStyle", 2, "new", "Quad"),
			direction = enum.item(direction, "EasingDirection", 3, "new", "Out"),
			count = value.number(count, 4, "new"),
			reverses = reverses == true,
			delay = value.float(value.number(delay, 6, "new")),
		})
	end,
})
