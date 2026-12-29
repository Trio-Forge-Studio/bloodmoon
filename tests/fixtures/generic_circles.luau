-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Generic types that lead back to each other with another argument: how their parameters count shows in what fits.
-- `f` leads back to a type that is still being measured, which says nothing of `T`. So `value` alone decides.
print(group(a) .. tostring(1), group(b) + 1)
print(held(c) + 1, held(d) .. tostring(1))
print(given(e) + 1)
print(self(g) + 1, self(h) .. tostring(1))
print(chain(i) .. tostring(1), chain(j) + 1, chain_ok(j) + 1)
return nil
