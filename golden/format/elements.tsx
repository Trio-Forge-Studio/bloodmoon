const a = <frame Size={size} Position={new UDim2(0,0,0,0)}/>
const b = <textlabel key="title" Text='a "quoted" text' Event={{MouseButton1Click:()=>print("clicked"),MouseEnter:onEnter}} {...props}></textlabel>
function App({visible,items}:Props){
  const [open,setOpen]=useState(false)
  return <screengui ResetOnSpawn={false}>
    {visible&&<Menu/>}
    {visible?<Menu open={open}/>:<Closed/>}
    {items.map(item=><Item key={item.id} {...item} onClick={()=>{setOpen(!open)}}/>)}

    <>
      <Child/>
    </>
    {/* a comment */}
    {
      // another
    }
    text that is so long that it has to be put on more than one line, {name} and what follows it.
    <b>bold</b>{" "}
    <i>italic</i>
  </screengui>
}
const c = open ? <A/> : <B a={1}/>
const d = cond && <uilistlayout FillDirection="Horizontal" HorizontalAlignment={Enum.HorizontalAlignment.Center}/>
const e = <Trans>Hello {" "} world</Trans>
const f = <Generic<string> value="a" render={(x)=><frame/>}/>, g = <a.b.c x:y="1"/>
