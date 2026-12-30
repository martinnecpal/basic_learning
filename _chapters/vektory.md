---
title: Vektory
slug: Vektory
order: 1
summary: >-
  Ako zapísať smer a veľkosť v priestore: dĺžka vektora, skalárny a vektorový
  súčin, uhol medzi vektormi a normála roviny.
mathjax: true
sections:
  - id: ciele-kapitoly
    title: Ciele kapitoly
  - id: prečo-začať-vektormi
    title: Prečo začať vektormi
  - id: definícia-vektora-v-3d
    title: Definícia vektora v 3D
  - id: kartézska-sústava-a-báza
    title: Kartézska sústava a báza
  - id: dĺžka-vektora
    title: Dĺžka vektora
  - id: jednotkový-vektor-a-smer
    title: Jednotkový vektor a smer
  - id: sčítanie-a-odčítanie-vektorov
    title: Sčítanie a odčítanie vektorov
  - id: násobenie-vektora-skalárom
    title: Násobenie vektora skalárom
  - id: skalárny-súčin
    title: Skalárny súčin
  - id: uhol-medzi-dvoma-vektormi
    title: Uhol medzi dvoma vektormi
  - id: vektorový-súčin
    title: Vektorový súčin
  - id: príklad-normála-na-rovinu
    title: "Príklad: normála na rovinu"
  - id: bod-polohový-vektor-a-vektor-medzi-bodmi
    title: Bod, polohový vektor a vektor medzi bodmi
  - id: riešený-príklad-body-uhol-a-normála
    title: "Riešený príklad: body, uhol a normála"
  - id: typické-chyby
    title: Typické chyby
  - id: zhrnutie
    title: Zhrnutie
  - id: python-na-precvičovanie
    title: Python na precvičovanie
  - id: úlohy-na-precvičenie
    title: Úlohy na precvičenie
  - id: odporúčaný-spôsob-učenia
    title: Odporúčaný spôsob učenia
---


Vektory opisujú veličiny, ktoré majú veľkosť aj smer. Sú základom pre [matice]({{ '/chapters/matice/' | relative_url }}) a [tenzory]({{ '/chapters/tenzory/' | relative_url }}), ktorými sa v mechanike opisuje napätie a deformácia.

## Ciele kapitoly

Cieľom kapitoly je:

- vedieť čítať a zapisovať vektory v 3D,
- vedieť vypočítať dĺžku a smer vektora,
- vedieť vypočítať skalárny a vektorový súčin a poznať ich geometrický význam,
- vedieť určiť uhol medzi vektormi a normálu roviny,
- pripraviť sa na tenzorový opis mechanických veličín.

## Prečo začať vektormi

Vektory sú prvý prirodzený jazyk, ktorým sa opisuje fyzikálna realita v priestore. Sila má veľkosť aj smer, posun bodu v telese je vektor, normála roviny určuje orientáciu plochy a napätie na rovine sa určuje vzhľadom na smer normály.

Z matematického hľadiska je vektor usporiadaná trojica čísel a predstavuje spôsob, ako prepísať geometriu priestoru do algebraickej podoby. Bez vektorov sa nedá prirodzene prejsť na matice, vlastné smery ani na tenzory, takže každý ďalší krok mechaniky kontinua na nich priamo stojí.

## Definícia vektora v 3D

Vektor v priestore zapisujeme ako

$$
\mathbf{v}=(v_x,v_y,v_z)
$$

Má tri základné vlastnosti:

- veľkosť, teda ako „dlhý“ je,
- smer, teda kam ukazuje,
- orientáciu, teda odkiaľ kam je vedený.

Geometricky si vektor možno predstaviť ako orientovanú úsečku. Algebraicky ide o trojicu zložiek v smeroch osí x, y, z.

### Dôležité rozlíšenie: bod a vektor

Bod vyjadruje polohu v priestore, zatiaľ čo vektor vyjadruje zmenu polohy alebo smerovaný účinok. Toto rozlíšenie je dôležité, pretože súradnice bodu sa často zamieňajú so zložkami vektora.

Príklad:

- bod: $$A=(2,1,4)$$,
- vektor: $$\mathbf{v}=(2,1,4)$$.

Zápis je podobný, ale význam je iný. V prvom prípade ide o miesto, v druhom o smerovaný objekt.

## Kartézska sústava a báza

Priestor opisujeme troma navzájom kolmými osami: x, y, z. V tejto sústave používame bázové vektory

$$
\mathbf{e}_x=(1,0,0),\qquad \mathbf{e}_y=(0,1,0),\qquad \mathbf{e}_z=(0,0,1)
$$

Každý vektor sa dá rozložiť do tejto bázy:

$$
\mathbf{v}=v_x\mathbf{e}_x+v_y\mathbf{e}_y+v_z\mathbf{e}_z
$$

