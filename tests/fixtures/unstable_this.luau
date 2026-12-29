-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A receiver whose type is still open, but can never become `void`.
local function kept(self, count)
	return count + 1
end
local function whole(self, count)
	return count + 2
end
local function either(self, count)
	return count + 3
end
local function member(self, count)
	return count + 4
end
return {
	either = either,
	kept = kept,
	member = member,
	whole = whole,
}
