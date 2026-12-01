// Kvíz 2: melyik képlettel / módszerrel oldod meg? (Quiz.parse formátum; > link a képletkártyára)
window.QM_TOPICS={A:'Alapok',P:'Parabola',GR:'Grafikus megoldás',I:'Másodfokú egyenlőtlenségek',R:'Törtes egyenlőtlenségek',S:'Új ismeretlen',G:'Gyökös egyenletek',E:'Egyenletrendszerek',W:'Szöveges feladatok'};
window.QM_RAW=String.raw`
@A mc
? You need the roots of \(3x^2-7x+1=0\). The roots are not nice integers. Which tool do you use?
+ The quadratic formula
- Vieta's formulas by guessing
- Substitution \(t=x^2\)
- Squaring both sides
= Ha a gyököket nem látod rá fejben, a megoldóképlet mindig működik: \(a=3,\ b=-7,\ c=1\).
> kepletlap.html#quadratic-formula|Megoldóképlet

@A mc
? The question only asks: how many real solutions does \(5x^2+2x+4=0\) have? What do you compute?
+ The discriminant \(D=b^2-4ac\)
- The vertex \(u=-\frac{b}{2a}\)
- The sum of the roots \(-\frac ba\)
- The y-intercept \(c\)
= A gyökök számát a diszkrimináns előjele dönti el. Itt \(D=4-80\lt 0\), tehát nincs valós gyök.
> kepletlap.html#discriminant|Diszkrimináns

@A mc
? \(x^2-5x+6=0\). What is the quickest way?
+ Find two numbers with sum 5 and product 6 (Vieta / factorising)
- Completing the square
- Plot both sides
- New variable \(t=x^2\)
= A 2 és a 3 összege 5, szorzata 6, így \((x-2)(x-3)=0\). Ha a gyökök kis egészek, ez a leggyorsabb.
> kepletlap.html#vieta|Gyöktényezős alak és Viète

@A mc
? \(x^2-16=0\). Which identity helps?
+ \(a^2-b^2=(a-b)(a+b)\)
- \((a+b)^2=a^2+2ab+b^2\)
- \(x^2+y^2=(x+y)^2-2xy\)
- The quadratic formula is the only way.
= Két négyzet különbsége: \((x-4)(x+4)=0\), tehát \(x=\pm4\).
> kepletlap.html#identities|Nevezetes azonosságok

@P mc
? You must find the vertex of \(f(x)=x^2+8x+11\). What do you do?
+ Complete the square: \((x+4)^2-5\)
- Compute the discriminant
- Factorise into \((x-x_1)(x-x_2)\)
- Substitute \(t=x^2\)
= A teljes négyzetes alakból a csúcs közvetlenül látszik: \((-4;\,-5)\).
> kepletlap.html#vertex-form|Teljes négyzetes alak

@P mc
? How do you get the graph of \(y=(x-1)^2+3\) from \(y=x^2\)?
+ Shift 1 right and 3 up
- Shift 1 left and 3 up
- Shift 1 right and 3 down
- Reflect in the x-axis, then shift 3 up
= \((x-u)^2+v\): jobbra \(u\)-val, felfelé \(v\)-vel. Az \(x-1\) jobbra tol.
> kepletlap.html#transform|Transzformációk

@P mc
? What is the first thing to find when you sketch \(y=-x^2+6x-5\)?
+ The vertex (by completing the square)
- The point where \(x=10\)
- The discriminant only
- The sign chart
= Az ábrázolás menete: csúcspont, nyitás iránya, zérushelyek, y-tengelymetszet. Itt \(-(x-3)^2+4\), a csúcs \((3;\,4)\).
> kepletlap.html#sketch|Parabola ábrázolása

@P tf
? In \(f(x)=-2(x+3)^2+1\) the minus sign in front means the parabola opens downwards.
! T
= A negatív főegyüttható tükrözi az alapparabolát: lefelé nyitott lesz, a csúcs \((-3;\,1)\) a maximum.
> kepletlap.html#transform|Transzformációk

@GR mc
? The task says: “Solve \((x-1)^2=x+1\) by plotting.” What do you draw?
+ The parabola \(y=(x-1)^2\) and the line \(y=x+1\), then read the intersections
- Only the parabola \(y=(x-1)^2\)
- A sign chart
- The number line with the roots
= Grafikus megoldásnál mindkét oldalt külön függvényként ábrázolod, és a metszéspontok x-koordinátáit olvasod le.
> kepletlap.html#plotting|Grafikus megoldás

@GR mc
? On the graph, where do you read the solution of \(f(x)\gt g(x)\)?
+ Where the graph of \(f\) is above the graph of \(g\)
- Where the graph of \(f\) is below the graph of \(g\)
- Only at the intersection points
- Where \(f\) crosses the y-axis
= \(f\gt g\) ott teljesül, ahol \(f\) grafikonja a \(g\) felett van. A metszéspontok \(\gt\) esetén nincsenek benne.
> kepletlap.html#plotting|Grafikus megoldás

@GR tf
? When solving \(x^2\le\sqrt{x}\) by plotting, the intersection points belong to the solution.
! T
= A \(\le\) megengedi az egyenlőséget, ezért a metszéspontok is a megoldás részei.
> kepletlap.html#plotting|Grafikus megoldás

@I mc
? \(-3x^2+5x+2\ge 0\). What is a good first step?
+ Multiply by \(-1\) and flip the sign: \(3x^2-5x-2\le0\)
- Multiply by \(-1\) and keep the sign
- Divide by \(x\)
- Square both sides
= Pozitív főegyütthatóval könnyebb gondolkodni, de a \(-1\)-gyel szorzás megfordítja a relációjelet.
> kepletlap.html#quad-ineq|Másodfokú egyenlőtlenség

@I mc
? After finding the roots \(x_1=-1\) and \(x_2=4\) of \(x^2-3x-4\), how do you decide where \(x^2-3x-4\lt 0\)?
+ Sketch the upward parabola: it is negative between the roots
- It is always negative outside the roots
- Check only \(x=0\) and stop
- Use the quadratic formula again
= Felfelé nyitott parabola a gyökök között van az x-tengely alatt, tehát \((-1;\,4)\).
> kepletlap.html#quad-ineq|Másodfokú egyenlőtlenség

@I mc
? \(2x^2-x+3\gt0\) and \(D\lt0\). What do you conclude?
+ The expression has the sign of \(a\) everywhere, so every real number is a solution
- There is no solution because \(D\lt 0\)
- The solution is between the roots
- You must use a sign chart
= Ha \(D\lt0\), nincs zérushely, és a kifejezés mindenhol \(a\) előjelét veszi fel. Itt \(a=2\gt0\), tehát \(x\in\mathbb R\).
> kepletlap.html#no-root-ineq|Egyenlőtlenség, ha D < 0

@I tf
? If \(D\lt0\) and \(a\gt0\), then \(ax^2+bx+c\lt0\) has no solution.
! T
= A parabola végig a tengely felett van, így sosem negatív: a megoldás \(\emptyset\).
> kepletlap.html#no-root-ineq|Egyenlőtlenség, ha D < 0

@R mc
? \(\dfrac{x+5}{x-1}\ge0\). Which method?
+ Sign chart with the zeros \(-5\) and \(1\)
- Multiply both sides by \(x-1\)
- Quadratic formula on \(x+5\)
- New variable \(t=x^2\)
= Törtnél nem szorzunk be a nevezővel, mert nem tudjuk az előjelét. Az előjeltáblázat a biztos módszer.
> kepletlap.html#sign-chart|Előjeltáblázat

@R mc
? \(\dfrac{x^2-9}{x^2+x-2}\lt 0\). What do you do first?
+ Factorise numerator and denominator: \(\frac{(x-3)(x+3)}{(x+2)(x-1)}\)
- Cross-multiply
- Cancel \(x^2\)
- Compute the vertex of the numerator
= Szorzattá alakítás után minden nullhely látszik, ezek kerülnek a számegyenesre.
> kepletlap.html#sign-chart|Előjeltáblázat

@R tf
? In \(\dfrac{x-2}{x-2}\ge0\) you can cancel, so \(x=2\) is a solution.
! F
= Egyszerűsíteni lehet, de az \(x=2\) akkor is kimarad, mert ott a nevező 0, a tört nem értelmezett.
> kepletlap.html#sign-chart|Előjeltáblázat

@S mc
? \(x^4-13x^2+36=0\). Which method?
+ New variable \(t=x^2\)
- New variable \(t=x^4\)
- Quadratic formula directly on \(x\)
- Squaring both sides
= Csak \(x^4\) és \(x^2\) szerepel, és \(x^4=(x^2)^2\). Így \(t^2-13t+36=0\), \(t=4\) vagy \(9\), tehát \(x=\pm2,\ \pm3\).
> kepletlap.html#substitution|Új ismeretlen

@S mc
? \(x^6+9x^3+8=0\). Which substitution?
+ \(t=x^3\)
- \(t=x^2\)
- \(t=x^6\)
- \(t=\sqrt x\)
= \(x^6=(x^3)^2\), ezért \(t=x^3\): \(t^2+9t+8=0\), \(t=-1\) vagy \(-8\), tehát \(x=-1\) vagy \(-2\).
> kepletlap.html#substitution|Új ismeretlen

@S mc
? After \(t=x^2\) you get \(t=9\) and \(t=-4\). What next?
+ \(x^2=9\Rightarrow x=\pm3\); reject \(t=-4\)
- The answer is \(x=9\) and \(x=-4\)
- \(x=\pm3\) and \(x=\pm2\)
- Only \(x=3\)
= Vissza kell helyettesíteni. A negatív \(t\)-ből nincs valós \(x\), a pozitívból \(\pm\) gyök jön.
> kepletlap.html#substitution|Új ismeretlen

@G mc
? \(\sqrt{x+7}=x+1\). What is the correct order of steps?
+ Condition, square both sides, solve, check
- Square both sides, stop
- Solve with the quadratic formula directly
- Substitute \(t=x^2\)
= Kikötés: \(x\ge-1\). Négyzetre emelés: \(x+7=x^2+2x+1\). Megoldás: \(x=2\) vagy \(-3\). Ellenőrzéskor a \(-3\) kiesik.
> kepletlap.html#radical|Gyökös egyenlet

@G mc
? \(\sqrt{x}+3=x-3\). What must you do before squaring?
+ Isolate the root: \(\sqrt x=x-6\)
- Nothing, square as it is
- Multiply by \(\sqrt x\)
- Divide by 3
= Ha nincs izolálva a gyök, a négyzetre emelés után is marad gyökös tag. Izolálva: \(\sqrt x=x-6\), kikötés \(x\ge6\).
> kepletlap.html#radical|Gyökös egyenlet

@G tf
? In a radical equation the check (substituting back) can be skipped if you wrote the conditions.
! F
= Az ellenőrzés a biztos: a kikötés kiszűri a legtöbb hamis gyököt, de a behelyettesítés minden számolási hibát is megfog.
> kepletlap.html#radical|Gyökös egyenlet

@E mc
? \(x+y=8,\ x\cdot y=15\). Quickest method?
+ Vieta: \(x\) and \(y\) are the roots of \(t^2-8t+15=0\)
- Homogeneous: divide by \(y^2\)
- Sign chart
- Square both equations
= Adott összegnél és szorzatnál a Viète-trükk a leggyorsabb: \(t=3,\ 5\), tehát \((3;\,5)\) és \((5;\,3)\).
> kepletlap.html#vieta-system|Viète-trükk

@E mc
? \(x^2+y^2=10,\ x+y=4\). Which method?
+ Substitution: \(y=4-x\) into the first equation
- Divide by \(y^2\)
- Multiply the two equations
- Sign chart
= Az egyik egyenlet lineáris, abból fejezd ki \(y\)-t. Megoldás: \((1;\,3)\) és \((3;\,1)\).
> kepletlap.html#subst-method|Behelyettesítő módszer

@E mc
? \(3x^2+3y^2=10xy,\ x+y=8\). What is special about the first equation?
+ It is homogeneous: every term has degree 2, so use \(t=\frac xy\)
- It is linear
- It has no solution
- It is a radical equation
= \(3x^2-10xy+3y^2=0\), osztva \(y^2\)-tel: \(3t^2-10t+3=0\), \(t=3\) vagy \(\tfrac13\). Megoldás: \((6;\,2)\) és \((2;\,6)\).
> kepletlap.html#homogeneous|Homogén egyenlet

@E mc
? \(x+y=6,\ xy=5\). You need \(x^2+y^2\) only. What do you use?
+ \(x^2+y^2=(x+y)^2-2xy\)
- The quadratic formula twice
- \(x^2+y^2=(x+y)^2\)
- A sign chart
= \(36-10=26\). Az azonossággal ki sem kell számolni \(x\)-et és \(y\)-t.
> kepletlap.html#identities|Nevezetes azonosságok

@W mc
? “The length of a rectangle is 3 m more than its width; the area is 40 m².” Which equation?
+ \(x(x+3)=40\)
- \(2x+2(x+3)=40\)
- \(x+3=40\)
- \(x^2+3=40\)
= Let \(x\) be the width. A hosszúság \(x+3\), a terület a kettő szorzata. A kerület képlete itt nem kell.
> kepletlap.html#word|Szöveges feladat menete

@W mc
? “A train covers 240 km. If it were 20 km/h faster, it would arrive 1 hour earlier.” Which equation?
+ \(\frac{240}{v}-\frac{240}{v+20}=1\)
- \(240v-240(v+20)=1\)
- \(\frac{v}{240}=\frac{v+20}{240}+1\)
- \(240=v\cdot 20\)
= Az idő \(t=\frac sv\). A lassabb vonat ideje 1 órával több: \(\frac{240}{v}-\frac{240}{v+20}=1\).
> kepletlap.html#templates|Gyakori sablonok

@W mc
? “Two pipes fill a tank together in 4 hours. One pipe alone needs 6 hours more than the other.” Which equation?
+ \(\frac1x+\frac1{x+6}=\frac14\)
- \(x+(x+6)=4\)
- \(\frac1x+\frac1{x+6}=4\)
- \(x(x+6)=4\)
= Közös munka: az óránkénti részek összeadódnak. Óránként \(\frac1x\) és \(\frac1{x+6}\) rész, együtt \(\frac14\).
> kepletlap.html#templates|Gyakori sablonok

@W mc
? A ball's height is \(h(t)=-5t^2+30t\). How do you find the maximum height?
+ Find the vertex: \(t=3\), \(h(3)=45\) m
- Solve \(h(t)=0\)
- Compute \(h(0)\)
- Compute the discriminant
= A legmagasabb pont a parabola csúcsa: \(t=-\frac{b}{2a}=3\). A \(h(t)=0\) a földet érést adná.
> kepletlap.html#templates|Gyakori sablonok

@W tf
? You get \(x=7\) and \(x=-9\) for the width of a rectangle. Both are answers.
! F
= A szélesség nem lehet negatív, a \(-9\)-et el kell vetni. Mindig a szöveg szerint ellenőrizz.
> kepletlap.html#word|Szöveges feladat menete
`;
