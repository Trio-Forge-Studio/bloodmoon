import React, { Children, cloneElement, isValidElement, PropsWithChildren } from "@rbxts/react";

export function C(props: PropsWithChildren) { return <frame>{Children.map(props.children, (c, i) => isValidElement(c) ? cloneElement(c, { key: i }) : c)}</frame>; }
