-- Compiled with roblox-ts v3.0.0-dev-d850993
local function own(a, b)
	local c = a
	local d = b
	for _, text in a.list do
		print(text, a:own(), b:own(), b.has)
	end
	print(#c.list, d.list[1], a.has)
	local list = a.list
	local has = a.has
	return { list, has }
end
local function two(l, r, h)
	print(l.left, l.right, l.has, r.left, r.right, r.has)
	return h.left + h.right
end
local through = function(m, f)
	return m.far + m.middle + f.far + f.middle
end
local parts = function(b, m)
	return b.tag .. tostring(b.mark) .. tostring(b.both) .. tostring(m.given) .. tostring(m.mixed)
end
local items = function(i, h)
	return #i.item + #h.item + #h:same().item + #i:same():same().item
end
local twice = function(t)
	return t.twice + t.late
end
return {
	own = own,
	two = two,
	through = through,
	parts = parts,
	items = items,
	twice = twice,
}
