---
title: Matice
slug: Matice
order: 2
summary: >-
  Čo je matica a lineárne zobrazenie, ako sa s maticami počíta a prečo sú
  vlastné čísla a vlastné vektory základom pre hlavné napätia.
mathjax: true
sections:
  - id: ciele-kapitoly
    title: Ciele kapitoly
  - id: matica-ako-usporiadané-pole-čísel
    title: Matica ako usporiadané pole čísel
  - id: lineárne-zobrazenie
    title: Lineárne zobrazenie
  - id: násobenie-matice-vektorom
    title: Násobenie matice vektorom
  - id: násobenie-matíc
    title: Násobenie matíc
  - id: transponovaná-matica
    title: Transponovaná matica
  - id: determinant-a-inverzná-matica
    title: Determinant a inverzná matica
  - id: typy-lineárnych-zobrazení-v-3d
    title: Typy lineárnych zobrazení v 3D
  - id: symetrická-matica
    title: Symetrická matica
  - id: vlastné-čísla-a-vlastné-vektory
    title: Vlastné čísla a vlastné vektory
  - id: riešený-príklad-škálovanie-a-rotácia
    title: "Riešený príklad: škálovanie a rotácia"
  - id: riešený-príklad-symetrická-matica
    title: "Riešený príklad: symetrická matica"
  - id: typické-chyby
    title: Typické chyby
  - id: zhrnutie
    title: Zhrnutie
  - id: python-na-precvičovanie
    title: Python na precvičovanie
  - id: úlohy-na-precvičenie
    title: Úlohy na precvičenie
---
Kapitola nadväzuje na [Vektory]({{ '/chapters/vektory/' | relative_url }}) a vysvetľuje, ako matice opisujú zmenu vektorov v priestore. Na jej poznatkoch stojí kapitola [Tenzory]({{ '/chapters/tenzory/' | relative_url }}).

## Ciele kapitoly

Cieľom kapitoly je:

- pochopiť, čo je matica a čo je lineárne zobrazenie,
- vedieť násobiť maticu vektorom aj maticou a poznať geometrický význam výsledku,
- vedieť určiť transponovanú maticu, determinant a inverznú maticu,
- rozlišovať škálovanie, rotáciu a šmyk,
- rozumieť pojmom symetrická matica, vlastné číslo a vlastný vektor,
- vidieť súvislosť s hlavnými napätiami a hlavnými smermi v mechanike kontinua.

## Matica ako usporiadané pole čísel

Matica je obdĺžnikové pole čísel usporiadaných do riadkov a stĺpcov. Matica 3×3 má tvar

$$
A = \begin{pmatrix}
 a_{11} & a_{12} & a_{13} \\
 a_{21} & a_{22} & a_{23} \\
 a_{31} & a_{32} & a_{33}
\end{pmatrix}
$$

Prvok $$a_{ij}$$ leží v $$i$$-tom riadku a $$j$$-tom stĺpci.

V mechanike kontinua sa maticami 3×3 zapisujú zložky tenzorov 2. rádu, napríklad tenzora napätia a tenzora deformácie, v zvolenej báze.

## Lineárne zobrazenie

Lineárne zobrazenie $$L$$ priraďuje vektoru iný vektor a spĺňa podmienku linearity

$$
L(\alpha \mathbf{u} + \beta \mathbf{v}) = \alpha L(\mathbf{u}) + \beta L(\mathbf{v})
$$

pre všetky vektory $$\mathbf{u}, \mathbf{v}$$ a skaláre $$\alpha, \beta$$. V tejto kapitole sú vzor aj obraz vektory v priestore $$\mathbb{R}^3$$.

Typické lineárne zobrazenia v 3D sú:

- škálovanie v jednom alebo viacerých smeroch,
- rotácia okolo osi prechádzajúcej počiatkom,
- šmyk.

Každé lineárne zobrazenie možno v zvolenej báze zapísať maticou $$A$$:

$$
L(\mathbf{x}) = A \mathbf{x}
$$

Matica je teda zápis zobrazenia v konkrétnej súradnicovej sústave. V inej báze má to isté zobrazenie vo všeobecnosti inú maticu.

## Násobenie matice vektorom

Pri násobení maticou sa vektor chápe ako stĺpec. V texte sa pre úsporu miesta zapisuje do riadka, napríklad $$\mathbf{x} = (x_1, x_2, x_3)$$.

Obraz $$\mathbf{y} = A\mathbf{x}$$ je definovaný ako

$$
\mathbf{y} =
\begin{pmatrix}
y_1 \\
y_2 \\
y_3
\end{pmatrix}
=
\begin{pmatrix}
 a_{11}x_1 + a_{12}x_2 + a_{13}x_3 \\
 a_{21}x_1 + a_{22}x_2 + a_{23}x_3 \\
 a_{31}x_1 + a_{32}x_2 + a_{33}x_3
\end{pmatrix}
$$

Každá zložka výsledku je skalárny súčin príslušného riadka matice s vektorom $$\mathbf{x}$$.

Príklad pre

