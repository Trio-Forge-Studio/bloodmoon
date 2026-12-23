-- REFUSED 1
13:25: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
13:26: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
13:43: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
14:26: TS2786: 'Box' cannot be used as a JSX component.
14:26: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
14:46: TS2322: Type 'number' is not assignable to type 'JsxNode'.
15:28: TS2786: 'Box' cannot be used as a JSX component.
15:28: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
15:42: TS2322: Type 'number' is not assignable to type 'JsxNode'.
16:28: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
16:29: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
17:25: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
17:26: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
-- REFUSED 2
13:25: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
13:26: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
13:45: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
14:27: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
14:28: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
14:52: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
-- REFUSED 3
11:26: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
11:27: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
11:53: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
-- REFUSED 4
11:26: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
11:27: TS2552: Cannot find name 'Roact'. Did you mean 'React'?
11:53: TS2339: Property 'box' does not exist on type 'JSX.IntrinsicElements'.
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx ui.render.create
local ui = {
	render = {
		create = function()
			return 1
		end,
	},
}
local function replace()
	ui.render.create = function()
		return 2
	end
	return 0
end
local n = 0
local _fn = ui.render.create
local _exp = {
	value = replace(),
}
local _original = n
n += 1
local result = _fn("box", _exp, _original)
return {
	result = result,
}
