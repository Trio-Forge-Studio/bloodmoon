import Ui from "@rbxts/ui";

export const plain = <frame Ref={held => print(held.size)} />;
const node: Ui.Node = current();
const props: UiProps<string> = { Ref: held => print(held.upper()), [Ui.Children]: [node] };
print(node.kind, props[Ui.Children]?.size(), making("a").kind);