$$
A =
\begin{pmatrix}
 2 & 0 & 0 \\
 0 & 1 & 0 \\
 0 & 0 & 1
\end{pmatrix},
\qquad
\mathbf{x} = (1,2,3)
$$

Platí

$$
A\mathbf{x} =
\begin{pmatrix}
 2\cdot1 + 0\cdot2 + 0\cdot3 \\
 0\cdot1 + 1\cdot2 + 0\cdot3 \\
 0\cdot1 + 0\cdot2 + 1\cdot3
\end{pmatrix}
=
\begin{pmatrix} 2 \\ 2 \\ 3 \end{pmatrix}
$$

Zložka x sa zdvojnásobila, zložky y a z zostali rovnaké.

### Geometrický význam

Stĺpce matice sú obrazy bázových vektorov. Napríklad prvý stĺpec je vektor, na ktorý sa zobrazí $$\mathbf{e}_x$$:

$$
A\mathbf{e}_x = \begin{pmatrix} a_{11} \\ a_{21} \\ a_{31} \end{pmatrix}
$$

Z troch stĺpcov preto možno vyčítať, čo sa stane s celým priestorom. Matica môže vektor natiahnuť, skrátiť, otočiť alebo skosiť. V mechanike napríklad:

- tenzor napätia priradí normále plochy vektor napätia na tejto ploche,
- deformačný gradient priradí malému úseku materiálu jeho smer a dĺžku po deformácii.

## Násobenie matíc

Súčin $$C = AB$$ má prvky

$$
c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + a_{i3}b_{3j}
$$

Prvok $$c_{ij}$$ je teda skalárny súčin $$i$$-teho riadka matice $$A$$ a $$j$$-teho stĺpca matice $$B$$.

Geometricky súčin znamená skladanie zobrazení. Keďže $$(AB)\mathbf{x} = A(B\mathbf{x})$$, ako prvé pôsobí zobrazenie $$B$$, ktoré stojí bližšie k vektoru.

### Záleží na poradí

Vo všeobecnosti $$AB \neq BA$$. Príkladom je rotácia $$R$$ o 90° okolo osi z a škálovanie $$D$$, ktoré zdvojnásobí zložku x:

$$
R = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

$$
RD = \begin{pmatrix} 0 & -1 & 0 \\ 2 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix},
\qquad
DR = \begin{pmatrix} 0 & -2 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

Natiahnuť a potom otočiť nie je to isté ako otočiť a potom natiahnuť.

### Násobenie matíc v Pythone

Matice sa násobia operátorom `@`, ktorý funguje aj pre súčin matice a vektora. Operátor `*` násobí iba prvky na rovnakých miestach, preto sa na súčin matíc nehodí. V okne je príklad s rotáciou $$R$$ o 90° a škálovaním $$D$$. Po spustení sa dajú tie isté hodnoty otvoriť v 3D vizualizácii.

{% capture python_code %}
import numpy as np

# Uhol rotácie v stupňoch, matica D a vektor x sa dajú zmeniť
phi = 90
D = np.array([[2, 0, 0],
              [0, 1, 0],
              [0, 0, 1]])
x = np.array([1, 1, 0])

# Matica rotácie okolo osi z
f = np.radians(phi)
R = np.array([[np.cos(f), -np.sin(f), 0],
              [np.sin(f), np.cos(f), 0],
              [0, 0, 1]])

# Operátor @ násobí matice, vpravo stojí zobrazenie, ktoré pôsobí prvé
RD = R @ D
DR = D @ R

print("RD =")
print(np.round(RD, 2))
print("DR =")
print(np.round(DR, 2))
print("RD x =", np.round(RD @ x, 2))
print("DR x =", np.round(DR @ x, 2))
print("Na poradí nezáleží:", np.allclose(RD, DR))
{% endcapture %}
{% include python-window.html id="python-order" title="násobenie matíc a poradie" matrices="D" vectors="x" scalar="phi" scalar_limit="180" visual="/assets/interactive/matrix-order-3d.html" rows="27" code=python_code %}

[↗ Záleží na poradí — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/matrix-order-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Transponovaná matica

Transponovaná matica $$A^T$$ vznikne výmenou riadkov a stĺpcov:

$$
(A^T)_{ij} = a_{ji}
$$

Príklad:

$$
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}
\quad\Rightarrow\quad
A^T = \begin{pmatrix} 1 & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{pmatrix}
$$

Pri transponovaní súčinu sa poradie obráti: $$(AB)^T = B^T A^T$$.

## Determinant a inverzná matica

### Determinant

Determinant matice 3×3 sa vypočíta rozvojom podľa prvého riadka:

$$
\det A = a_{11}(a_{22}a_{33}-a_{23}a_{32}) - a_{12}(a_{21}a_{33}-a_{23}a_{31}) + a_{13}(a_{21}a_{32}-a_{22}a_{31})
$$

Jeho absolútna hodnota udáva, koľkokrát sa pri zobrazení zmení objem. Záporné znamienko znamená, že sa prevrátila orientácia, ako pri zrkadlení. Ak je determinant nulový, zobrazenie „sploští“ priestor do roviny, priamky alebo bodu.

