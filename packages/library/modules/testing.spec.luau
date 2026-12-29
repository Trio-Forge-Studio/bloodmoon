return function(testing)
	for name, work in testing do
		local ok, why = pcall(work)
		assert(not ok and string.find(why, `{name} only works in a test`, 1, true), why)
	end
end
