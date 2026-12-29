import React, { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from "@rbxts/react";

interface Handle { focus(): void }
export const Input = forwardRef<Handle, { hint: string }>(({ hint }, ref) => {
	const box = useRef<TextBox>();
	useImperativeHandle(ref, () => ({ focus() { box.current?.CaptureFocus(); } }), []);
	return <textbox ref={box} PlaceholderText={hint} />;
});
export function Form() {
	const h = useRef<Handle>();
	useLayoutEffect(() => { h.current?.focus(); }, []);
	return <Input ref={h} hint="a" />;
}
