// rules: @typescript-eslint/no-unused-vars
import React from "@rbxts/react";
import Roact, { Fragment } from "@rbxts/roact";
import { Button, Other } from "ui";
import * as Ui from "ui";
const Local = () => <Button />;
const attr = 1, spread = {}, child = 2, never = 3;
export const a = (
	<Ui.Frame size={attr} {...spread}>
		{child}
		<textlabel Text="never" />
	</Ui.Frame>
);
export const b = <></>;
