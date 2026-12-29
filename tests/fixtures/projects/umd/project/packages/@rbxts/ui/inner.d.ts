interface UiProps<T> {
	Ref?: Ui.Ref<T>;
	[Ui.Children]?: Ui.Node[];
}
declare function current(): Ui.Node;
declare const making: typeof Ui.make;
