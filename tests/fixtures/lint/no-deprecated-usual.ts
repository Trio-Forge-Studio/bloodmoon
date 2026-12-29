// rules: @typescript-eslint/no-deprecated [{ "allow": ["FilterType", "FilterDescendantsInstances", "AddToFilter"] }]
const params = new RaycastParams();
params.FilterType = Enum.RaycastFilterType.Include;
params.FilterDescendantsInstances = [];
params.AddToFilter([]);
const other = new OverlapParams();
other.FilterType = Enum.RaycastFilterType.Include;
print(other.FilterDescendantsInstances, params.FilterType, params["FilterType"]);
