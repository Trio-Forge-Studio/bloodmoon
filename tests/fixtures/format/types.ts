type A={a:string,b?:number;readonly c:boolean,method():void,(x:number):string,new(x:number):A,[key:string]:unknown,get g():number,set g(v:number)}
type Union='first'|"second"|"third"
type LongUnion = "the first member of it" | "the second member of it" | "the third member of it" | undefined
type Inter = A & B & {c:string}
type Fn=(a:string,...b:number[])=>void
type Ctor=abstract new()=>object
type Cond<T> = T extends string ? 'string' : T extends number ? "number" : T extends (infer U extends object)[] ? U : never
type Mapped={readonly [K in keyof T]?:T[K]}; type Minus={-readonly [K in keyof T as `x${K}`]-?:T[K]}
type Tuple=[a:string,b?:number,...rest:boolean[]]; type T2=readonly string[]; type T3=(A|B)[]
type Ind=T['a']["b"][number]; type Q=typeof import('./x'); type G=Map<string,Array<Record<string,number>>>
type Pred=(x:unknown)=>x is string; type Uniq=unique symbol; type Tpl=`${A}-${B}`
interface   Big<in out T> extends Base<T>,Other{ x:T
  y():void


  z:string }
interface VeryLongInterfaceNameForTheTest extends AnotherVeryLongInterfaceName, YetAnotherLongInterfaceName {}
abstract class Foo<T> extends Bar<T> implements Baz,Qux{
  private readonly x=1;static y?:string;declare z:number;'quoted'=1
  static{ init() }
  constructor(private readonly a:string,public b=2){super()}
  abstract foo():void
  protected async bar<U>(this:Foo<T>,u:U):Promise<void>{}
  get v(){return this.x}
  set v(x){}
  [key:string]:unknown;
  *gen(){}
  override o=()=>{}
}
@Service({loadOrder:1})
export class MyService implements OnStart,OnInit{
  @Inject() private readonly logger!:Logger
  @Get("/x")
  handler(@Param('id') id:string){}
  constructor(private readonly playerService: PlayerService, private readonly dataService: DataService) {}
}
@A @B() class Two{}
function f<const T extends readonly unknown[],U>(x:T):x is T
declare function g(callback:(player:Player,character:Model,humanoid:Humanoid)=>void,timeout?:number):RBXScriptConnection
let v:{a:string},w:Array<{a:string,b:number}>,fnType:(()=>void)|undefined
const x=<T>(y), z=foo<string>(1), inst=foo<string>
export type {A,B}; export type * from './t'
