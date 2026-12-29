-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a `forEach` takes out and puts back: JavaScript comes to it again, since it stands at the end then.
local tags = {
	red = true,
}
local visits = 0
local _arg0 = function(tag)
	visits += 1
	if visits > 1 then
		return nil
	end
	tags[tag] = nil
	tags[tag] = true
end
for _v in tags do
	_arg0(_v, _v, tags)
end
print("a set:", visits)
local scores = {
	red = 1,
}
visits = 0
local _arg0_1 = function(score, name)
	visits += 1
	if visits > 1 then
		return nil
	end
	scores[name] = nil
	scores[name] = score
end
for _k, _v in scores do
	_arg0_1(_v, _k, scores)
end
print("a map:", visits)
return nil
