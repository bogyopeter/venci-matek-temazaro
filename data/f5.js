// 5. feladat: Quadratic word problems (saját, tipikus példák)
window.F5=[
{id:'1',task:'1) Area: A rectangular garden is 6 m longer than it is wide. Its area is 112 m². How long and how wide is it?',
 steps:[
 {en:['Let x be …','Let \\(x\\) be the width in metres. Then the length is \\(x+6\\).'],
  hu:['Az ismeretlen','Legyen \\(x\\) a szélesség méterben. Ekkor a hosszúság \\(x+6\\).']},
 {en:['Equation','Area = width × length: \\(x(x+6)=112\\), so \\(x^2+6x-112=0\\).'],
  hu:['Egyenlet','Terület = szélesség × hosszúság: \\(x(x+6)=112\\), azaz \\(x^2+6x-112=0\\).']},
 {en:['Solve','\\(D=36+448=484\\), \\(\\sqrt D=22\\), \\(x=\\frac{-6\\pm22}{2}\\), so \\(x=8\\) or \\(x=-14\\).'],
  hu:['Megoldás','\\(D=36+448=484\\), \\(\\sqrt D=22\\), \\(x=\\frac{-6\\pm22}{2}\\), tehát \\(x=8\\) vagy \\(x=-14\\).']},
 {en:['Check with the text and answer','A width cannot be negative, so \\(-14\\) is rejected. Width 8 m, length 14 m; \\(8\\cdot14=112\\) ✓.'],
  hu:['Ellenőrzés a szöveg szerint, válasz','A szélesség nem lehet negatív, a \\(-14\\)-et elvetjük. Szélesség 8 m, hosszúság 14 m; \\(8\\cdot14=112\\) ✓.'],ans:'The garden is 8 m wide and 14 m long. / A kert 8 m széles és 14 m hosszú.'}
 ]},
{id:'2',task:'2) Number: The sum of a number and its square is 72. What can the number be?',
 steps:[
 {en:['Let x be …','Let \\(x\\) be the number. Its square is \\(x^2\\).'],
  hu:['Az ismeretlen','Legyen \\(x\\) a szám. A négyzete \\(x^2\\).']},
 {en:['Equation','\\(x+x^2=72\\), so \\(x^2+x-72=0\\).'],
  hu:['Egyenlet','\\(x+x^2=72\\), azaz \\(x^2+x-72=0\\).']},
 {en:['Solve','Two numbers with sum \\(-1\\) and product \\(-72\\): \\(8\\) and \\(-9\\). \\((x-8)(x+9)=0\\).'],
  hu:['Megoldás','Két szám, amelyek összege \\(-1\\), szorzata \\(-72\\): \\(8\\) és \\(-9\\). \\((x-8)(x+9)=0\\).']},
 {en:['Check and answer','Here a negative number is allowed. \\(8+64=72\\) ✓, \\(-9+81=72\\) ✓.'],
  hu:['Ellenőrzés és válasz','Itt a negatív szám is megengedett. \\(8+64=72\\) ✓, \\(-9+81=72\\) ✓.'],ans:'The number is 8 or −9. / A szám 8 vagy −9.'}
 ]},
{id:'3',task:'3) Motion: A train travels 300 km. If its speed were 10 km/h higher, the journey would take 1 hour less. What is its speed?',
 steps:[
 {en:['Let v be …','Let \\(v\\) be the speed in km/h. Time = distance / speed, so the journey takes \\(\\frac{300}{v}\\) hours, and at the higher speed \\(\\frac{300}{v+10}\\) hours.'],
  hu:['Az ismeretlen','Legyen \\(v\\) a sebesség km/h-ban. Idő = út / sebesség, tehát az út \\(\\frac{300}{v}\\) óra, a gyorsabb sebességgel \\(\\frac{300}{v+10}\\) óra.']},
 {en:['Equation','The slower trip is 1 hour longer: \\(\\frac{300}{v}-\\frac{300}{v+10}=1\\).'],
  hu:['Egyenlet','A lassabb út 1 órával hosszabb: \\(\\frac{300}{v}-\\frac{300}{v+10}=1\\).']},
 {en:['Clear the fractions','Multiply by \\(v(v+10)\\): \\(300(v+10)-300v=v(v+10)\\), so \\(3000=v^2+10v\\), \\(v^2+10v-3000=0\\).'],
  hu:['A törtek eltüntetése','Szorozzunk \\(v(v+10)\\)-zel: \\(300(v+10)-300v=v(v+10)\\), azaz \\(3000=v^2+10v\\), \\(v^2+10v-3000=0\\).']},
 {en:['Solve','\\(D=100+12000=12100\\), \\(\\sqrt D=110\\), \\(v=\\frac{-10\\pm110}{2}\\), so \\(v=50\\) or \\(v=-60\\).'],
  hu:['Megoldás','\\(D=100+12000=12100\\), \\(\\sqrt D=110\\), \\(v=\\frac{-10\\pm110}{2}\\), tehát \\(v=50\\) vagy \\(v=-60\\).']},
 {en:['Check and answer','The speed is positive, so \\(-60\\) is rejected. At 50 km/h: 6 hours; at 60 km/h: 5 hours. The difference is 1 hour ✓.'],
  hu:['Ellenőrzés és válasz','A sebesség pozitív, a \\(-60\\)-at elvetjük. 50 km/h-val 6 óra, 60 km/h-val 5 óra, a különbség 1 óra ✓.'],ans:'The speed of the train is 50 km/h. / A vonat sebessége 50 km/h.'}
 ]},
{id:'4',task:'4) Work: Two pipes together fill a pool in 6 hours. The first pipe alone needs 5 hours more than the second. How long does each pipe need alone?',
 steps:[
 {en:['Let x be …','Let \\(x\\) be the time of the second pipe in hours; the first needs \\(x+5\\). In one hour they fill \\(\\frac1x\\) and \\(\\frac1{x+5}\\) of the pool.'],
  hu:['Az ismeretlen','Legyen \\(x\\) a második cső ideje órában, az elsőé \\(x+5\\). Egy óra alatt a medence \\(\\frac1x\\), illetve \\(\\frac1{x+5}\\) részét töltik meg.']},
 {en:['Equation','Together they fill \\(\\frac16\\) of the pool per hour: \\(\\frac1x+\\frac1{x+5}=\\frac16\\).'],
  hu:['Egyenlet','Együtt óránként a medence \\(\\frac16\\) részét töltik: \\(\\frac1x+\\frac1{x+5}=\\frac16\\).']},
 {en:['Clear the fractions','Multiply by \\(6x(x+5)\\): \\(6(x+5)+6x=x(x+5)\\), so \\(12x+30=x^2+5x\\), \\(x^2-7x-30=0\\).'],
  hu:['A törtek eltüntetése','Szorozzunk \\(6x(x+5)\\)-tel: \\(6(x+5)+6x=x(x+5)\\), azaz \\(12x+30=x^2+5x\\), \\(x^2-7x-30=0\\).']},
 {en:['Solve','\\((x-10)(x+3)=0\\), so \\(x=10\\) or \\(x=-3\\). Time cannot be negative: \\(x=10\\).'],
  hu:['Megoldás','\\((x-10)(x+3)=0\\), tehát \\(x=10\\) vagy \\(x=-3\\). Az idő nem lehet negatív: \\(x=10\\).']},
 {en:['Check and answer','\\(\\frac1{10}+\\frac1{15}=\\frac3{30}+\\frac2{30}=\\frac5{30}=\\frac16\\) ✓.'],
  hu:['Ellenőrzés és válasz','\\(\\frac1{10}+\\frac1{15}=\\frac3{30}+\\frac2{30}=\\frac5{30}=\\frac16\\) ✓.'],ans:'The second pipe needs 10 hours, the first 15 hours. / A második cső 10, az első 15 óra alatt tölti meg.'}
 ]},
{id:'5',task:'5) Throwing: A ball is thrown upwards. Its height after \\(t\\) seconds is \\(h(t)=-5t^2+30t\\) metres. When is it highest, and how high? When is it 25 m high? When does it land?',
 xr:[0,7],yr:[-5,50],ys:0.113,yt:5,
 f:{fn:t=>-5*t*t+30*t,name:'h(t) = −5t² + 30t',lab:[3,48.5,'middle']},
 g:{fn:t=>25,name:'h = 25',lab:[6.9,27,'end']},
 fp:[[3,45]],xs:[[1,25,'l'],[5,25]],sol:{pts:[6]},
 steps:[
 {add:['f'],en:['Understand the graph','\\(h(t)\\) is a quadratic function of time; \\(a=-5\\lt0\\), so the graph is a downward parabola. The horizontal axis is time, the vertical axis is height.'],
  hu:['A grafikon értelmezése','\\(h(t)\\) az idő másodfokú függvénye; \\(a=-5\\lt0\\), ezért lefelé nyitott parabola. A vízszintes tengelyen az idő, a függőlegesen a magasság van.']},
 {add:['fp'],en:['Highest point = vertex','\\(-5t^2+30t=-5(t^2-6t)=-5(t-3)^2+45\\). The vertex is \\((3;\\,45)\\): after 3 seconds the ball is 45 m high.'],
  hu:['Legmagasabb pont = csúcspont','\\(-5t^2+30t=-5(t^2-6t)=-5(t-3)^2+45\\). A csúcs \\((3;\\,45)\\): 3 másodperc után 45 m magasan van a labda.']},
 {add:['g','xs'],en:['When is it 25 m high?','\\(-5t^2+30t=25\\Rightarrow t^2-6t+5=0\\Rightarrow (t-1)(t-5)=0\\). At \\(t=1\\) s on the way up and at \\(t=5\\) s on the way down.'],
  hu:['Mikor van 25 m magasan?','\\(-5t^2+30t=25\\Rightarrow t^2-6t+5=0\\Rightarrow (t-1)(t-5)=0\\). Felfelé menet \\(t=1\\) s-nál, lefelé \\(t=5\\) s-nál.']},
 {add:['sol'],en:['When does it land?','Landing means \\(h=0\\): \\(-5t(t-6)=0\\), so \\(t=0\\) (the throw) or \\(t=6\\) s.'],
  hu:['Mikor ér földet?','Földet éréskor \\(h=0\\): \\(-5t(t-6)=0\\), tehát \\(t=0\\) (az eldobás) vagy \\(t=6\\) s.'],ans:'Highest after 3 s at 45 m; 25 m high at 1 s and 5 s; lands after 6 s. / 3 s után a legmagasabb (45 m); 1 s-nál és 5 s-nál van 25 m-en; 6 s után ér földet.'}
 ]}
];
