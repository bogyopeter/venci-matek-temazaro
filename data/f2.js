// 2. feladat: Solve the inequalities on the set of real numbers
window.F2=[
{id:'a',task:'a) \\(-5x^2+7x+6\\le 0\\)',xr:[-2,3],yr:[-6,9],ys:1/3,yt:1,
 f:{fn:x=>-5*x*x+7*x+6,name:'f(x) = −5x² + 7x + 6',lab:[1.25,8.2,'start']},
 fp:[[-1,-6],[-0.6,0],[0,6],[0.7,8.45],[1,8],[2,0]],sol:{iv:[[null,-0.6,0,1],[2,null,1,0]]},
 steps:[
 {add:[],en:['What are we looking for?','The right side is already 0. Let \\(f(x)=-5x^2+7x+6\\). We need the x-values where \\(f(x)\\) is negative or zero, i.e. where the graph is below or on the x-axis.'],
  hu:['Mit keresünk?','A jobb oldal már 0. Legyen \\(f(x)=-5x^2+7x+6\\). Azok az x-ek kellenek, ahol \\(f(x)\\) negatív vagy nulla, vagyis ahol a grafikon az x-tengely alatt van vagy azon.']},
 {add:[],en:['Find the roots','\\(a=-5,\\ b=7,\\ c=6\\). \\(D=7^2-4\\cdot(-5)\\cdot6=49+120=169\\). \\(x_{1,2}=\\frac{-7\\pm13}{-10}\\), so \\(x_1=-0.6\\) and \\(x_2=2\\).'],
  hu:['A gyökök','\\(a=-5,\\ b=7,\\ c=6\\). \\(D=7^2-4\\cdot(-5)\\cdot6=49+120=169\\). \\(x_{1,2}=\\frac{-7\\pm13}{-10}\\), tehát \\(x_1=-0{,}6\\) és \\(x_2=2\\).']},
 {add:['f','fp'],en:['Sketch the parabola','\\(a=-5\\lt0\\), so the parabola opens downwards. It crosses the x-axis at \\(-0.6\\) and \\(2\\); between them it is above the axis.'],
  hu:['A parabola vázlata','\\(a=-5\\lt0\\), ezért lefelé nyitott. Az x-tengelyt \\(-0{,}6\\)-nál és \\(2\\)-nél metszi, a kettő között a tengely felett van.'],tbl:[['x',-1,-0.6,0,1,2],['f(x)',-6,0,6,8,0]]},
 {add:['sol'],en:['Read the answer','\\(f(x)\\le0\\) outside the roots. Because of \\(\\le\\) the roots are included. (Another way: multiply by \\(-1\\) and flip the sign: \\(5x^2-7x-6\\ge0\\) gives the same.)'],
  hu:['A válasz leolvasása','\\(f(x)\\le0\\) a gyökökön kívül. A \\(\\le\\) miatt a gyökök is benne vannak. (Másképp: \\(-1\\)-gyel szorozva és a jelet megfordítva \\(5x^2-7x-6\\ge0\\), ugyanez jön ki.)'],ans:'\\(x\\le-\\tfrac35\\ \\text{ or }\\ x\\ge2,\\quad x\\in\\left(-\\infty;\\,-\\tfrac35\\right]\\cup[2;\\,\\infty)\\)'}
 ]},
{id:'b',task:'b) \\(3x^2-4x+11\\gt 0\\)',xr:[-2,3],yr:[-2,30],ys:0.156,yt:5,
 f:{fn:x=>3*x*x-4*x+11,name:'f(x) = 3x² − 4x + 11',lab:[0.6,26,'middle']},
 fp:[[-1,18],[0,11],[0.667,9.667],[2,15]],sol:{iv:[[null,null,0,0]]},
 steps:[
 {add:[],en:['Check the discriminant','\\(D=(-4)^2-4\\cdot3\\cdot11=16-132=-116\\lt0\\). There are no real roots, so the parabola never touches the x-axis.'],
  hu:['A diszkrimináns','\\(D=(-4)^2-4\\cdot3\\cdot11=16-132=-116\\lt0\\). Nincs valós gyök, a parabola nem éri el az x-tengelyt.']},
 {add:['f','fp'],en:['Sketch the parabola','\\(a=3\\gt0\\): it opens upwards. Its vertex is at \\(x=-\\frac{b}{2a}=\\frac23\\), with value \\(\\frac{29}{3}\\approx9.7\\). The whole graph is above the x-axis.'],
  hu:['A parabola vázlata','\\(a=3\\gt0\\): felfelé nyitott. A csúcs \\(x=-\\frac{b}{2a}=\\frac23\\)-nál van, értéke \\(\\frac{29}{3}\\approx9{,}7\\). Az egész grafikon az x-tengely felett van.']},
 {add:['sol'],en:['Read the answer','The expression is positive for every real \\(x\\), so every real number is a solution.'],
  hu:['A válasz leolvasása','A kifejezés minden valós \\(x\\)-re pozitív, tehát minden valós szám megoldás.'],ans:'\\(x\\in\\mathbb{R}\\)'}
 ]},
{id:'c',task:'c) \\(x^2+3x+7\\le 0\\)',xr:[-5,2],yr:[-1,12],ys:0.54,yt:2,
 f:{fn:x=>x*x+3*x+7,name:'f(x) = x² + 3x + 7',lab:[-1.5,10.6,'middle']},
 fp:[[-4,11],[-3,7],[-1.5,4.75],[0,7],[1,11]],sol:{none:true},
 steps:[
 {add:[],en:['Check the discriminant','\\(D=3^2-4\\cdot1\\cdot7=9-28=-19\\lt0\\). No real roots.'],
  hu:['A diszkrimináns','\\(D=3^2-4\\cdot1\\cdot7=9-28=-19\\lt0\\). Nincs valós gyök.']},
 {add:['f','fp'],en:['Sketch the parabola','\\(a=1\\gt0\\): opens upwards, vertex \\((-1.5;\\,4.75)\\). The whole graph is above the x-axis, so \\(x^2+3x+7\\) is always positive.'],
  hu:['A parabola vázlata','\\(a=1\\gt0\\): felfelé nyitott, csúcs \\((-1{,}5;\\,4{,}75)\\). Az egész grafikon az x-tengely felett van, tehát \\(x^2+3x+7\\) mindig pozitív.']},
 {add:['sol'],en:['Read the answer','We need \\(\\le0\\), but the expression is never negative or zero. There is no solution.'],
  hu:['A válasz leolvasása','\\(\\le0\\) kellene, de a kifejezés soha nem negatív és nem nulla. Nincs megoldás.'],ans:'no solution / nincs megoldás: \\(\\emptyset\\)'}
 ]},
{id:'d',task:'d) \\(\\dfrac{x^2-4}{x^2-x-6}\\gt 0\\)',
 steps:[
 {en:['Factorise','Numerator: \\(x^2-4=(x-2)(x+2)\\). Denominator: \\(x^2-x-6=(x-3)(x+2)\\) (two numbers with sum \\(1\\) and product \\(-6\\): \\(3\\) and \\(-2\\)).'],
  hu:['Szorzattá alakítás','Számláló: \\(x^2-4=(x-2)(x+2)\\). Nevező: \\(x^2-x-6=(x-3)(x+2)\\) (két szám, amelyek összege \\(1\\), szorzata \\(-6\\): \\(3\\) és \\(-2\\)).']},
 {en:['Domain','The denominator cannot be 0: \\(x\\neq3\\) and \\(x\\neq-2\\).'],
  hu:['Értelmezési tartomány','A nevező nem lehet 0: \\(x\\neq3\\) és \\(x\\neq-2\\).']},
 {en:['Simplify, but remember the restriction','\\(\\frac{(x-2)(x+2)}{(x-3)(x+2)}=\\frac{x-2}{x-3}\\) for \\(x\\neq-2\\). We cancel \\((x+2)\\), but \\(x=-2\\) stays excluded.'],
  hu:['Egyszerűsítés, de a kikötés marad','\\(\\frac{(x-2)(x+2)}{(x-3)(x+2)}=\\frac{x-2}{x-3}\\), ha \\(x\\neq-2\\). Az \\((x+2)\\)-vel egyszerűsítünk, de az \\(x=-2\\) továbbra is kimarad.']},
 {en:['Sign chart','Zeros on the number line: \\(-2\\) (excluded), \\(2\\), \\(3\\). Signs of the factors in each interval:'],
  hu:['Előjeltáblázat','Nullhelyek a számegyenesen: \\(-2\\) (kizárt), \\(2\\), \\(3\\). A tényezők előjele intervallumonként:'],sign:1,
  tbl:[['','\\(x\\lt-2\\)','\\(-2\\lt x\\lt2\\)','\\(2\\lt x\\lt3\\)','\\(x\\gt3\\)'],['\\(x-2\\)','−','−','+','+'],['\\(x-3\\)','−','−','−','+'],['\\(\\frac{x-2}{x-3}\\)','+','+','−','+']]},
 {en:['Answer','The fraction is positive where the chart shows +. Leave out \\(-2\\) and \\(3\\) (denominator 0) and \\(2\\) (value 0, but we need \\(\\gt0\\)).'],
  hu:['Válasz','A tört ott pozitív, ahol a táblázatban + áll. Kimarad a \\(-2\\) és a \\(3\\) (a nevező 0), valamint a \\(2\\) (ott az érték 0, de \\(\\gt0\\) kell).'],ans:'\\(x\\lt-2\\ \\text{ or }\\ -2\\lt x\\lt2\\ \\text{ or }\\ x\\gt3,\\quad x\\in(-\\infty;\\,-2)\\cup(-2;\\,2)\\cup(3;\\,\\infty)\\)'}
 ]},
{id:'e',task:'e) \\(\\dfrac{2x^2-9x-5}{-x^2+7x-12}\\le 0\\)',
 steps:[
 {en:['Factorise the numerator','\\(2x^2-9x-5\\): \\(D=81+40=121\\), \\(x=\\frac{9\\pm11}{4}\\), so the roots are \\(5\\) and \\(-\\frac12\\). Factored: \\(2x^2-9x-5=(2x+1)(x-5)\\).'],
  hu:['A számláló szorzattá alakítása','\\(2x^2-9x-5\\): \\(D=81+40=121\\), \\(x=\\frac{9\\pm11}{4}\\), a gyökök \\(5\\) és \\(-\\frac12\\). Szorzat alakban: \\(2x^2-9x-5=(2x+1)(x-5)\\).']},
 {en:['Factorise the denominator','\\(-x^2+7x-12=-(x^2-7x+12)=-(x-3)(x-4)\\). Domain: \\(x\\neq3,\\ x\\neq4\\).'],
  hu:['A nevező szorzattá alakítása','\\(-x^2+7x-12=-(x^2-7x+12)=-(x-3)(x-4)\\). Kikötés: \\(x\\neq3,\\ x\\neq4\\).']},
 {en:['Remove the minus sign','Multiply both sides by \\(-1\\); the sign flips: \\(\\frac{(2x+1)(x-5)}{(x-3)(x-4)}\\ge0\\).'],
  hu:['A mínusz eltüntetése','Szorozzuk mindkét oldalt \\(-1\\)-gyel, a relációjel megfordul: \\(\\frac{(2x+1)(x-5)}{(x-3)(x-4)}\\ge0\\).']},
 {en:['Sign chart','Zeros: \\(-\\frac12,\\ 3,\\ 4,\\ 5\\). Signs of each factor:'],
  hu:['Előjeltáblázat','Nullhelyek: \\(-\\frac12,\\ 3,\\ 4,\\ 5\\). Az egyes tényezők előjele:'],sign:1,
  tbl:[['','\\(x\\lt-\\frac12\\)','\\(-\\frac12\\lt x\\lt3\\)','\\(3\\lt x\\lt4\\)','\\(4\\lt x\\lt5\\)','\\(x\\gt5\\)'],['\\(2x+1\\)','−','+','+','+','+'],['\\(x-5\\)','−','−','−','−','+'],['\\(x-3\\)','−','−','+','+','+'],['\\(x-4\\)','−','−','−','+','+'],['tört / fraction','+','−','+','−','+']]},
 {en:['Answer','We need \\(\\ge0\\): the + intervals, plus the zeros of the numerator (\\(-\\frac12\\) and \\(5\\)). The zeros of the denominator (\\(3\\) and \\(4\\)) are never included.'],
  hu:['Válasz','\\(\\ge0\\) kell: a + intervallumok, plusz a számláló nullhelyei (\\(-\\frac12\\) és \\(5\\)). A nevező nullhelyei (\\(3\\) és \\(4\\)) soha nem tartoznak bele.'],ans:'\\(x\\in\\left(-\\infty;\\,-\\tfrac12\\right]\\cup(3;\\,4)\\cup[5;\\,\\infty)\\)'}
 ]}
];
