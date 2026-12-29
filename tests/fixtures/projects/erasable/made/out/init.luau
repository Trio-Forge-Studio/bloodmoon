-- Compiled with roblox-ts v3.0.0-dev-d850993
local Plain
do
	Plain = {}
	function Plain:constructor(protected_, own)
		self.made = protected_
	end
	function Plain:twice()
		return self.made * 2
	end
end
local same = function(n)
	return n
end
return {
	Plain = Plain,
	same = same,
}
