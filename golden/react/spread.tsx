import React, { PropsWithChildren } from "@rbxts/react";

interface BoxProps extends React.InstanceProps<Frame> { pad?: number }
export function Box({ pad, children, ...rest }: BoxProps & PropsWithChildren) { return <frame {...rest} BorderSizePixel={0}>{pad !== undefined && <uipadding PaddingLeft={new UDim(0, pad)} />}{children}</frame>; }
export const a = <Box pad={1} Size={new UDim2()} Event={{ MouseEnter: () => {} }}><textlabel key="t" /></Box>;
