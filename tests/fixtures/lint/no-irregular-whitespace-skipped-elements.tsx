// rules: no-irregular-whitespace [{ "skipJSXText": true, "skipTemplates": true }]
import React from "@rbxts/react";
export const a = <frame Name=" "> ab</frame>;
export const b = (
	<frame key={" "}>
		 x {` `}
	</frame>
);