Príklad:

$$
S = \begin{pmatrix} 4 & 1 & 0 \\ 1 & 3 & 0 \\ 0 & 0 & 2 \end{pmatrix},
\qquad
\det S = 4\cdot(3\cdot2-0) - 1\cdot(1\cdot2-0) + 0 = 22
$$

### Inverzná matica

Inverzná matica $$A^{-1}$$ vráti pôsobenie matice $$A$$ späť:

$$
A^{-1}A = AA^{-1} = I
$$

kde $$I$$ je jednotková matica. Inverzná matica existuje práve vtedy, keď $$\det A \neq 0$$. Sústava rovníc $$A\mathbf{x} = \mathbf{b}$$ má potom jediné riešenie $$\mathbf{x} = A^{-1}\mathbf{b}$$.

Pre maticu $$S$$ z predchádzajúceho príkladu platí

$$
S^{-1} = \begin{pmatrix} 3/11 & -1/11 & 0 \\ -1/11 & 4/11 & 0 \\ 0 & 0 & 1/2 \end{pmatrix}
$$

Správnosť možno overiť vynásobením $$S^{-1}S = I$$.

### Determinant a inverzná matica v Pythone

Determinant počíta funkcia `np.linalg.det` a inverznú maticu `np.linalg.inv`. Počítač pracuje so zaokrúhlenými číslami, preto sa determinant neporovnáva presne s nulou, ale s veľmi malým číslom. V okne je príklad pre maticu $$S$$, v programe označenú `A`.

{% capture python_code %}
import numpy as np

# Matica, prvky sa dajú zmeniť
A = np.array([[4, 1, 0],
              [1, 3, 0],
              [0, 0, 2]])

d = np.linalg.det(A)
print("det A =", round(d, 3))

# Inverzná matica existuje iba pri nenulovom determinante
if abs(d) > 1e-9:
    B = np.linalg.inv(A)
    print("Inverzná matica =")
    print(np.round(B, 3))
    print("Kontrola, súčin je jednotková matica:", np.allclose(B @ A, np.eye(3)))
else:
    print("Inverzná matica neexistuje.")
{% endcapture %}
{% include python-window.html id="python-determinant" title="determinant a inverzná matica" matrices="A" visual="/assets/interactive/matrix-determinant-3d.html" rows="19" code=python_code %}

