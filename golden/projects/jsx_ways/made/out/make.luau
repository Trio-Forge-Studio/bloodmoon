-- Compiled with roblox-ts v3.0.0-dev-d850993
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		kind = "node",
	}
end
local Fragment = "fragment"
local All = "all"
local function Frame(props)
	return {
		kind = "frame",
	}
end
return {
	createElement = createElement,
	Frame = Frame,
	Fragment = Fragment,
	All = All,
}
