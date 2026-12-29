-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method of Roblox's read from a union. TypeScript has one type for it where it sees that it
-- does not depend on `this`, and roblox-ts then calls it with `:` whatever its arguments do.
local function onUnion(v, x)
	local _original = x
	x += 1
	v:HasTag(`{_original}`)
	local _fn = v.SetAttribute
	local _original_1 = x
	x += 1
	_fn(v, "a", _original_1)
	local _fn_1 = v.IsA
	local _original_2 = x
	x += 1
	_fn_1(v, `{_original_2}`)
	local _fn_2 = v.FindFirstAncestor
	local _original_3 = x
	x += 1
	_fn_2(v, `{_original_3}`)
	local _original_4 = x
	x += 1
	v:GetPropertyChangedSignal(`{_original_4}`)
	v:GetAttributes()
	return v:WaitForChild("a")
end
local function onSome(v, x)
	local _result = v
	if _result ~= nil then
		local _original = x
		x += 1
		_result:HasTag(`{_original}`)
	end
	local _result_1 = v
	if _result_1 ~= nil then
		local _fn = _result_1.SetAttribute
		local _original = x
		x += 1
		_fn(_result_1, "a", _original)
	end
	local _fn = v.FindFirstChild
	local _original = x
	x += 1
	return _fn(v, `{_original}`)
end
local function onParameter(v, x)
	local _original = x
	x += 1
	v:HasTag(`{_original}`)
	local _fn = v.SetAttribute
	local _original_1 = x
	x += 1
	_fn(v, "a", _original_1)
end
local function onBase(v, x)
	local _fn = v.SetAttribute
	local _original = x
	x += 1
	_fn(v, "a", _original)
	local _original_1 = x
	x += 1
	v:IsAncestorOf(if _original_1 > 1 then v else game)
end
local function onOne(v, w, x)
	local _original = x
	x += 1
	v:SetAttribute("a", _original)
	local _original_1 = x
	x += 1
	w:SetAttribute("a", _original_1)
end
local function onItems(v, w, x)
	local _fn = v.IsA
	local _original = x
	x += 1
	_fn(v, `{_original}`)
	local _fn_1 = w.IsA
	local _original_1 = x
	x += 1
	_fn_1(w, `{_original_1}`)
end
local function onOwn(v, x)
	v:ClearAllChildren()
	local _original = x
	x += 1
	v:IsDescendantOf(v)
end
return {
	onUnion = onUnion,
	onSome = onSome,
	onParameter = onParameter,
	onBase = onBase,
	onOne = onOne,
	onItems = onItems,
	onOwn = onOwn,
}
