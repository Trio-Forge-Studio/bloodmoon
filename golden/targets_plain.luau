-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local x
	x = n
	print(x)
end
do
	local x
	x = ({
		x = n,
	}).x
end
do
	local x
	x = ({
		a = n,
	}).a
end
do
	local x
	local _binding = {
		a = { n },
	}
	local _binding_1 = _binding.a
	x = _binding_1[1]
end
do
	local x
	local _binding = { n }
	x = _binding[1]
end
do
	local x
	local _binding = {
		x = n,
	}
	x = _binding.x
end
do
	local x
	x = { n }
end
do
	local x
	x = if n == nil then 1 else n
end
do
	local x
	x = { n }
end
do
	local x = {
		y = 1,
	}
	local _binding = {
		y = n,
	}
	x.y = _binding.y
end
do
	local x
	for _, _binding in { { n } } do
		x = _binding[1]
		print(1)
	end
end
do
	local x
	for _, _binding in { {
		x = n,
	} } do
		x = _binding.x
		print(1)
	end
end
do
	local x
	for _, _v in { n } do
		x = _v
		print(1)
	end
end
return nil