[↗ Determinant ako objem — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/matrix-determinant-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Typy lineárnych zobrazení v 3D

### Škálovanie

Diagonálna matica

$$
D =
\begin{pmatrix}
 d_1 & 0 & 0 \\
 0 & d_2 & 0 \\
 0 & 0 & d_3
\end{pmatrix}
$$

škáluje priestor v smeroch jednotlivých osí:

$$
D\mathbf{x} = (d_1 x,\ d_2 y,\ d_3 z)
$$

Ak je koeficient väčší ako 1, priestor sa v danom smere natiahne. Ak leží medzi 0 a 1, priestor sa v tomto smere stlačí.

Príklad pre $$d_1 = 2$$, $$d_2 = 1$$, $$d_3 = 0{,}5$$ a $$\mathbf{x} = (1,2,2)$$:

$$
D\mathbf{x} = (2,2,1)
$$

Zložka x je dvojnásobná, zložka y sa nezmenila a zložka z je polovičná.

V mechanike takto vyzerá deformácia bez šmyku: koeficienty $$d_1, d_2, d_3$$ sú pomery konečnej a pôvodnej dĺžky v smeroch osí.

### Rotácia

Rotáciu okolo osi z o uhol $$\varphi$$ opisuje matica

$$
R_z(\varphi) =
\begin{pmatrix}
 \cos\varphi & -\sin\varphi & 0 \\
 \sin\varphi & \cos\varphi & 0 \\
 0 & 0 & 1
\end{pmatrix}
$$

Táto matica:

- zachováva dĺžky vektorov aj uhly medzi nimi,
- otočí priemet vektora do roviny xy o uhol $$\varphi$$,
- nemení zložku z.

Rotačná matica je ortogonálna, preto sa jej inverzná matica rovná transponovanej:

$$
R_z^T R_z = I, \qquad R_z^{-1} = R_z^T
$$

Príklad pre $$\varphi = 90^\circ$$ a $$\mathbf{x} = (1,0,0)$$:

$$
R_z(90^\circ)\,\mathbf{x} = (0,1,0)
$$

### Šmyk

Šmyk v rovine xy opisuje napríklad matica

$$
H =
\begin{pmatrix}
 1 & k & 0 \\
 0 & 1 & 0 \\
 0 & 0 & 1
\end{pmatrix}
$$

Vektor sa zmení takto:

$$
H\mathbf{x} = (x + k y,\ y,\ z)
$$

Štvorcová mriežka sa šmykom zmení na mriežku z kosodĺžnikov. Dĺžky a uhly sa môžu meniť, ale rovnobežné priamky zostanú rovnobežné. Keďže $$\det H = 1$$, objem sa nemení.

### Lineárne zobrazenie v Pythone

Obraz vektora sa vypočíta ako `A @ x`. V okne je príklad škálovania s koeficientmi 2, 1 a 0,5 pre $$\mathbf{x}=(1,2,2)$$. Namiesto neho sa dá zapísať matica rotácie, šmyku alebo ľubovoľná iná matica a výsledok otvoriť v 3D vizualizácii.

{% capture python_code %}
import numpy as np

# Matica zobrazenia a vektor, hodnoty sa dajú zmeniť
A = np.array([[2, 0, 0],
              [0, 1, 0],
              [0, 0, 0.5]])
x = np.array([1, 2, 2])

# Obraz vektora
y = A @ x

print("y = A x =", np.round(y, 3))
print("Dĺžka vektora x =", round(np.linalg.norm(x), 3))
print("Dĺžka obrazu y =", round(np.linalg.norm(y), 3))
print("Obraz vektora e_x (prvý stĺpec) =", A[:, 0])
print("Zmena objemu, det A =", round(np.linalg.det(A), 3))
{% endcapture %}
{% include python-window.html id="python-transformation" title="obraz vektora" matrices="A" vectors="x" visual="/assets/interactive/matrix-transformation-3d.html" rows="17" code=python_code %}

[↗ Matica mení priestor — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/matrix-transformation-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Symetrická matica

Matica $$A$$ je symetrická, ak platí

$$
A^T = A, \qquad \text{t. j.} \qquad a_{ij} = a_{ji}
$$

Prvky súmerné podľa hlavnej diagonály sú teda rovnaké.

### Prečo sú symetrické matice dôležité

- Cauchyho tenzor napätia je symetrický, čo vyplýva z rovnováhy momentov.
- Tenzor malých deformácií je symetrický, pretože neobsahuje rotáciu.

Pre reálne symetrické matice platí spektrálna veta:

- všetky vlastné čísla sú reálne,
- existuje báza z navzájom kolmých vlastných vektorov.

Tenzor napätia preto možno vyjadriť v sústave, v ktorej má jeho matica nenulové prvky iba na diagonále a šmykové zložky sú nulové. Diagonálne prvky sú vtedy hlavné napätia.

## Vlastné čísla a vlastné vektory

Vlastný vektor $$\mathbf{v} \neq \mathbf{0}$$ a vlastné číslo $$\lambda$$ matice $$A$$ spĺňajú rovnicu

$$
A\mathbf{v} = \lambda \mathbf{v}
$$

Vlastný vektor teda pri zobrazení zostane na tej istej priamke:

- jeho dĺžka sa zmení $$\lvert\lambda\rvert$$-krát,
- ak je $$\lambda$$ záporné, jeho orientácia sa obráti.

Vlastné čísla sú riešeniami charakteristickej rovnice

$$
\det(A - \lambda I) = 0
$$

### Vlastné čísla a vlastné vektory v Pythone

Funkcia `np.linalg.eig` vráti vlastné čísla a maticu, ktorej stĺpce sú vlastné vektory s dĺžkou 1. V okne je príklad pre symetrickú maticu $$S$$ z riešeného príkladu nižšie, v programe označenú `A`. Ak vyjdú komplexné čísla (s písmenom `j`), k takému vlastnému číslu neexistuje reálny vlastný smer.

{% capture python_code %}
import numpy as np

# Matica, prvky sa dajú zmeniť
A = np.array([[4, 1, 0],
              [1, 3, 0],
              [0, 0, 2]])

cisla, vektory = np.linalg.eig(A)

# Vlastný vektor k číslu cisla[i] je v i-tom stĺpci matice vektory
for i in range(3):
    lam = cisla[i]
    v = vektory[:, i]
    print("lambda =", np.round(lam, 3))
    print("  v =", np.round(v, 3))
    print("  A v = lambda v:", np.allclose(A @ v, lam * v))
{% endcapture %}
{% include python-window.html id="python-eigen" title="vlastné čísla a vlastné vektory" matrices="A" visual="/assets/interactive/matrix-eigenvectors-3d.html" rows="17" code=python_code %}

[↗ Vlastné vektory — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/matrix-eigenvectors-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

### Súvislosť s tenzorom napätia

Ak je $$\boldsymbol{\sigma}$$ matica zložiek tenzora napätia, potom:

- vlastné čísla $$\sigma_1, \sigma_2, \sigma_3$$ sú hlavné napätia,
- vlastné vektory $$\mathbf{n}_1, \mathbf{n}_2, \mathbf{n}_3$$ určujú hlavné smery,
- roviny kolmé na hlavné smery sú hlavné roviny, na ktorých je šmykové napätie nulové.

Podrobnejšie sa im venuje časť [Hlavné napätia]({{ '/chapters/tenzory/' | relative_url }}#hlavné-napätia) v kapitole Tenzory.

## Riešený príklad: škálovanie a rotácia

Daný je vektor $$\mathbf{x} = (1,2,0)$$ a matice

$$
D =
\begin{pmatrix}
 2 & 0 & 0 \\
 0 & 1 & 0 \\
 0 & 0 & 1
\end{pmatrix},
\qquad
R_z(30^\circ) =
\begin{pmatrix}
 \sqrt{3}/2 & -1/2 & 0 \\
 1/2 & \sqrt{3}/2 & 0 \\
 0 & 0 & 1
\end{pmatrix}
$$

Úlohou je určiť obraz vektora pri zobrazení $$A = R_z(30^\circ)\,D$$.

### Krok 1: škálovanie

$$
\mathbf{y} = D\mathbf{x} = (2\cdot1,\ 1\cdot2,\ 1\cdot0) = (2,2,0)
$$

### Krok 2: rotácia

$$
\mathbf{z} = R_z(30^\circ)\,\mathbf{y} =
\begin{pmatrix}
 \frac{\sqrt{3}}{2}\cdot2 - \frac{1}{2}\cdot2 \\
 \frac{1}{2}\cdot2 + \frac{\sqrt{3}}{2}\cdot2 \\
 0
\end{pmatrix}
=
\begin{pmatrix}
 \sqrt{3} - 1 \\
 1 + \sqrt{3} \\
 0
\end{pmatrix}
\approx
\begin{pmatrix}
 0{,}73 \\
 2{,}73 \\
 0
\end{pmatrix}
$$

### Interpretácia

Vektor sa najprv natiahol v smere osi x a výsledok sa potom otočil o 30° okolo osi z. Rotácia nezmenila dĺžku: vektory $$\mathbf{y}$$ aj $$\mathbf{z}$$ majú dĺžku $$\sqrt{8}$$.

## Riešený príklad: symetrická matica

Úlohou je určiť vlastné čísla a vlastné vektory matice

$$
S =
\begin{pmatrix}
 4 & 1 & 0 \\
 1 & 3 & 0 \\
 0 & 0 & 2
\end{pmatrix}
$$

### Krok 1: charakteristická rovnica

$$
\det(S - \lambda I) = (2-\lambda)\left[(4-\lambda)(3-\lambda) - 1\right] = (2-\lambda)(\lambda^2 - 7\lambda + 11) = 0
$$

### Krok 2: vlastné čísla

$$
\lambda_1 = \frac{7+\sqrt{5}}{2} \approx 4{,}62, \qquad
\lambda_2 = \frac{7-\sqrt{5}}{2} \approx 2{,}38, \qquad
\lambda_3 = 2
$$

Kontrola: súčet vlastných čísel je 9, čo je súčet diagonálnych prvkov. Ich súčin je 22, čo je determinant matice $$S$$.

### Krok 3: vlastné vektory

Pre každé vlastné číslo sa rieši sústava $$(S - \lambda_i I)\,\mathbf{v}_i = \mathbf{0}$$. Pre $$\lambda_1$$ a $$\lambda_2$$ vyplýva z prvého riadka $$v_y = (\lambda_i - 4)\,v_x$$, a teda

$$
\mathbf{v}_1 \approx (1;\ 0{,}618;\ 0), \qquad
\mathbf{v}_2 \approx (1;\ -1{,}618;\ 0), \qquad
\mathbf{v}_3 = (0;\ 0;\ 1)
$$

Vektory sú navzájom kolmé, napríklad $$\mathbf{v}_1\cdot\mathbf{v}_2 \approx 1 - 1 = 0$$.

### Interpretácia v mechanike

Ak by matica $$S$$ opisovala napätie, vlastné vektory by určovali hlavné smery, v ktorých pôsobí iba ťah alebo tlak bez šmyku. Vlastné čísla by boli hlavné napätia. Všetky sú kladné, takže by išlo o ťah vo všetkých troch smeroch.

## Typické chyby

- zámena poradia pri násobení matíc,
- zámena riadkov a stĺpcov pri násobení matice vektorom,
- predpoklad, že inverzná matica existuje vždy,
- použitie vzťahu $$A^{-1} = A^T$$ pre maticu, ktorá nie je ortogonálna,
- považovanie nulového vektora za vlastný vektor.

## Zhrnutie

1. Matica je zápis lineárneho zobrazenia v zvolenej báze.
2. Súčin $$A\mathbf{x}$$ je obraz vektora $$\mathbf{x}$$ a súčin matíc znamená skladanie zobrazení.
3. Pri násobení matíc záleží na poradí.
4. Inverzná matica existuje iba pri nenulovom determinante.
5. Diagonálna matica opisuje škálovanie v smeroch osí.
6. Rotačná matica je ortogonálna a zachováva dĺžky.
7. Symetrická matica má reálne vlastné čísla a navzájom kolmé vlastné smery.
8. Vlastné čísla tenzora napätia sú hlavné napätia, vlastné vektory určujú hlavné smery.

## Python na precvičovanie

Prázdne okno slúži na vlastné výpočty a na úlohy z nasledujúcej časti. Knižnica NumPy sa načíta príkazom `import numpy as np`.

{% include python-window.html id="python-practice" title="okno na precvičovanie" reset="Vymazať" rows="14" code="" %}

## Úlohy na precvičenie

Pri každej úlohe je vhodné najprv vypočítať výsledok na papieri a až potom otvoriť riešenie. Tlačidlo „Vlož Python“ pripraví v okne na precvičovanie zadanie úlohy, po zaškrtnutí „Hotové riešenie“ celý program. V časti „Testuj“ sa dajú výsledky skontrolovať.

### Úloha 1: násobenie matice vektorom

Dané sú

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix},
\qquad
\mathbf{x} = (2,1,1)
$$

1. Určiť obraz $$A\mathbf{x}$$.
2. Bez ďalšieho násobenia určiť obraz bázového vektora $$\mathbf{e}_y$$.

Výsledok možno overiť vo [vizualizácii matice]({{ '/assets/interactive/matrix-transformation-3d.html' | relative_url }}){:target="_blank" rel="noopener"} po prepísaní prvkov matice a vektora.

{% capture python_code %}
import numpy as np

# Úloha 1: násobenie matice vektorom
A = np.array([[1, 2, 0],
              [0, 1, 0],
              [0, 0, 3]])
x = np.array([2, 1, 1])

# 1. Obraz vektora x


# 2. Obraz bázového vektora e_y bez ďalšieho násobenia


# Výsledok sa vypíše príkazom print, napríklad:
print("A =")
print(A)
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 1: násobenie matice vektorom
A = np.array([[1, 2, 0],
              [0, 1, 0],
              [0, 0, 3]])
x = np.array([2, 1, 1])

# 1. Obraz vektora x
y = A @ x

# 2. Obrazom e_y je druhý stĺpec matice, stĺpce sa číslujú od nuly
obraz_ey = A[:, 1]

print("A x =", y)
print("Obraz e_y =", obraz_ey)
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Každá zložka je skalárny súčin riadka matice s vektorom:

$$
A\mathbf{x} =
\begin{pmatrix}
1\cdot2 + 2\cdot1 + 0\cdot1 \\
0\cdot2 + 1\cdot1 + 0\cdot1 \\
0\cdot2 + 0\cdot1 + 3\cdot1
\end{pmatrix}
=
\begin{pmatrix} 4 \\ 1 \\ 3 \end{pmatrix}
$$

**2.** Obrazom $$\mathbf{e}_y$$ je druhý stĺpec matice, teda $$(2,1,0)$$.

</details>
{% include exercise-tools.html task="1" code=python_code solution=python_solution answers="Obraz vektora x | 4, 1, 3; Obraz vektora e_y | 2, 1, 0" %}
</div>

### Úloha 2: poradie zobrazení

Dané sú rotácia $$R$$ o 90° okolo osi z a šmyk $$H$$:

$$
R = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix},
\qquad
H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

1. Ktorý zo súčinov $$RH$$ a $$HR$$ znamená, že sa priestor najprv skosí a potom otočí?
2. Vypočítať oba súčiny a obraz vektora $$\mathbf{x}=(1,0,0)$$ pri každom z nich.

Výsledok možno overiť vo [vizualizácii poradia zobrazení]({{ '/assets/interactive/matrix-order-3d.html' | relative_url }}){:target="_blank" rel="noopener"} s voľbou „Šmyk“.

{% capture python_code %}
import numpy as np

# Úloha 2: poradie zobrazení
R = np.array([[0, -1, 0],
              [1, 0, 0],
              [0, 0, 1]])
H = np.array([[1, 1, 0],
              [0, 1, 0],
              [0, 0, 1]])
x = np.array([1, 0, 0])

# 2. Súčiny RH a HR a obraz vektora x pri každom z nich
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 2: poradie zobrazení
R = np.array([[0, -1, 0],
              [1, 0, 0],
              [0, 0, 1]])
H = np.array([[1, 1, 0],
              [0, 1, 0],
              [0, 0, 1]])
x = np.array([1, 0, 0])

# 2. Súčiny, prvé pôsobí zobrazenie, ktoré stojí vpravo
RH = R @ H
HR = H @ R

print("RH =")
print(RH)
print("HR =")
print(HR)
print("RH x =", RH @ x)
print("HR x =", HR @ x)
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Ako prvá pôsobí matica, ktorá stojí bližšie k vektoru. Najprv skosiť a potom otočiť preto znamená $$RH$$.

**2.** Súčiny sú

$$
RH = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

$$
HR = \begin{pmatrix} 1 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

Obraz vektora $$\mathbf{x}$$ je prvý stĺpec súčinu:

$$
RH\mathbf{x} = (0,1,0), \qquad HR\mathbf{x} = (1,1,0)
$$

Pri prvom poradí šmyk vektor v smere osi x nezmení, iba sa otočí. Pri druhom sa vektor najprv otočí do smeru osi y a potom ho šmyk skosí.

</details>
{% include exercise-tools.html task="2" code=python_code solution=python_solution answers="Súčin RH | 0, -1, 0, 1, 1, 0, 0, 0, 1; Súčin HR | 1, -1, 0, 1, 0, 0, 0, 0, 1; Obraz vektora x pri RH | 0, 1, 0; Obraz vektora x pri HR | 1, 1, 0" %}
</div>

### Úloha 3: determinant a inverzná matica

Daná je matica

$$
A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}
$$

1. Určiť, na aký objem sa zobrazí teleso s objemom 10 mm³.
2. Overiť, že inverzná matica je

   $$
   A^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & 0 \\ 0 & 0 & 1/2 \end{pmatrix}
   $$

3. Pomocou nej vyriešiť sústavu $$A\mathbf{x} = \mathbf{b}$$ pre $$\mathbf{b}=(4,3,2)$$.

Determinant možno overiť vo [vizualizácii determinantu]({{ '/assets/interactive/matrix-determinant-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 3: determinant a inverzná matica
A = np.array([[2, 1, 0],
              [1, 1, 0],
              [0, 0, 2]])
b = np.array([4, 3, 2])

# 1. Objem, na ktorý sa zobrazí teleso s objemom 10 mm³


# 2. Inverzná matica a jej overenie


# 3. Riešenie sústavy A x = b
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 3: determinant a inverzná matica
A = np.array([[2, 1, 0],
              [1, 1, 0],
              [0, 0, 2]])
b = np.array([4, 3, 2])

# 1. Objem sa zmení |det A|-krát
d = np.linalg.det(A)
objem = 10 * abs(d)

# 2. Inverzná matica, súčin s maticou A je jednotková matica
B = np.linalg.inv(A)

# 3. Riešenie sústavy A x = b
x = B @ b

print("det A =", round(d, 2))
print("Objem =", round(objem, 2))
print("Riešenie x =", np.round(x, 2))
print("Kontrola inverznej matice:", np.allclose(B @ A, np.eye(3)))
print("Kontrola sústavy:", np.allclose(A @ x, b))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Determinant je

$$
\det A = 2\cdot(1\cdot2-0) - 1\cdot(1\cdot2-0) + 0 = 2
$$

Objem sa zdvojnásobí na 20 mm³.

**2.** Treba vypočítať súčin $$A^{-1}A$$. Jeho prvý riadok je

$$
(1\cdot2 - 1\cdot1,\ \ 1\cdot1 - 1\cdot1,\ \ 0) = (1,\ 0,\ 0)
$$

Druhý riadok je

$$
(-1\cdot2 + 2\cdot1,\ \ {-1}\cdot1 + 2\cdot1,\ \ 0) = (0,\ 1,\ 0)
$$

Tretí riadok je $$(0,\ 0,\ \tfrac{1}{2}\cdot2) = (0,\ 0,\ 1)$$. Výsledkom je jednotková matica.

**3.** Riešenie sústavy je

$$
\mathbf{x} = A^{-1}\mathbf{b} =
\begin{pmatrix} 4-3 \\ -4+6 \\ 1 \end{pmatrix}
=
\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}
$$

Kontrola: $$A\mathbf{x} = (2+2,\ 1+2,\ 2) = (4,3,2)$$.

</details>
{% include exercise-tools.html task="3" code=python_code solution=python_solution answers="Determinant matice A | 2; Objem po zobrazení (mm³) | 20; Riešenie sústavy x | 1, 2, 1" %}
</div>

### Úloha 4: rozpoznanie zobrazenia

Pre každú z matíc určiť typ zobrazenia a determinant. Ktoré z nich zachovávajú dĺžky vektorov?

$$
P = \begin{pmatrix} 0{,}6 & -0{,}8 & 0 \\ 0{,}8 & 0{,}6 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

$$
Q = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}
$$

$$
T = \begin{pmatrix} 1 & 0 & 0{,}5 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

{% capture python_code %}
import numpy as np

# Úloha 4: rozpoznanie zobrazenia
P = np.array([[0.6, -0.8, 0],
              [0.8, 0.6, 0],
              [0, 0, 1]])
Q = np.array([[1, 0, 0],
              [0, 1, 0],
              [0, 0, -1]])
T = np.array([[1, 0, 0.5],
              [0, 1, 0],
              [0, 0, 1]])

# Determinanty matíc P, Q a T


# Uhol rotácie P v stupňoch


# Zachováva matica T dĺžku vektora e_z?
e_z = np.array([0, 0, 1])
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 4: rozpoznanie zobrazenia
P = np.array([[0.6, -0.8, 0],
              [0.8, 0.6, 0],
              [0, 0, 1]])
Q = np.array([[1, 0, 0],
              [0, 1, 0],
              [0, 0, -1]])
T = np.array([[1, 0, 0.5],
              [0, 1, 0],
              [0, 0, 1]])

# Determinanty
print("det P =", round(np.linalg.det(P), 2))
print("det Q =", round(np.linalg.det(Q), 2))
print("det T =", round(np.linalg.det(T), 2))

# V prvom stĺpci matice P je cos(phi) a sin(phi)
phi = np.degrees(np.arctan2(P[1, 0], P[0, 0]))
print("Uhol rotácie P =", round(phi, 2))

# Vektor e_z má dĺžku 1, dĺžka jeho obrazu je iná
e_z = np.array([0, 0, 1])
print("Dĺžka obrazu e_z =", round(np.linalg.norm(T @ e_z), 2))

# Dĺžky zachováva matica, pre ktorú je M^T M jednotková matica
print("Kontrola, P zachováva dĺžky:", np.allclose(P.T @ P, np.eye(3)))
print("Kontrola, Q zachováva dĺžky:", np.allclose(Q.T @ Q, np.eye(3)))
print("Kontrola, T zachováva dĺžky:", np.allclose(T.T @ T, np.eye(3)))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

- $$P$$ je rotácia okolo osi z. Z rovníc $$\cos\varphi=0{,}6$$ a $$\sin\varphi=0{,}8$$ vyplýva $$\varphi\approx53{,}1^\circ$$. Determinant je $$0{,}36+0{,}64=1$$.
- $$Q$$ je zrkadlenie podľa roviny xy, ktoré obráti smer osi z. Determinant je −1.
- $$T$$ je šmyk, pri ktorom sa zložka x zmení o polovicu zložky z. Determinant je 1.

Dĺžky zachovávajú $$P$$ a $$Q$$, lebo sú ortogonálne: $$P^TP=I$$ a $$Q^TQ=I$$. Matica $$T$$ ortogonálna nie je. Napríklad vektor $$\mathbf{e}_z$$ s dĺžkou 1 zobrazí na $$(0{,}5;\ 0;\ 1)$$ s dĺžkou približne 1,12.

Determinant 1 teda znamená iba zachovanie objemu, nie dĺžok.

</details>
{% include exercise-tools.html task="4" code=python_code solution=python_solution answers="Determinant P | 1; Determinant Q | -1; Determinant T | 1; Uhol rotácie P (stupne) | 53.1301; Dĺžka obrazu vektora e_z pri zobrazení T | 1.1180" %}
</div>

### Úloha 5: vlastné čísla a vlastné vektory

Určiť vlastné čísla a vlastné vektory matice

$$
A = \begin{pmatrix} 5 & 2 & 0 \\ 2 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}
$$

Matica je symetrická, možno ju preto zadať ako tenzor do [vizualizácie hlavných napätí]({{ '/assets/interactive/tensor-principal-stresses-3d.html' | relative_url }}){:target="_blank" rel="noopener"} a porovnať vlastné čísla s hlavnými napätiami.

{% capture python_code %}
import numpy as np

# Úloha 5: vlastné čísla a vlastné vektory
A = np.array([[5, 2, 0],
              [2, 2, 0],
              [0, 0, 3]])

# Vlastné čísla zoradené od najväčšieho a vlastné vektory
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 5: vlastné čísla a vlastné vektory
A = np.array([[5, 2, 0],
              [2, 2, 0],
              [0, 0, 3]])

# Vlastný vektor k číslu cisla[i] je v i-tom stĺpci matice vektory
cisla, vektory = np.linalg.eig(A)

# Zoradenie od najväčšieho vlastného čísla
poradie = np.argsort(cisla)[::-1]
cisla = cisla[poradie]
vektory = vektory[:, poradie]

for i in range(3):
    print("lambda", i + 1, "=", round(cisla[i], 2))
for i in range(3):
    print("v", i + 1, "=", np.round(vektory[:, i], 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Charakteristická rovnica je

$$
(3-\lambda)\left[(5-\lambda)(2-\lambda)-4\right] = (3-\lambda)(\lambda^2-7\lambda+6) = 0
$$

Vlastné čísla po zoradení sú

$$
\lambda_1 = 6, \qquad \lambda_2 = 3, \qquad \lambda_3 = 1
$$

Kontrola: súčet 10 sa rovná súčtu diagonálnych prvkov a súčin 18 sa rovná determinantu.

Pre $$\lambda_1=6$$ vyplýva z prvého riadka $$-v_x+2v_y=0$$, pre $$\lambda_3=1$$ zasa $$4v_x+2v_y=0$$. Vlastné vektory sú

$$
\mathbf{v}_1=(2,1,0), \qquad \mathbf{v}_2=(0,0,1), \qquad \mathbf{v}_3=(1,-2,0)
$$

Sú navzájom kolmé, napríklad $$\mathbf{v}_1\cdot\mathbf{v}_3=2-2=0$$. Vlastným vektorom je aj každý ich nenulový násobok.

</details>
{% include exercise-tools.html task="5" code=python_code solution=python_solution answers="Vlastné číslo λ₁ (najväčšie) | 6; Vlastné číslo λ₂ | 3; Vlastné číslo λ₃ (najmenšie) | 1; Vlastný vektor k λ₁ (ľubovoľný násobok) | ~2, 1, 0; Vlastný vektor k λ₂ (ľubovoľný násobok) | ~0, 0, 1; Vlastný vektor k λ₃ (ľubovoľný násobok) | ~1, -2, 0" %}
</div>