Príklad:

$$
\mathbf{v}=(3,-2,5)=3\mathbf{e}_x-2\mathbf{e}_y+5\mathbf{e}_z
$$

Báza je možné chápať ako „abecedu priestoru“. Bez nej sa nedá žiadny vektor spoľahlivo zapísať číselne ani porovnávať s inými objektmi.

### Význam zložiek

Každá zložka vektora hovorí, koľko sa objekt posunie alebo pôsobí v danom smere osi. Kladná hodnota znamená smer podľa kladnej orientácie osi, záporná opačný smer a nulová zložka znamená, že v danom smere vektor nepôsobí.

## Dĺžka vektora

Veľkosť alebo norma vektora sa počíta vzťahom

$$
|\mathbf{v}|=\sqrt{v_x^2+v_y^2+v_z^2}
$$

Ide o priestorové rozšírenie Pytagorovej vety. Táto veličina vyjadruje skutočnú dĺžku vektora v priestore.

Príklad pre $$\mathbf{v}=(3,-2,6)$$:

$$
|\mathbf{v}|=\sqrt{3^2+(-2)^2+6^2}=\sqrt{9+4+36}=\sqrt{49}=7
$$

Teda veľkosť vektora je 7 jednotiek.

### Kde sa dĺžka používa

Dĺžka je potrebná pri normalizácii vektora, pri určovaní uhla medzi vektormi a pri fyzikálnej interpretácii výslednice síl alebo posunov. Bez správnej práce s normou nie je možné korektne určiť smerové kosíny ani jednotkové normály.

## Jednotkový vektor a smer

Jednotkový vektor získame delením vektora jeho dĺžkou:

$$
\hat{\mathbf{v}}=\frac{\mathbf{v}}{|\mathbf{v}|}
$$

Takýto vektor má vždy dĺžku 1 a nesie iba informáciu o smere.

Pre $$\mathbf{v}=(3,-2,6)$$ a $$\lvert\mathbf{v}\rvert=7$$ platí

$$
\hat{\mathbf{v}}=(3/7,-2/7,6/7)
$$

### Význam jednotkového vektora

Pri mnohých úlohách nie je dôležité, aký „silný“ je vektor, ale kam smeruje. Presne preto sa používa jednotkový vektor, napríklad pri normále roviny, kde treba jednoznačne určiť orientáciu plochy bez ohľadu na mierku obrázka alebo veľkosť pôvodného vektora.

### Pozor na nulový vektor

Nulový vektor sa nedá normalizovať, pretože jeho dĺžka je nulová a delenie nulou nie je dovolené.

### Výpočet v Pythone

V Pythone sa vektory zapisujú pomocou knižnice NumPy: `np.array` vytvorí vektor a `np.linalg.norm` vypočíta jeho dĺžku. V okne je príklad pre $$\mathbf{v}=(3,-2,6)$$. Po zmene zložiek vektora a spustení programu sa dá ten istý vektor aj s jednotkovým vektorom otvoriť v 3D vizualizácii.

{% capture python_code %}
import numpy as np

# Zložky vektora (x, y, z), hodnoty sa dajú zmeniť
v = np.array([3, -2, 6])

# Dĺžka vektora
dlzka = np.linalg.norm(v)

# Jednotkový vektor: každá zložka sa vydelí dĺžkou
e = v / dlzka

print("Vektor v =", v)
print("Dĺžka =", round(dlzka, 3))
print("Jednotkový vektor =", np.round(e, 3))
print("Jeho dĺžka =", round(np.linalg.norm(e), 3))
{% endcapture %}
{% include python-window.html id="python-unit" title="dĺžka a jednotkový vektor" rows="16" vectors="v" visual="/assets/interactive/vector-3d.html?unit=1" code=python_code %}

