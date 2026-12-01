// 4. feladat: Solve the equation systems on the set of real number pairs
window.F4=[
{id:'a',task:'a) \\(x+y=-3,\\quad x\\cdot y=-10\\)',xr:[-7,4],yr:[-7,7],ys:0.8,
 f:{fn:x=>-3-x,name:'y = −3 − x',lab:[-6.9,5.2,'start']},
 g:{fn:x=>Math.abs(x)<0.05?NaN:-10/x,name:'y = −10 / x',lab:[0.3,6.3,'start']},
 xs:[[2,-5],[-5,2]],
 steps:[
 {add:[],en:['Recognise the type','The system gives the sum and the product of \\(x\\) and \\(y\\). By Vieta\'s formulas, \\(x\\) and \\(y\\) are the two roots of \\(t^2-(x+y)t+xy=0\\).'],
  hu:['A típus felismerése','Az egyenletrendszer \\(x\\) és \\(y\\) összegét és szorzatát adja meg. A Viète-formulák szerint \\(x\\) és \\(y\\) a \\(t^2-(x+y)t+xy=0\\) egyenlet két gyöke.']},
 {add:[],en:['Write the quadratic','\\(t^2-(-3)t+(-10)=0\\), that is \\(t^2+3t-10=0\\). (Substitution gives the same: \\(y=-3-x\\), \\(x(-3-x)=-10\\Rightarrow x^2+3x-10=0\\).)'],
  hu:['A másodfokú egyenlet','\\(t^2-(-3)t+(-10)=0\\), vagyis \\(t^2+3t-10=0\\). (Behelyettesítéssel ugyanez jön ki: \\(y=-3-x\\), \\(x(-3-x)=-10\\Rightarrow x^2+3x-10=0\\).)']},
 {add:[],en:['Solve','\\((t+5)(t-2)=0\\), so \\(t=2\\) or \\(t=-5\\). One of them is \\(x\\), the other is \\(y\\), in both orders.'],
  hu:['Megoldás','\\((t+5)(t-2)=0\\), tehát \\(t=2\\) vagy \\(t=-5\\). Az egyik \\(x\\), a másik \\(y\\), mindkét sorrendben.']},
 {add:['f','g','xs'],en:['Check and answer','\\(2+(-5)=-3\\) ✓, \\(2\\cdot(-5)=-10\\) ✓. On the graph: the line \\(y=-3-x\\) and the hyperbola \\(y=-\\frac{10}{x}\\) meet at exactly these two points.'],
  hu:['Ellenőrzés és válasz','\\(2+(-5)=-3\\) ✓, \\(2\\cdot(-5)=-10\\) ✓. A grafikonon az \\(y=-3-x\\) egyenes és az \\(y=-\\frac{10}{x}\\) hiperbola pontosan ebben a két pontban metszi egymást.'],ans:'\\((2;\\,-5)\\ \\text{ and }\\ (-5;\\,2)\\)'}
 ]},
{id:'b',task:'b) \\(x^2+y^2=34,\\quad x-y=2\\)',
 steps:[
 {en:['Express from the linear equation','The second equation is linear: \\(x=y+2\\).'],
  hu:['Kifejezés a lineáris egyenletből','A második egyenlet lineáris: \\(x=y+2\\).']},
 {en:['Substitute','\\((y+2)^2+y^2=34\\Rightarrow y^2+4y+4+y^2=34\\Rightarrow 2y^2+4y-30=0\\). Divide by 2: \\(y^2+2y-15=0\\).'],
  hu:['Behelyettesítés','\\((y+2)^2+y^2=34\\Rightarrow y^2+4y+4+y^2=34\\Rightarrow 2y^2+4y-30=0\\). Osztva 2-vel: \\(y^2+2y-15=0\\).']},
 {en:['Solve for y','Two numbers with sum \\(-2\\) and product \\(-15\\): \\(3\\) and \\(-5\\). So \\(y=3\\) or \\(y=-5\\).'],
  hu:['Megoldás y-ra','Két szám, amelyek összege \\(-2\\), szorzata \\(-15\\): \\(3\\) és \\(-5\\). Tehát \\(y=3\\) vagy \\(y=-5\\).']},
 {en:['Find x for each y','\\(y=3\\Rightarrow x=5\\). \\(y=-5\\Rightarrow x=-3\\).'],
  hu:['A hozzájuk tartozó x','\\(y=3\\Rightarrow x=5\\). \\(y=-5\\Rightarrow x=-3\\).']},
 {en:['Check and answer','\\((5;3)\\): \\(25+9=34\\) ✓, \\(5-3=2\\) ✓. \\((-3;-5)\\): \\(9+25=34\\) ✓, \\(-3-(-5)=2\\) ✓.'],
  hu:['Ellenőrzés és válasz','\\((5;3)\\): \\(25+9=34\\) ✓, \\(5-3=2\\) ✓. \\((-3;-5)\\): \\(9+25=34\\) ✓, \\(-3-(-5)=2\\) ✓.'],ans:'\\((5;\\,3)\\ \\text{ and }\\ (-3;\\,-5)\\)'}
 ]},
{id:'c',task:'c) \\(4x^2+4y^2=17xy,\\quad x+y=10\\)',
 steps:[
 {en:['Recognise the type','Every term of the first equation has degree 2 (\\(x^2,\\ y^2,\\ xy\\)), and there is no constant: it is homogeneous. Rearranged: \\(4x^2-17xy+4y^2=0\\).'],
  hu:['A típus felismerése','Az első egyenlet minden tagja másodfokú (\\(x^2,\\ y^2,\\ xy\\)), és nincs konstans tag: homogén. Rendezve: \\(4x^2-17xy+4y^2=0\\).']},
 {en:['Divide by y²','If \\(y=0\\), then \\(x=0\\) too, but \\(0+0\\neq10\\). So \\(y\\neq0\\), and we may divide by \\(y^2\\). Let \\(t=\\frac xy\\): \\(4t^2-17t+4=0\\).'],
  hu:['Osztás y²-tel','Ha \\(y=0\\), akkor \\(x=0\\) is, de \\(0+0\\neq10\\). Tehát \\(y\\neq0\\), oszthatunk \\(y^2\\)-tel. Legyen \\(t=\\frac xy\\): \\(4t^2-17t+4=0\\).']},
 {en:['Solve for t','\\(D=289-64=225\\), \\(t=\\frac{17\\pm15}{8}\\), so \\(t=4\\) or \\(t=\\frac14\\).'],
  hu:['Megoldás t-re','\\(D=289-64=225\\), \\(t=\\frac{17\\pm15}{8}\\), tehát \\(t=4\\) vagy \\(t=\\frac14\\).']},
 {en:['Use x + y = 10','\\(t=4\\): \\(x=4y\\), \\(5y=10\\), \\(y=2,\\ x=8\\). \\(t=\\frac14\\): \\(y=4x\\), \\(5x=10\\), \\(x=2,\\ y=8\\).'],
  hu:['Az x + y = 10 felhasználása','\\(t=4\\): \\(x=4y\\), \\(5y=10\\), \\(y=2,\\ x=8\\). \\(t=\\frac14\\): \\(y=4x\\), \\(5x=10\\), \\(x=2,\\ y=8\\).']},
 {en:['Check and answer','\\((8;2)\\): \\(4\\cdot64+4\\cdot4=272\\) and \\(17\\cdot8\\cdot2=272\\) ✓, \\(8+2=10\\) ✓. \\((2;8)\\) works in the same way, because the system is symmetric.'],
  hu:['Ellenőrzés és válasz','\\((8;2)\\): \\(4\\cdot64+4\\cdot4=272\\) és \\(17\\cdot8\\cdot2=272\\) ✓, \\(8+2=10\\) ✓. A \\((2;8)\\) ugyanígy jó, mert a rendszer szimmetrikus.'],ans:'\\((8;\\,2)\\ \\text{ and }\\ (2;\\,8)\\)'}
 ]}
];
