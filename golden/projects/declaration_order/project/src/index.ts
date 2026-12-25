declare const holder: Instance;
export const found = holder.WaitForChild("x");
export const both = [found, holder.WaitForChild("x")];