[↗ Definícia vektora — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Sčítanie a odčítanie vektorov

Sčítanie a odčítanie sa robí po zložkách:

$$
\mathbf{a}+\mathbf{b}=(a_x+b_x,a_y+b_y,a_z+b_z)
$$

$$
\mathbf{a}-\mathbf{b}=(a_x-b_x,a_y-b_y,a_z-b_z)
$$

Príklad pre $$\mathbf{a}=(2,1,-3)$$ a $$\mathbf{b}=(4,-2,5)$$:

$$
\mathbf{a}+\mathbf{b}=(6,-1,2)
$$

$$
\mathbf{a}-\mathbf{b}=(-2,3,-8)
$$

### Geometrický význam

Ak najprv vykoná objekt posun $$\mathbf{a}$$ a potom posun $$\mathbf{b}$$, výsledný posun je $$\mathbf{a}+\mathbf{b}$$. To je dôvod, prečo je súčet vektorov prirodzeným modelom skladania účinkov v priestore.

### Ako si to predstaviť

Používa sa pravidlo trojuholníka alebo rovnobežníka. Keď sa začiatok druhého vektora priloží na koniec prvého, spojnica od začiatku prvého po koniec druhého dá výsledný vektor. V rovnobežníku je to jeho uhlopriečka.

Tento princíp je základom pri:

- výslednici síl,
- kombinácii posunov,
- skladaní rýchlostí v jednoduchých modeloch.

### Súčet a rozdiel v Pythone

Polia knižnice NumPy sa sčítajú a odčítajú po zložkách, preto stačí zapísať `a + b` a `a - b`. V okne je príklad pre $$\mathbf{a}=(2,1,-3)$$ a $$\mathbf{b}=(4,-2,5)$$. Po zmene zložiek a spustení programu sa dajú tie isté vektory otvoriť v 3D vizualizácii, kde sa prepína medzi súčtom a rozdielom.

{% capture python_code %}
import numpy as np

# Zložky vektorov (x, y, z), hodnoty sa dajú zmeniť
a = np.array([2, 1, -3])
b = np.array([4, -2, 5])

# NumPy sčíta a odčíta polia po zložkách
sucet = a + b
rozdiel = a - b

print("a + b =", sucet)
print("a - b =", rozdiel)
{% endcapture %}
{% include python-window.html id="python-addition" title="súčet a rozdiel vektorov" rows="13" vectors="a,b" visual="/assets/interactive/vector-addition-3d.html" code=python_code %}

[↗ Sčítanie a odčítanie vektorov — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-addition-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Násobenie vektora skalárom

Ak $$\lambda$$ je číslo, potom

$$
\lambda\mathbf{v}=(\lambda v_x,\lambda v_y,\lambda v_z)
$$

Ak $$\lambda>1$$, vektor sa predĺži, ak $$0<\lambda<1$$, skráti sa, a ak $$\lambda<0$$, zmení orientáciu.

Príklad pre $$\mathbf{v}=(2,-1,4)$$:

$$
3\mathbf{v}=(6,-3,12)
$$

$$
-\mathbf{v}=(-2,1,-4)
$$

### Fyzikálna interpretácia

Ak sa zdvojnásobí sila pri zachovaní smeru, ide o násobenie vektora skalárom. Pri zápornom násobku sa smer účinku obráti, čo môže predstavovať napríklad silu pôsobiacu presne opačne.

### Násobenie skalárom v Pythone

Pole knižnice NumPy sa vynásobí číslom naraz vo všetkých zložkách, stačí zapísať `lam * v`. Názov `lambda` má v Pythone iný význam, preto sa premenná volá `lam`. V okne je príklad pre $$\mathbf{v}=(2,-1,4)$$ a $$\lambda=3$$.

{% capture python_code %}
import numpy as np

# Vektor a skalár, hodnoty sa dajú zmeniť
v = np.array([2, -1, 4])
lam = 3

# Každá zložka sa vynásobí číslom lam
w = lam * v

print("Násobok =", w)
print("Dĺžka vektora v =", round(np.linalg.norm(v), 3))
print("Dĺžka násobku =", round(np.linalg.norm(w), 3))
{% endcapture %}
{% include python-window.html id="python-scalar" title="násobenie vektora skalárom" vectors="v" scalar="lam" visual="/assets/interactive/vector-scalar-multiplication-3d.html" rows="13" code=python_code %}

[↗ Násobenie vektora skalárom — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-scalar-multiplication-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Skalárny súčin

Skalárny súčin dvoch vektorov sa počíta vzťahom

$$
\mathbf{a}\cdot\mathbf{b}=a_xb_x+a_yb_y+a_zb_z
$$

Rovnaký vzťah možno zapísať aj geometricky:

$$
\mathbf{a}\cdot\mathbf{b}=|\mathbf{a}|\,|\mathbf{b}|\cos\theta
$$

Výsledok je číslo, nie vektor. Jeho význam spočíva v meraní toho, nakoľko majú vektory podobný smer.

Príklad pre $$\mathbf{a}=(1,2,3)$$ a $$\mathbf{b}=(4,-1,2)$$:

$$
\mathbf{a}\cdot\mathbf{b}=1\cdot4+2\cdot(-1)+3\cdot2=8
$$

### Interpretácia znamienka

- Ak je výsledok kladný, vektory zvierajú ostrý uhol.
- Ak je výsledok nulový, vektory sú kolmé.
- Ak je výsledok záporný, vektory zvierajú tupý uhol.

### Využitie skalárneho súčinu

Skalárny súčin slúži na výpočet uhla medzi vektormi a na výpočet projekcie jedného vektora do smeru druhého. V mechanike sa používa napríklad pri rozklade síl alebo pri určovaní normálovej zložky účinku na ploche.

## Uhol medzi dvoma vektormi

Ak sú známe dva vektory, ich uhol možno určiť zo vzťahu

$$
\cos\theta=\frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}
$$

Na výpočet teda treba poznať skalárny súčin a dĺžky oboch vektorov.

Príklad pre $$\mathbf{a}=(1,0,0)$$ a $$\mathbf{b}=(1,1,0)$$:

$$
\cos\theta=\frac{1}{1\cdot\sqrt{2}}=\frac{1}{\sqrt{2}}
$$

Preto je

$$
\theta=45^\circ
$$

### Kde sa uhol používa

Uhol medzi vektormi je dôležitý všade tam, kde sa porovnáva smer jedného javu so smerom druhého. Môže ísť o smer sily voči rovine, smer posunu voči normále alebo smer rýchlosti voči osi súradnicovej sústavy.

### Skalárny súčin a uhol v Pythone

Skalárny súčin počíta `np.dot`. Funkcia `np.arccos` vráti uhol v radiánoch a `np.degrees` ho prevedie na stupne. V okne je príklad pre $$\mathbf{a}=(1,2,3)$$ a $$\mathbf{b}=(4,-1,2)$$.

{% capture python_code %}
import numpy as np

# Zložky vektorov (x, y, z), hodnoty sa dajú zmeniť
a = np.array([1, 2, 3])
b = np.array([4, -1, 2])

# Skalárny súčin je číslo
sucin = np.dot(a, b)

# Kosínus uhla: súčin sa vydelí dĺžkami oboch vektorov
kosinus = sucin / (np.linalg.norm(a) * np.linalg.norm(b))

# np.clip opraví zaokrúhlenie, napríklad 1.0000000000000002 na 1
uhol = np.degrees(np.arccos(np.clip(kosinus, -1, 1)))

print("a · b =", sucin)
print("cos θ =", round(kosinus, 3))
print("Uhol θ =", round(uhol, 1), "stupňov")
{% endcapture %}
{% include python-window.html id="python-dot" title="skalárny súčin a uhol medzi vektormi" vectors="a,b" visual="/assets/interactive/vector-dot-product-angle-3d.html" rows="19" code=python_code %}

[↗ Skalárny súčin a uhol medzi vektormi — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-dot-product-angle-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Vektorový súčin

Vektorový súčin dvoch vektorov sa zapisuje ako

$$
\mathbf{a}\times\mathbf{b}=
\begin{vmatrix}
\mathbf{e}_x & \mathbf{e}_y & \mathbf{e}_z \\
a_x & a_y & a_z \\
b_x & b_y & b_z
\end{vmatrix}
$$

Po rozpísaní determinantu majú zložky výsledku tvar

$$
\mathbf{a}\times\mathbf{b}=(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x)
$$

Výsledkom je nový vektor kolmý na oba vstupné vektory. Jeho veľkosť je

$$
|\mathbf{a}\times\mathbf{b}|=|\mathbf{a}|\,|\mathbf{b}|\sin\theta
$$

### Význam vektorového súčinu

Vektorový súčin:

- dáva normálu na rovinu,
- má veľkosť rovnú obsahu rovnobežníka určeného oboma vektormi,
- má orientáciu určenú pravidlom pravej ruky,
- používa sa aj na výpočet momentu sily $$\mathbf{M}=\mathbf{r}\times\mathbf{F}$$, kde $$\mathbf{r}$$ je rameno sily.

### Pravidlo pravej ruky

Ak sa prsty pravej ruky ohýbajú od $$\mathbf{a}$$ k $$\mathbf{b}$$, vystretý palec ukazuje smer $$\mathbf{a}\times\mathbf{b}$$. Tento smer sa zmení na opačný, ak sa zmení poradie vektorov.

To znamená:

$$
\mathbf{a}\times\mathbf{b}=-(\mathbf{b}\times\mathbf{a})
$$

## Príklad: normála na rovinu

Dané sú dva vektory ležiace v rovine:

$$
\mathbf{a}=(1,0,1),\qquad \mathbf{b}=(0,2,1)
$$

Normála na túto rovinu je

$$
\mathbf{n}=\mathbf{a}\times\mathbf{b}=(-2,-1,2)
$$

Normála je kolmá na oba vektory ležiace v rovine. Nemusí byť jednotková; ak je potrebný iba smer normály, treba ju ešte znormalizovať.

### Kde sa normála používa

Pri neskoršom štúdiu mechaniky kontinua je normála základným vstupom pre určenie napätia na ľubovoľne orientovanej ploche. Preto je schopnosť určiť normálu z dvoch smerov v rovine dôležitá.

### Normála v Pythone

Vektorový súčin počíta `np.cross`. Kolmosť normály sa dá overiť skalárnym súčinom, ktorý musí byť nulový. V okne je príklad pre $$\mathbf{a}=(1,0,1)$$ a $$\mathbf{b}=(0,2,1)$$.

{% capture python_code %}
import numpy as np

# Dva vektory v rovine, hodnoty sa dajú zmeniť
a = np.array([1, 0, 1])
b = np.array([0, 2, 1])

# Normála roviny je vektorový súčin
n = np.cross(a, b)

# Dĺžka normály je obsah rovnobežníka
obsah = np.linalg.norm(n)

# Jednotková normála má iba smer
n0 = n / obsah

print("n = a × b =", n)
print("Obsah rovnobežníka =", round(obsah, 3))
print("Jednotková normála =", np.round(n0, 3))
print("Kontrola kolmosti: n · a =", np.dot(n, a))
print("Kontrola kolmosti: n · b =", np.dot(n, b))
{% endcapture %}
{% include python-window.html id="python-cross" title="vektorový súčin a normála roviny" vectors="a,b" visual="/assets/interactive/vector-cross-product-normal-3d.html" rows="21" code=python_code %}

[↗ Vektorový súčin a normála na rovinu — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-cross-product-normal-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Bod, polohový vektor a vektor medzi bodmi

Ak je bod v priestore daný súradnicami

$$
A=(x_A,y_A,z_A)
$$

potom jeho polohový vektor je vektor vedúci od počiatku do bodu $$A$$.

Ak sú dané body $$A$$ a $$B$$, potom vektor medzi nimi je

$$
\overrightarrow{AB}=B-A
$$

Príklad pre $$A=(1,2,0)$$ a $$B=(4,-1,5)$$:

$$
\overrightarrow{AB}=(3,-3,5)
$$

### Praktický význam

Tento vzťah sa používa pri určovaní smeru hrany, posunu bodu, smeru segmentu v telese alebo pri stavbe vektorov ležiacich v jednej rovine.

### Vektor medzi bodmi v Pythone

Súradnice bodov sa zapíšu ako polohové vektory a vektor medzi bodmi je ich rozdiel. Jeho dĺžka je vzdialenosť bodov. V okne je príklad pre $$A=(1,2,0)$$ a $$B=(4,-1,5)$$.

{% capture python_code %}
import numpy as np

# Súradnice bodov (x, y, z), hodnoty sa dajú zmeniť
A = np.array([1, 2, 0])
B = np.array([4, -1, 5])

# Vektor z bodu A do bodu B: koniec mínus začiatok
AB = B - A

# Vzdialenosť bodov je dĺžka vektora AB
vzdialenost = np.linalg.norm(AB)

print("Vektor AB =", AB)
print("Vektor BA =", A - B)
print("Vzdialenosť bodov =", round(vzdialenost, 3))
{% endcapture %}
{% include python-window.html id="python-points" title="vektor medzi dvoma bodmi" vectors="A,B" visual="/assets/interactive/vector-between-points-3d.html" rows="16" code=python_code %}

[↗ Bod, polohový vektor a vektor medzi bodmi — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/vector-between-points-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Riešený príklad: body, uhol a normála

Dané sú body

$$
A=(1,0,2),\qquad B=(4,2,3),\qquad C=(2,5,1)
$$

Cieľ:

1. určiť $$\overrightarrow{AB}$$ a $$\overrightarrow{AC}$$,
2. určiť ich dĺžky,
3. vypočítať ich skalárny súčin,
4. určiť uhol medzi nimi,
5. určiť normálu na rovinu $$ABC$$.

### Krok 1: vektory medzi bodmi

$$
\overrightarrow{AB}=B-A=(3,2,1)
$$

$$
\overrightarrow{AC}=C-A=(1,5,-1)
$$

### Krok 2: ich dĺžky

$$
|\overrightarrow{AB}|=\sqrt{3^2+2^2+1^2}=\sqrt{14}
$$

$$
|\overrightarrow{AC}|=\sqrt{1^2+5^2+(-1)^2}=\sqrt{27}
$$

### Krok 3: skalárny súčin

$$
\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot1+2\cdot5+1\cdot(-1)=12
$$

### Krok 4: uhol medzi vektormi

$$
\cos\theta=\frac{12}{\sqrt{14}\sqrt{27}}
$$

$$
\theta\approx 51{,}9^\circ
$$

### Krok 5: normála na rovinu

$$
\mathbf{n}=\overrightarrow{AB}\times\overrightarrow{AC}=(-7,4,13)
$$

### Čo príklad ukazuje

Príklad spája rozdiel bodov, dĺžku vektora, skalárny súčin, výpočet uhla aj vektorový súčin. Rovnaký postup sa používa pri určovaní napätia na rovine v kapitole Tenzory.

## Typické chyby

Najčastejšie problémy pri tejto téme sú tieto:

- zamieňanie bodu a vektora,
- zabudnutie, že dĺžka je vždy nezáporná,
- očakávanie vektorového výsledku pri skalárnom súčine,
- zámena poradia pri vektorovom súčine,
- pokus normalizovať nulový vektor,
- zabudnutie deliť normami pri výpočte uhla,
- mechanické počítanie bez náčrtu.

### Ako sa chybám vyhnúť

Pri každom príklade pomáha jednoduchý náčrt. Obrázok slúži ako kontrola, či má výsledok výpočtu geometrický zmysel.

## Zhrnutie

Základné vzťahy z tejto kapitoly:

1. Zápis vektora: $$\mathbf{v}=(v_x,v_y,v_z)$$
2. Dĺžka: $$\lvert\mathbf{v}\rvert=\sqrt{v_x^2+v_y^2+v_z^2}$$
3. Jednotkový vektor: $$\hat{\mathbf{v}}=\mathbf{v}/\lvert\mathbf{v}\rvert$$
4. Skalárny súčin: $$\mathbf{a}\cdot\mathbf{b}=a_xb_x+a_yb_y+a_zb_z$$
5. Uhol: $$\cos\theta=\dfrac{\mathbf{a}\cdot\mathbf{b}}{\lvert\mathbf{a}\rvert\,\lvert\mathbf{b}\rvert}$$
6. Normála roviny: $$\mathbf{n}=\mathbf{a}\times\mathbf{b}$$
7. Vektor medzi bodmi: $$\overrightarrow{AB}=B-A$$

## Python na precvičovanie

Prázdne okno slúži na vlastné výpočty a na úlohy z nasledujúcej časti. Knižnica NumPy sa načíta príkazom `import numpy as np`.

{% include python-window.html id="python-practice" title="okno na precvičovanie" reset="Vymazať" rows="14" code="" %}

## Úlohy na precvičenie

Pri každej úlohe je vhodné najprv vypočítať výsledok na papieri a až potom otvoriť riešenie. Tlačidlo „Vlož Python“ pripraví v okne na precvičovanie zadanie úlohy, po zaškrtnutí „Hotové riešenie“ celý program. V časti „Testuj“ sa dajú výsledky skontrolovať.

### Úloha 1: dĺžka a smer

Daný je vektor $$\mathbf{v}=(2,-3,6)$$.

1. Určiť jeho dĺžku a jednotkový vektor.
2. Určiť vektor s opačným smerom a dĺžkou 21.

Dĺžku a jednotkový vektor možno overiť vo [vizualizácii vektora]({{ '/assets/interactive/vector-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 1: dĺžka a smer
v = np.array([2, -3, 6])

# 1. Dĺžka a jednotkový vektor


# 2. Vektor s opačným smerom a dĺžkou 21


# Výsledok sa vypíše príkazom print, napríklad:
print("v =", v)
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 1: dĺžka a smer
v = np.array([2, -3, 6])

# 1. Dĺžka a jednotkový vektor
dlzka = np.linalg.norm(v)
e = v / dlzka

# 2. Opačný smer znamená záporné znamienko, dĺžka 21 násobok 21
w = -21 * e

print("Dĺžka =", round(dlzka, 2))
print("Jednotkový vektor =", np.round(e, 2))
print("Opačný vektor =", np.round(w, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Dĺžka je $$\lvert\mathbf{v}\rvert=\sqrt{4+9+36}=7$$, preto

$$
\hat{\mathbf{v}}=\left(\tfrac{2}{7},\ {-\tfrac{3}{7}},\ \tfrac{6}{7}\right)
$$

**2.** Dĺžka 21 je trojnásobok dĺžky 7 a opačný smer znamená záporný násobok:

$$
-3\mathbf{v}=(-6,\ 9,\ {-18})
$$

</details>
{% include exercise-tools.html task="1" code=python_code solution=python_solution answers="Dĺžka vektora | 7; Jednotkový vektor | 2/7, -3/7, 6/7; Opačný vektor s dĺžkou 21 | -6, 9, -18" %}
</div>

### Úloha 2: výslednica síl

Na teleso pôsobia v jednom bode sily $$\mathbf{F}_1=(3,-1,2)\ \text{kN}$$ a $$\mathbf{F}_2=(-1,4,2)\ \text{kN}$$.

1. Určiť výslednicu a jej veľkosť.
2. Určiť tretiu silu, ktorá uvedie sily do rovnováhy.

Výslednicu možno overiť vo [vizualizácii sčítania vektorov]({{ '/assets/interactive/vector-addition-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 2: výslednica síl (kN)
F1 = np.array([3, -1, 2])
F2 = np.array([-1, 4, 2])

# 1. Výslednica a jej veľkosť


# 2. Tretia sila, ktorá uvedie sily do rovnováhy
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 2: výslednica síl (kN)
F1 = np.array([3, -1, 2])
F2 = np.array([-1, 4, 2])

# 1. Výslednica a jej veľkosť
F = F1 + F2
velkost = np.linalg.norm(F)

# 2. V rovnováhe je súčet všetkých síl nulový
F3 = -F

print("Výslednica =", F)
print("Veľkosť =", round(velkost, 2))
print("Tretia sila =", F3)
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Sily sa sčítajú po zložkách:

$$
\mathbf{F}=\mathbf{F}_1+\mathbf{F}_2=(2,3,4)\ \text{kN}
$$

$$
|\mathbf{F}|=\sqrt{4+9+16}=\sqrt{29}\approx 5{,}39\ \text{kN}
$$

Súčet veľkostí oboch síl je približne 8,32 kN. Veľkosti sa teda nesmú sčítať priamo, lebo sily nemajú rovnaký smer.

**2.** V rovnováhe je súčet všetkých síl nulový, preto

$$
\mathbf{F}_3=-\mathbf{F}=(-2,-3,-4)\ \text{kN}
$$

</details>
{% include exercise-tools.html task="2" code=python_code solution=python_solution answers="Výslednica (kN) | 2, 3, 4; Veľkosť výslednice (kN) | 5.38516; Tretia sila (kN) | -2, -3, -4" %}
</div>

### Úloha 3: uhol a kolmosť

Daný je vektor $$\mathbf{a}=(2,1,-2)$$.

1. Určiť uhol, ktorý zviera s vektorom $$\mathbf{b}=(0,3,-4)$$.
2. Určiť číslo $$p$$ tak, aby bol vektor $$\mathbf{c}=(1,p,3)$$ kolmý na $$\mathbf{a}$$.

Oba výsledky možno overiť vo [vizualizácii skalárneho súčinu]({{ '/assets/interactive/vector-dot-product-angle-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 3: uhol a kolmosť
a = np.array([2, 1, -2])
b = np.array([0, 3, -4])

# 1. Uhol medzi vektormi a a b v stupňoch


# 2. Číslo p, pre ktoré je c = (1, p, 3) kolmý na a
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 3: uhol a kolmosť
a = np.array([2, 1, -2])
b = np.array([0, 3, -4])

# 1. Uhol medzi vektormi a a b v stupňoch
kosinus = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
uhol = np.degrees(np.arccos(kosinus))

# 2. Pre c = (1, p, 3) platí a · c = a[0]*1 + a[1]*p + a[2]*3 = 0
p = -(a[0] * 1 + a[2] * 3) / a[1]

print("Uhol =", round(uhol, 2))
print("p =", p)
print("Kontrola: a · c =", np.dot(a, [1, p, 3]))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Skalárny súčin je $$\mathbf{a}\cdot\mathbf{b}=0+3+8=11$$ a dĺžky sú $$\lvert\mathbf{a}\rvert=3$$ a $$\lvert\mathbf{b}\rvert=5$$. Potom

$$
\cos\theta=\frac{11}{3\cdot5}\approx 0{,}733 \quad\Rightarrow\quad \theta\approx 42{,}8^\circ
$$

**2.** Kolmé vektory majú nulový skalárny súčin:

$$
\mathbf{a}\cdot\mathbf{c}=2+p-6=0 \quad\Rightarrow\quad p=4
$$

</details>
{% include exercise-tools.html task="3" code=python_code solution=python_solution answers="Uhol (stupne) | 42.8334; Číslo p | 4" %}
</div>

### Úloha 4: normálová a dotyková zložka sily

Na rovinu s normálou $$\mathbf{n}=(1,2,2)$$ pôsobí sila $$\mathbf{F}=(4,-1,8)\ \text{kN}$$. Rozložiť ju na normálovú zložku $$\mathbf{F}_n$$, ktorá je kolmá na rovinu, a dotykovú zložku $$\mathbf{F}_t$$, ktorá leží v rovine. Určiť veľkosti oboch zložiek.

{% capture python_code %}
import numpy as np

# Úloha 4: normálová a dotyková zložka sily (kN)
n = np.array([1, 2, 2])
F = np.array([4, -1, 8])

# Jednotková normála


# Normálová zložka a jej veľkosť


# Dotyková zložka a jej veľkosť
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 4: normálová a dotyková zložka sily (kN)
n = np.array([1, 2, 2])
F = np.array([4, -1, 8])

# Jednotková normála
n0 = n / np.linalg.norm(n)

# Normálová zložka: priemet sily do smeru normály
velkost_n = np.dot(F, n0)
Fn = velkost_n * n0

# Dotyková zložka: zvyšok sily
Ft = F - Fn
velkost_t = np.linalg.norm(Ft)

print("Normálová zložka =", np.round(Fn, 2))
print("Jej veľkosť =", round(velkost_n, 2))
print("Dotyková zložka =", np.round(Ft, 2))
print("Jej veľkosť =", round(velkost_t, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Normála má dĺžku 3, preto $$\hat{\mathbf{n}}=\tfrac{1}{3}(1,2,2)$$. Veľkosť priemetu sily do smeru normály je

$$
F_n=\mathbf{F}\cdot\hat{\mathbf{n}}=\frac{4-2+16}{3}=6\ \text{kN}
$$

Zložky sú

$$
\mathbf{F}_n=F_n\,\hat{\mathbf{n}}=(2,4,4)\ \text{kN}
$$

$$
\mathbf{F}_t=\mathbf{F}-\mathbf{F}_n=(2,-5,4)\ \text{kN}
$$

$$
|\mathbf{F}_t|=\sqrt{4+25+16}=\sqrt{45}\approx 6{,}71\ \text{kN}
$$

Kontrola: $$\mathbf{F}_t\cdot\mathbf{n}=2-10+8=0$$, dotyková zložka teda leží v rovine. Rovnakým spôsobom sa v kapitole [Tenzory]({{ '/chapters/tenzory/' | relative_url }}#napätie-na-ľubovoľnej-rovine) rozkladá vektor napätia na normálové a šmykové napätie.

</details>
{% include exercise-tools.html task="4" code=python_code solution=python_solution answers="Normálová zložka (kN) | 2, 4, 4; Veľkosť normálovej zložky (kN) | 6; Dotyková zložka (kN) | 2, -5, 4; Veľkosť dotykovej zložky (kN) | 6.7082" %}
</div>

### Úloha 5: trojuholníkový prvok

Trojuholníkový prvok siete má vrcholy $$A=(1,0,2)$$, $$B=(5,2,2)$$ a $$C=(1,1,3)$$, súradnice sú v mm.

1. Určiť jednotkovú normálu prvku a jeho obsah.
2. Čo sa zmení, ak sa vymení poradie vrcholov $$B$$ a $$C$$?

Vektory $$\overrightarrow{AB}$$ a $$\overrightarrow{AC}$$ možno zadať do [vizualizácie vektorového súčinu]({{ '/assets/interactive/vector-cross-product-normal-3d.html' | relative_url }}){:target="_blank" rel="noopener"} a potom vyskúšať ich výmenu.

{% capture python_code %}
import numpy as np

# Úloha 5: trojuholníkový prvok (mm)
A = np.array([1, 0, 2])
B = np.array([5, 2, 2])
C = np.array([1, 1, 3])

# 1. Hrany AB a AC, jednotková normála a obsah


# 2. Jednotková normála po výmene vrcholov B a C
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 5: trojuholníkový prvok (mm)
A = np.array([1, 0, 2])
B = np.array([5, 2, 2])
C = np.array([1, 1, 3])

# 1. Hrany, normála a obsah (polovica rovnobežníka)
AB = B - A
AC = C - A
n = np.cross(AB, AC)
n0 = n / np.linalg.norm(n)
obsah = np.linalg.norm(n) / 2

# 2. Po výmene B a C sa vymení poradie vektorov v súčine
m = np.cross(AC, AB)
m0 = m / np.linalg.norm(m)

print("Jednotková normála =", np.round(n0, 2))
print("Obsah =", round(obsah, 2))
print("Normála po výmene =", np.round(m0, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Hrany prvku sú $$\overrightarrow{AB}=(4,2,0)$$ a $$\overrightarrow{AC}=(0,1,1)$$. Potom

$$
\mathbf{n}=\overrightarrow{AB}\times\overrightarrow{AC}=(2,-4,4), \qquad |\mathbf{n}|=6
$$

$$
\hat{\mathbf{n}}=\tfrac{1}{3}(1,-2,2)
$$

Veľkosť vektorového súčinu je obsah rovnobežníka. Trojuholník je jeho polovica:

$$
S=\tfrac{1}{2}\,|\mathbf{n}|=3\ \text{mm}^2
$$

**2.** Normála zmení orientáciu na opačnú, obsah zostane rovnaký. V sieti konečných prvkov preto poradie vrcholov určuje, ktorá strana plochy je vonkajšia.

</details>
{% include exercise-tools.html task="5" code=python_code solution=python_solution answers="Jednotková normála, poradie A, B, C | 1/3, -2/3, 2/3; Obsah prvku (mm²) | 3; Jednotková normála po výmene B a C | -1/3, 2/3, -2/3" %}
</div>

## Odporúčaný spôsob učenia

Odporúčaný postup:

1. Najprv pochopiť význam každej operácie.
2. Potom sa naučiť presný zápis vzorca.
3. Následne prepočítať viacero krátkych príkladov ručne.
4. Potom riešiť kombinované úlohy s bodmi, uhlom a normálou.
5. Až nakoniec prejsť na matice a lineárne zobrazenia.

Dobré zvládnutie vektorov výrazne uľahčí prechod na matice a na tenzory napätia a deformácie.
