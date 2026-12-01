// 3. feladat: Solve the equations on the set of real numbers
window.F3=[
{id:'a',task:'a) \\(4x^4+11x^2-3=0\\)',
 steps:[
 {en:['Note on the task','On the sheet it says \\(4x^4+11x-3=0\\). This is very likely a typo for \\(4x^4+11x^2-3=0\\): that is the type of this exercise group (equations reducible to quadratics). Check with your teacher!'],
  hu:['Megjegyzés a feladathoz','A lapon \\(4x^4+11x-3=0\\) szerepel. Ez szinte biztosan elírás, \\(4x^4+11x^2-3=0\\) a helyes: ez a feladatcsoport a másodfokúra visszavezethető egyenletekről szól. Kérdezd meg a tanárt!']},
 {en:['New variable','Only \\(x^4\\) and \\(x^2\\) appear, and \\(x^4=(x^2)^2\\). Let \\(t=x^2\\) (\\(t\\ge0\\)): \\(4t^2+11t-3=0\\).'],
  hu:['Új ismeretlen','Csak \\(x^4\\) és \\(x^2\\) szerepel, és \\(x^4=(x^2)^2\\). Legyen \\(t=x^2\\) (\\(t\\ge0\\)): \\(4t^2+11t-3=0\\).']},
 {en:['Solve for t','\\(D=121+48=169\\), \\(t=\\frac{-11\\pm13}{8}\\), so \\(t_1=\\frac14\\) and \\(t_2=-3\\).'],
  hu:['Megoldás t-re','\\(D=121+48=169\\), \\(t=\\frac{-11\\pm13}{8}\\), tehát \\(t_1=\\frac14\\) és \\(t_2=-3\\).']},
 {en:['Substitute back','\\(x^2=\\frac14\\Rightarrow x=\\pm\\frac12\\). \\(x^2=-3\\) has no real solution, so we reject it.'],
  hu:['Visszahelyettesítés','\\(x^2=\\frac14\\Rightarrow x=\\pm\\frac12\\). Az \\(x^2=-3\\)-nak nincs valós megoldása, elvetjük.']},
 {en:['Check and answer','\\(x=\\frac12\\): \\(4\\cdot\\frac1{16}+11\\cdot\\frac14-3=\\frac14+\\frac{11}4-3=0\\) ✓. The same holds for \\(-\\frac12\\), because only even powers appear.'],
  hu:['Ellenőrzés és válasz','\\(x=\\frac12\\): \\(4\\cdot\\frac1{16}+11\\cdot\\frac14-3=\\frac14+\\frac{11}4-3=0\\) ✓. A \\(-\\frac12\\)-re ugyanez, mert csak páros kitevők vannak.'],ans:'\\(x_1=\\tfrac12,\\quad x_2=-\\tfrac12\\)'}
 ]},
{id:'b',task:'b) \\(x^6-26x^3-27=0\\)',
 steps:[
 {en:['New variable','\\(x^6=(x^3)^2\\). Let \\(t=x^3\\): \\(t^2-26t-27=0\\).'],
  hu:['Új ismeretlen','\\(x^6=(x^3)^2\\). Legyen \\(t=x^3\\): \\(t^2-26t-27=0\\).']},
 {en:['Solve for t','Two numbers with sum \\(26\\) and product \\(-27\\): \\(27\\) and \\(-1\\). So \\((t-27)(t+1)=0\\), \\(t_1=27\\), \\(t_2=-1\\).'],
  hu:['Megoldás t-re','Két szám, amelyek összege \\(26\\), szorzata \\(-27\\): \\(27\\) és \\(-1\\). Tehát \\((t-27)(t+1)=0\\), \\(t_1=27\\), \\(t_2=-1\\).']},
 {en:['Substitute back','\\(x^3=27\\Rightarrow x=3\\). \\(x^3=-1\\Rightarrow x=-1\\). A cube root of a negative number is fine, so we keep both.'],
  hu:['Visszahelyettesítés','\\(x^3=27\\Rightarrow x=3\\). \\(x^3=-1\\Rightarrow x=-1\\). Negatív számból is lehet köbgyököt vonni, ezért mindkettő marad.']},
 {en:['Check and answer','\\(x=3\\): \\(729-702-27=0\\) ✓. \\(x=-1\\): \\(1+26-27=0\\) ✓.'],
  hu:['Ellenőrzés és válasz','\\(x=3\\): \\(729-702-27=0\\) ✓. \\(x=-1\\): \\(1+26-27=0\\) ✓.'],ans:'\\(x_1=3,\\quad x_2=-1\\)'}
 ]},
{id:'c',task:'c) \\(\\sqrt{x-1}=x-3\\)',xr:[0,7],yr:[-3,4],
 f:{fn:x=>x>=1?Math.sqrt(x-1):NaN,name:'f(x) = √(x−1)',lab:[1.1,1.6,'start']},
 g:{fn:x=>x-3,name:'g(x) = x − 3',lab:[3.4,-0.9,'start']},
 xs:[[5,2]],sol:{pts:[5]},
 steps:[
 {add:[],en:['Conditions','Under the root: \\(x-1\\ge0\\), so \\(x\\ge1\\). A square root is never negative, so the right side must be \\(\\ge0\\) too: \\(x-3\\ge0\\), so \\(x\\ge3\\). Together: \\(x\\ge3\\).'],
  hu:['Kikötés','A gyök alatt \\(x-1\\ge0\\), tehát \\(x\\ge1\\). A négyzetgyök nem lehet negatív, ezért a jobb oldal is \\(\\ge0\\): \\(x-3\\ge0\\), vagyis \\(x\\ge3\\). Együtt: \\(x\\ge3\\).']},
 {add:[],en:['Square both sides','\\(x-1=(x-3)^2=x^2-6x+9\\). Rearrange: \\(x^2-7x+10=0\\).'],
  hu:['Négyzetre emelés','\\(x-1=(x-3)^2=x^2-6x+9\\). Rendezve: \\(x^2-7x+10=0\\).']},
 {add:[],en:['Solve','Two numbers with sum \\(7\\) and product \\(10\\): \\(2\\) and \\(5\\). So \\(x_1=2\\), \\(x_2=5\\).'],
  hu:['Megoldás','Két szám, amelyek összege \\(7\\), szorzata \\(10\\): \\(2\\) és \\(5\\). Tehát \\(x_1=2\\), \\(x_2=5\\).']},
 {add:['f','g'],en:['Check','\\(x=2\\) breaks the condition \\(x\\ge3\\). Substituting: \\(\\sqrt1=1\\), but \\(2-3=-1\\). It is an extraneous root. \\(x=5\\): \\(\\sqrt4=2=5-3\\) ✓. On the graph the two curves meet only once.'],
  hu:['Ellenőrzés','A \\(2\\) nem felel meg az \\(x\\ge3\\) kikötésnek. Behelyettesítve: \\(\\sqrt1=1\\), de \\(2-3=-1\\). Ez hamis gyök. \\(x=5\\): \\(\\sqrt4=2=5-3\\) ✓. A grafikonon is csak egyszer metszi egymást a két görbe.']},
 {add:['xs','sol'],en:['Answer','The only solution is the intersection point \\((5;\\,2)\\).'],
  hu:['Válasz','Az egyetlen megoldás az \\((5;\\,2)\\) metszéspont x-koordinátája.'],ans:'\\(x=5\\)'}
 ]},
{id:'d',task:'d) \\(\\sqrt{x+3}-2x=5\\)',xr:[-4,1],yr:[-3,4],ys:0.75,
 f:{fn:x=>x>=-3?Math.sqrt(x+3):NaN,name:'f(x) = √(x+3)',lab:[-0.2,2.2,'start']},
 g:{fn:x=>2*x+5,name:'g(x) = 2x + 5',lab:[-2.1,-2.4,'start']},
 xs:[[-2,1,'l']],sol:{pts:[-2]},
 steps:[
 {add:[],en:['Isolate the root','Move \\(-2x\\) to the right: \\(\\sqrt{x+3}=2x+5\\).'],
  hu:['A gyök izolálása','A \\(-2x\\)-et átvisszük a jobb oldalra: \\(\\sqrt{x+3}=2x+5\\).']},
 {add:[],en:['Conditions','\\(x+3\\ge0\\Rightarrow x\\ge-3\\), and \\(2x+5\\ge0\\Rightarrow x\\ge-2.5\\). Together: \\(x\\ge-2.5\\).'],
  hu:['Kikötés','\\(x+3\\ge0\\Rightarrow x\\ge-3\\), és \\(2x+5\\ge0\\Rightarrow x\\ge-2{,}5\\). Együtt: \\(x\\ge-2{,}5\\).']},
 {add:[],en:['Square both sides','\\(x+3=(2x+5)^2=4x^2+20x+25\\). Rearrange: \\(4x^2+19x+22=0\\).'],
  hu:['Négyzetre emelés','\\(x+3=(2x+5)^2=4x^2+20x+25\\). Rendezve: \\(4x^2+19x+22=0\\).']},
 {add:[],en:['Solve','\\(D=361-352=9\\), \\(x=\\frac{-19\\pm3}{8}\\), so \\(x_1=-2\\) and \\(x_2=-\\frac{11}{4}=-2.75\\).'],
  hu:['Megoldás','\\(D=361-352=9\\), \\(x=\\frac{-19\\pm3}{8}\\), tehát \\(x_1=-2\\) és \\(x_2=-\\frac{11}{4}=-2{,}75\\).']},
 {add:['f','g','xs','sol'],en:['Check and answer','\\(-2.75\\lt-2.5\\), so it breaks the condition: \\(\\sqrt{0.25}=0.5\\), but \\(2\\cdot(-2.75)+5=-0.5\\). Extraneous. \\(x=-2\\): \\(\\sqrt1-2\\cdot(-2)=1+4=5\\) ✓.'],
  hu:['Ellenőrzés és válasz','\\(-2{,}75\\lt-2{,}5\\), tehát nem felel meg a kikötésnek: \\(\\sqrt{0{,}25}=0{,}5\\), de \\(2\\cdot(-2{,}75)+5=-0{,}5\\). Hamis gyök. \\(x=-2\\): \\(\\sqrt1-2\\cdot(-2)=1+4=5\\) ✓.'],ans:'\\(x=-2\\)'}
 ]}
];
