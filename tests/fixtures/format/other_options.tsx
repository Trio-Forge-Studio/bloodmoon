// with: experimentalTernaries=true,experimentalOperatorPosition=start,bracketSpacing=false,objectWrap=collapse,bracketSameLine=true,singleAttributePerLine=true,tabWidth=4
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
const short_ = a?b:c
const chosen_ = isTheFirstConditionThatIsLong(player) ? theFirstResultOfTheLot : isTheSecond(player) ? theSecondResult : theThirdAndLastResult
const sum_ = firstOperandOfTheSum + secondOperandOfTheSum * thirdOperandOfTheSum - (fourthOperand - fifthOperand)
const mixed_ = a%b*c + (a*b)%c ** 2 | flags & MASK
const all_ = isAlive(player) && !player.Character?.FindFirstChild('Humanoid') || (player.Team ?? defaultTeam) === undefined
if(isAlive(player)&&distanceTo(player,target)<MAXIMUM_DISTANCE&&player.GetAttribute("CanAttack")===true){attack()}
const fn_ = function(this:void,a=1,{b,c=2}:{b:number,c?:number},[d]=[1]){return a}
const arrow_ = async<T,>(x:T)=>({x})
const curried_ = (first:string)=>(second:number)=>(third:boolean)=>{return first+second}
promise.then(result=>console.log(result),err=>{ warn(err) })
useEffect(()=>{ const c=signal.Connect(update);return ()=>c.Disconnect() },[signal,update])
const names_ = Players.GetPlayers().filter(p=>p.Team===team).map(p=>p.Name).sort((a,b)=>a<b).join(", ")
