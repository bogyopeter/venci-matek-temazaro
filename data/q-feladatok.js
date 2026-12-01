// Feladatgyakorló kvíz kérdései (Quiz.parse formátum)
window.QF_TOPICS={P:'Parabola és grafikus megoldás',I:'Másodfokú egyenlőtlenségek',R:'Törtes egyenlőtlenségek',S:'Új ismeretlen (magasabb fok)',G:'Gyökös egyenletek',E:'Egyenletrendszerek',W:'Szöveges feladatok',V:'Szószedet'};
window.QF_RAW=String.raw`
@P mc
? What is the vertex of \(f(x)=(x+2)^2-5\)?
+ \((-2;\,-5)\)
- \((2;\,-5)\)
- \((-2;\,5)\)
- \((5;\,-2)\)
= Az \((x-u)^2+v\) alakban a csúcs \((u;\,v)\). Itt \(x+2=x-(-2)\), tehát \(u=-2\), \(v=-5\).

@P mc
? Write \(f(x)=x^2-8x+10\) in vertex form.
+ \((x-4)^2-6\)
- \((x+4)^2-6\)
- \((x-4)^2+10\)
- \((x-8)^2-54\)
= Az \(x\) együtthatójának fele \(-4\): \((x-4)^2=x^2-8x+16\). A \(16\)-ot vissza kell vonni: \(16-6=10\), tehát \((x-4)^2-6\).

@P tf
? The parabola \(y=-2x^2+3\) opens downwards and its maximum value is \(3\).
! T
= A főegyüttható \(-2\lt 0\), ezért lefelé nyitott. A csúcs \((0;\,3)\), így a maximum \(3\).

@P mc
? What are the zeros of \(f(x)=x^2-2x-8\)?
+ \(x=-2\) and \(x=4\)
- \(x=2\) and \(x=-4\)
- \(x=-1\) and \(x=8\)
- It has no zeros.
= Olyan két szám kell, amelyek összege \(2\), szorzata \(-8\): \(4\) és \(-2\). Ellenőrzés: \(D=4+32=36\), \(x=\frac{2\pm6}{2}\).

@P tf
? The graph of \(y=\sqrt{x-2}+1\) starts at the point \((-2;\,1)\).
! F
= A \(\sqrt{x-u}+v\) grafikonja az \((u;\,v)\) pontból indul. Itt \(u=+2\), tehát a kezdőpont \((2;\,1)\).

@P mc
? The graphs of \(f(x)=x^2\) and \(g(x)=2x+3\) intersect at \(x=-1\) and \(x=3\). What is the solution of \(x^2\le 2x+3\)?
+ \([-1;\,3]\)
- \((-\infty;\,-1]\cup[3;\,\infty)\)
- \((-1;\,3)\)
- \([-3;\,1]\)
= A metszéspontok között a parabola az egyenes alatt van. A \(\le\) miatt a metszéspontok is benne vannak, ezért zárt az intervallum.

@P mc
? How many real solutions does \((x-1)^2=-x\) have?
+ \(0\)
- \(1\)
- \(2\)
- Infinitely many
= Rendezve \(x^2-x+1=0\), és \(D=1-4\lt 0\). Grafikusan: az \((1;\,0)\) csúcsú parabola és az \(y=-x\) egyenes nem metszi egymást.

@P tf
? The axis of symmetry of \(y=x^2+6x+1\) is \(x=3\).
! F
= \(u=-\frac{b}{2a}=-\frac{6}{2}=-3\), tehát a tengely \(x=-3\). Teljes négyzettel: \((x+3)^2-8\).

@P mc
? Where does \(f(x)=-x^2+4x-7\) cross the y-axis?
+ \((0;\,-7)\)
- \((0;\,7)\)
- \((-7;\,0)\)
- \((2;\,-3)\)
= A y-tengelymetszet \(f(0)=c=-7\). A \((2;\,-3)\) a csúcspont.

@I mc
? Solve \(x^2-5x+6\lt 0\).
+ \((2;\,3)\)
- \([2;\,3]\)
- \((-\infty;\,2)\cup(3;\,\infty)\)
- \((-3;\,-2)\)
= Gyökök \(2\) és \(3\), a parabola felfelé nyitott, ezért a gyökök között negatív. A \(\lt\) miatt nyílt az intervallum.

@I mc
? Solve \(-x^2+x+6\ge 0\).
+ \([-2;\,3]\)
- \((-\infty;\,-2]\cup[3;\,\infty)\)
- \([-3;\,2]\)
- \((-2;\,3)\)
= Szorozd \(-1\)-gyel, és fordítsd meg a jelet: \(x^2-x-6\le 0\). A gyökök \(-2\) és \(3\), köztük negatív, tehát \([-2;\,3]\).

@I mc
? Solve \(x^2+2x+5\gt 0\) on the set of real numbers.
+ Every real number: \(x\in\mathbb{R}\)
- No solution: \(\emptyset\)
- \(x\gt -1\)
- \((-5;\,1)\)
= \(D=4-20\lt 0\), nincs zérushely, és \(a=1\gt 0\), így a parabola végig a tengely felett van.

@I mc
? Solve \(x^2+4x+4\le 0\).
+ \(x=-2\) only
- No solution
- \(x\in\mathbb{R}\)
- \(x\le -2\)
= \(x^2+4x+4=(x+2)^2\), ami soha nem negatív. A \(\le 0\) csak akkor teljesül, ha \((x+2)^2=0\), vagyis \(x=-2\).

@I tf
? If \(D\lt 0\) and \(a\lt 0\), then \(ax^2+bx+c\lt 0\) for every real \(x\).
! T
= Nincs zérushely, és a parabola lefelé nyitott, tehát végig az x-tengely alatt van.

@I mc
? Solve \(2x^2-3x-2\ge 0\).
+ \(x\le -\tfrac12\) or \(x\ge 2\)
- \(-\tfrac12\le x\le 2\)
- \(x\le -2\) or \(x\ge \tfrac12\)
- \(x\ge 2\)
= \(D=9+16=25\), \(x=\frac{3\pm5}{4}\), azaz \(2\) és \(-\tfrac12\). Felfelé nyitott, így a gyökökön kívül nemnegatív.

@I tf
? When you multiply both sides of an inequality by \(-1\), the inequality sign stays the same.
! F
= Negatív számmal szorozva a relációjel megfordul: \(-x\gt 2\Rightarrow x\lt -2\).

@R mc
? Solve \(\dfrac{x-2}{x+3}\gt 0\).
+ \(x\lt -3\) or \(x\gt 2\)
- \(-3\lt x\lt 2\)
- \(x\le -3\) or \(x\ge 2\)
- \(x\gt 2\)
= A tört pozitív, ha a számláló és a nevező azonos előjelű. Nullhelyek: \(-3\) és \(2\). Mindkettő negatív, ha \(x\lt -3\), mindkettő pozitív, ha \(x\gt 2\).

@R mc
? Solve \(\dfrac{x^2-1}{x-4}\le 0\).
+ \((-\infty;\,-1]\cup[1;\,4)\)
- \((-\infty;\,-1]\cup[1;\,4]\)
- \([-1;\,1]\cup(4;\,\infty)\)
- \((-1;\,1)\cup(4;\,\infty)\)
= \(\frac{(x-1)(x+1)}{x-4}\). Előjelek: \(x\lt -1\): −, \((-1;1)\): +, \((1;4)\): −, \(x\gt 4\): +. A számláló nullhelyei bekerülnek (\(\le\)), a \(4\) nem, mert ott a nevező \(0\).

@R tf
? In a rational inequality with \(\le\), the zero of the denominator can be part of the solution.
! F
= A nevező nullhelyén a tört nem értelmezett (undefined), ezért soha nem lehet megoldás.

@R mc
? Solve \(\dfrac{x+1}{x^2-x-6}\lt 0\).
+ \(x\lt -2\) or \(-1\lt x\lt 3\)
- \(-2\lt x\lt -1\) or \(x\gt 3\)
- \(x\lt -1\) or \(x\gt 3\)
- \(-2\lt x\lt 3\)
= A nevező \((x-3)(x+2)\). Nullhelyek: \(-2,\,-1,\,3\). Előjelek: \(x\lt -2\): −, \((-2;-1)\): +, \((-1;3)\): −, \(x\gt 3\): +.

@R tf
? To solve \(\dfrac{x-1}{x+2}\ge 0\), you may multiply both sides by \((x+2)\).
! F
= Nem tudjuk, hogy \(x+2\) pozitív vagy negatív, így azt sem, hogy fordul-e a jel. Ezért kell az előjeltáblázat.

@R mc
? For which values of \(x\) is \(\dfrac{x^2-4}{x^2-x-6}\) undefined?
+ \(x=3\) and \(x=-2\)
- \(x=2\) and \(x=-2\)
- \(x=-3\) and \(x=2\)
- It is defined for every \(x\).
= A nevező \(x^2-x-6=(x-3)(x+2)\), ez \(x=3\)-ban és \(x=-2\)-ben nulla. A \(\pm2\) a számláló nullhelye.

@S mc
? Solve \(x^4-10x^2+9=0\).
+ \(x=\pm1,\ \pm3\)
- \(x=1,\ 9\)
- \(x=\pm1,\ \pm9\)
- \(x=\pm3\)
= \(t=x^2\): \(t^2-10t+9=0\), \(t=1\) vagy \(t=9\). Vissza: \(x^2=1\) és \(x^2=9\).

@S mc
? Solve \(x^4+3x^2-4=0\).
+ \(x=\pm1\)
- \(x=\pm1,\ \pm2\)
- \(x=\pm2\)
- No real solution
= \(t=x^2\): \(t^2+3t-4=0\), \(t=1\) vagy \(t=-4\). Az \(x^2=-4\)-nek nincs valós megoldása, marad \(x=\pm1\).

@S mc
? Solve \(x^6+7x^3-8=0\).
+ \(x=1\) and \(x=-2\)
- \(x=1\) only
- \(x=\pm1,\ \pm2\)
- \(x=-1\) and \(x=2\)
= \(t=x^3\): \(t^2+7t-8=0\), \(t=1\) vagy \(t=-8\). Köbgyököt negatív számból is lehet vonni: \(x^3=-8\Rightarrow x=-2\).

@S tf
? After substituting \(t=x^2\), a negative value of \(t\) gives no real solution for \(x\).
! T
= Valós szám négyzete nem lehet negatív, ezért a negatív \(t\)-t el kell vetni.

@S mc
? Solve \(x^4-x^2-12=0\).
+ \(x=\pm2\)
- \(x=\pm2,\ \pm\sqrt3\)
- \(x=4,\ -3\)
- \(x=\pm\sqrt3\)
= \(t=x^2\): \(t^2-t-12=0\), \(t=4\) vagy \(t=-3\). Csak \(x^2=4\) ad valós megoldást.

@S tf
? The equation \(x^3=-27\) has no real solution.
! F
= \((-3)^3=-27\), tehát \(x=-3\). A páratlan kitevő negatív eredményt is adhat.

@G mc
? Solve \(\sqrt{x+6}=x\).
+ \(x=3\)
- \(x=-2\) and \(x=3\)
- \(x=-2\)
- No solution
= Kikötés: \(x\ge 0\). Négyzetre emelve \(x^2-x-6=0\), \(x=3\) vagy \(-2\). A \(-2\) hamis gyök. Ellenőrzés: \(\sqrt9=3\) ✓.

@G mc
? Solve \(\sqrt{2x-1}=x-2\).
+ \(x=5\)
- \(x=1\) and \(x=5\)
- \(x=1\)
- No solution
= Kikötés: \(x\ge 2\). \(2x-1=x^2-4x+4\), \(x^2-6x+5=0\), \(x=1\) vagy \(5\). Az \(1\) nem felel meg. Ellenőrzés: \(\sqrt9=3=5-2\) ✓.

@G tf
? Squaring both sides of an equation can create extraneous roots, so checking the results is necessary.
! T
= Például \(x=-2\)-ből négyzetre emelve \(x^2=4\) lesz, aminek a \(2\) is megoldása, pedig az eredetinek nem.

@G mc
? Solve \(\sqrt{x+4}+2=x\).
+ \(x=5\)
- \(x=0\) and \(x=5\)
- \(x=0\)
- \(x=-4\)
= Előbb izoláld a gyököt: \(\sqrt{x+4}=x-2\), kikötés \(x\ge2\). \(x+4=x^2-4x+4\), \(x^2-5x=0\), \(x=0\) vagy \(5\). Ellenőrzés: \(\sqrt9+2=5\) ✓.

@G mc
? What is the condition (restriction) for the equation \(\sqrt{x-5}=7-x\)?
+ \(5\le x\le 7\)
- \(x\ge 5\)
- \(x\le 7\)
- \(x\gt 5\)
= A gyök alatt \(x-5\ge0\), és a gyök értéke nemnegatív, ezért \(7-x\ge0\) is kell.

@G mc
? Solve \(\sqrt{x+1}=-3\).
+ No real solution
- \(x=8\)
- \(x=10\)
- \(x=-10\)
= A négyzetgyök értéke soha nem negatív. Ha négyzetre emelnéd, \(x=8\) jönne ki, de ez hamis gyök.

@E mc
? Solve the system \(x+y=7,\ x\cdot y=12\).
+ \((3;\,4)\) and \((4;\,3)\)
- \((3;\,4)\) only
- \((2;\,6)\) and \((6;\,2)\)
- \((-3;\,-4)\) and \((-4;\,-3)\)
= Viète-trükk: \(x\) és \(y\) a \(t^2-7t+12=0\) gyökei, \(t=3\) és \(4\). Mindkét sorrend megoldás.

@E mc
? Solve the system \(x+y=1,\ x\cdot y=-6\).
+ \((3;\,-2)\) and \((-2;\,3)\)
- \((-3;\,2)\) and \((2;\,-3)\)
- \((6;\,-1)\) and \((-1;\,6)\)
- No real solution
= \(t^2-t-6=0\), \(t=3\) vagy \(-2\). Ellenőrzés: \(3+(-2)=1\), \(3\cdot(-2)=-6\) ✓. A \((-3;2)\) összege \(-1\) lenne.

@E mc
? Solve the system \(x^2+y^2=20,\ x-y=2\).
+ \((4;\,2)\) and \((-2;\,-4)\)
- \((4;\,2)\) and \((2;\,4)\)
- \((2;\,4)\) and \((-4;\,-2)\)
- \((4;\,2)\) only
= \(x=y+2\): \((y+2)^2+y^2=20\), \(2y^2+4y-16=0\), \(y^2+2y-8=0\), \(y=2\) vagy \(-4\). Ebből \(x=4\), illetve \(x=-2\).

@E tf
? If \(x+y=5\) and \(xy=4\), then \(x^2+y^2=17\).
! T
= \(x^2+y^2=(x+y)^2-2xy=25-8=17\).

@E mc
? Solve the system \(2x^2+2y^2=5xy,\ x+y=9\).
+ \((6;\,3)\) and \((3;\,6)\)
- \((6;\,3)\) only
- \((4;\,5)\) and \((5;\,4)\)
- \((8;\,1)\) and \((1;\,8)\)
= Homogén: \(2x^2-5xy+2y^2=0\), osztva \(y^2\)-tel, \(t=\frac xy\): \(2t^2-5t+2=0\), \(t=2\) vagy \(\tfrac12\). \(x=2y\Rightarrow 3y=9\), \((6;3)\). \(y=2x\Rightarrow (3;6)\).

@E tf
? The solution of a system of two equations in \(x\) and \(y\) is given as real number pairs \((x;\,y)\).
! T
= „On the set of real number pairs”: a megoldásokat \((x;\,y)\) párként kell megadni.

@W mc
? The area of a rectangle is \(48\ \text{cm}^2\) and one side is \(2\) cm longer than the other. What are the sides?
+ \(6\) cm and \(8\) cm
- \(4\) cm and \(12\) cm
- \(4\) cm and \(6\) cm
- \(8\) cm and \(10\) cm
= Let \(x\) be the shorter side: \(x(x+2)=48\), \(x^2+2x-48=0\), \(x=6\) vagy \(-8\). A negatív hossz nem jó.

@W mc
? The product of two consecutive positive integers is \(156\). What are they?
+ \(12\) and \(13\)
- \(11\) and \(12\)
- \(13\) and \(14\)
- \(6\) and \(26\)
= \(n(n+1)=156\), \(n^2+n-156=0\), \(D=1+624=625\), \(n=\frac{-1+25}{2}=12\).

@W mc
? The square of a number is \(20\) more than the number. What can the number be?
+ \(5\) or \(-4\)
- \(5\) only
- \(-5\) or \(4\)
- \(4\) or \(5\)
= \(x^2=x+20\), \(x^2-x-20=0\), \(x=5\) vagy \(-4\). Ellenőrzés: \(16=-4+20\) ✓. Itt a negatív szám is megoldás.

@W mc
? In a right triangle, one leg is \(7\) cm longer than the other, and the hypotenuse is \(13\) cm. What are the legs?
+ \(5\) cm and \(12\) cm
- \(6\) cm and \(13\) cm
- \(3\) cm and \(10\) cm
- \(4\) cm and \(11\) cm
= Pitagorasz: \(x^2+(x+7)^2=169\), \(2x^2+14x-120=0\), \(x^2+7x-60=0\), \(x=5\) vagy \(-12\).

@W mc
? A ball is thrown up; its height is \(h(t)=-5t^2+20t\) metres after \(t\) seconds. When does it land?
+ After \(4\) seconds
- After \(2\) seconds
- After \(20\) seconds
- After \(5\) seconds
= Landoláskor \(h=0\): \(-5t(t-4)=0\), \(t=0\) (eldobás) vagy \(t=4\). A \(2\) s a legmagasabb pont ideje.

@W mc
? A car travels \(120\) km. If it went \(10\) km/h faster, the trip would take \(1\) hour less. What is its speed?
+ \(30\) km/h
- \(40\) km/h
- \(20\) km/h
- \(60\) km/h
= \(\frac{120}{v}-\frac{120}{v+10}=1\), így \(1200=v(v+10)\), \(v^2+10v-1200=0\), \(v=30\). Ellenőrzés: 4 óra és 3 óra ✓.

@W tf
? In a word problem, a negative solution for a length must be rejected.
! T
= Hossz, idő, darabszám nem lehet negatív. A válasz mindig a szöveg szerinti ellenőrzés után jön.

@V mc
? What is the discriminant of \(ax^2+bx+c=0\)?
+ \(D=b^2-4ac\)
- \(D=b^2+4ac\)
- \(D=\sqrt{b^2-4ac}\)
- \(D=-\frac{b}{2a}\)
= A diszkrimináns a gyökjel alatti rész. A \(-\frac{b}{2a}\) a csúcspont x-koordinátája.

@V tf
? The vertex of a parabola is the point where it crosses the y-axis.
! F
= A vertex a csúcspont (legalsó vagy legfelső pont). Az y-tengellyel vett metszéspont neve y-intercept.

@V mc
? What is the Hungarian for “extraneous root”?
+ hamis gyök
- kétszeres gyök
- zérushely
- valós gyök
= Olyan érték, amely az átalakítás (pl. négyzetre emelés) miatt jött be, de az eredeti egyenletet nem elégíti ki.

@V tf
? The domain is the set of \(x\)-values for which the expression is defined.
! T
= Domain = értelmezési tartomány. Például \(\sqrt{x-1}\)-nél \(x\ge1\).

@V mc
? What is the Hungarian for “numerator”?
+ számláló
- nevező
- tényező
- együttható
= Numerator = számláló (felül), denominator = nevező (alul).

@V tf
? Consecutive integers are integers that follow each other, like \(7\) and \(8\).
! T
= Consecutive = egymást követő: \(n\) és \(n+1\).

@V mc
? What does “solve on the set of real number pairs” ask you to do?
+ Find all real pairs \((x;\,y)\) that satisfy both equations.
- Find only positive solutions.
- Find the sum of \(x\) and \(y\).
- Solve each equation separately.
= Egyenletrendszernél használják: az összes valós \((x;\,y)\) számpár kell, amely mindkét egyenletet kielégíti.

@V mc
? What is the leading coefficient of \(3-2x+5x^2\)?
+ \(5\)
- \(3\)
- \(-2\)
- \(2\)
= A leading coefficient az \(x^2\) együtthatója, a tagok sorrendjétől függetlenül.
`;
