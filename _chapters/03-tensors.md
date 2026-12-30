---
title: Tenzory
slug: tenzory
order: 3
summary: >-
  Ako tenzory zovšeobecňujú skaláre a vektory a ako sa nimi opisuje napätie,
  deformácia a správanie materiálu.
mathjax: true
sections:
  - id: ciele-kapitoly
    title: Ciele kapitoly
  - id: od-skalára-k-tenzoru
    title: Od skalára k tenzoru
  - id: tenzor-a-matica
    title: Tenzor a matica
  - id: napätie-na-ľubovoľnej-rovine
    title: Napätie na ľubovoľnej rovine
  - id: hlavné-napätia
    title: Hlavné napätia
  - id: indexový-zápis-a-einsteinova-sumačná-konvencia
    title: Indexový zápis a Einsteinova sumačná konvencia
  - id: operácie-s-tenzormi
    title: Operácie s tenzormi
  - id: stredné-napätie-a-deviátor
    title: Stredné napätie a deviátor
  - id: tenzory-pri-simulácii-tvárnenia
    title: Tenzory pri simulácii tvárnenia
  - id: deformačný-gradient-pri-ubíjaní
    title: Deformačný gradient pri ubíjaní
  - id: riešený-príklad-napätie-na-šikmej-rovine
    title: "Riešený príklad: napätie na šikmej rovine"
  - id: typické-chyby
    title: Typické chyby
  - id: zhrnutie
    title: Zhrnutie
  - id: python-na-precvičovanie
    title: Python na precvičovanie
  - id: úlohy-na-precvičenie
    title: Úlohy na precvičenie
---
Niektoré fyzikálne veličiny nemožno úplne opísať jediným smerom. Napätie v bode závisí od orientácie plochy *aj* od smeru sily, ktorá na túto plochu pôsobí. Na opis takých veličín slúžia tenzory. Kapitola nadväzuje na [Vektory]({{ '/chapters/vektory/' | relative_url }}) a [Matice]({{ '/chapters/matice/' | relative_url }}).

## Ciele kapitoly

Cieľom kapitoly je:

- pochopiť, čo je tenzor a čím sa líši od matice,
- rozumieť zložkám tenzora napätia,
- vedieť čítať indexový zápis,
- poznať základné operácie s tenzormi,
- vedieť určiť napätie na ľubovoľne orientovanej rovine,
- rozumieť hlavným napätiam a vedieť ich vypočítať,
- vedieť rozložiť napätie na stredné napätie a deviátor,
- poznať význam deformačného gradientu a jeho determinantu.

## Od skalára k tenzoru

Veličiny možno zoradiť podľa rádu, teda podľa počtu indexov potrebných na označenie jednej zložky:

| Rád | Objekt | Počet zložiek v 3D | Príklad |
|---|---|---|---|
| 0 | skalár | 1 | teplota $$T$$ |
| 1 | vektor | 3 | sila $$\mathbf{F}$$ |
| 2 | tenzor 2. rádu | 9 | napätie $$\boldsymbol{\sigma}$$ |
| 4 | tenzor 4. rádu | 81 | tuhosť $$\mathbb{C}$$ |

Tenzor rádu $$n$$ má v 3D vo všeobecnosti $$3^n$$ zložiek. Skalár je tenzor nultého rádu a vektor je tenzor prvého rádu. V technickej praxi sa slovom tenzor najčastejšie myslí tenzor 2. rádu.

## Tenzor a matica

Zložky tenzora 2. rádu sa v 3D zapisujú do matice 3×3, tieto dva pojmy však nie sú totožné. Matica je pole čísel. Tenzor je fyzikálna veličina, ktorá nezávisí od voľby súradnicovej sústavy. Pri otočení sústavy sa zložky tenzora zmenia podľa presne daného pravidla

$$
\boldsymbol{\sigma}' = Q\,\boldsymbol{\sigma}\,Q^T
$$

kde $$Q$$ je ortogonálna matica prechodu do otočenej sústavy.

### Tenzor napätia

Základným príkladom je Cauchyho tenzor napätia:

$$
\boldsymbol{\sigma} =
\begin{pmatrix}
\sigma_{xx} & \tau_{xy} & \tau_{xz} \\
\tau_{yx} & \sigma_{yy} & \tau_{yz} \\
\tau_{zx} & \tau_{zy} & \sigma_{zz}
\end{pmatrix}
$$

Prvý index označuje smer normály plochy, druhý smer pôsobiacej zložky napätia. Na diagonále sú normálové napätia $$\sigma$$, mimo diagonály šmykové napätia $$\tau$$.

Z rovnováhy momentov vyplýva $$\tau_{xy}=\tau_{yx}$$, $$\tau_{xz}=\tau_{zx}$$ a $$\tau_{yz}=\tau_{zy}$$. Tenzor napätia je preto symetrický a má iba šesť nezávislých zložiek.

## Napätie na ľubovoľnej rovine

Ak je známy tenzor napätia v bode, možno určiť napätie na každej rovine, ktorá týmto bodom prechádza. Pre rovinu s jednotkovou normálou $$\hat{\mathbf{n}}$$ platí Cauchyho vzťah

$$
\mathbf{t} = \boldsymbol{\sigma}\,\hat{\mathbf{n}}
$$

Vektor napätia $$\mathbf{t}$$ sa rozkladá na dve časti:

- normálové napätie $$\sigma_n = \mathbf{t}\cdot\hat{\mathbf{n}}$$, ktoré pôsobí kolmo na rovinu,
- šmykové napätie $$\tau = \sqrt{\lvert\mathbf{t}\rvert^2 - \sigma_n^2}$$, ktoré pôsobí v rovine.

Tento vzťah spája všetky tri kapitoly: normála je vektor, výpočet je násobenie matice vektorom a napätie je tenzor.

### Napätie na rovine v Pythone

Cauchyho vzťah je súčin matice a vektora, v Pythone `sigma @ e`, kde `e` je jednotková normála. Program normálu najprv vydelí jej dĺžkou, preto sa dá zadať v ľubovoľnej veľkosti. V okne je tenzor napätia a normála z riešeného príkladu nižšie.

{% capture python_code %}
import numpy as np

# Tenzor napätia v MPa a normála roviny, hodnoty sa dajú zmeniť
sigma = np.array([[90, 30, 0],
                  [30, 60, 0],
                  [0, 0, 30]])
n = np.array([-2, -1, 2])

# Jednotková normála
e = n / np.linalg.norm(n)

# Vektor napätia a jeho rozklad na normálovú a šmykovú časť
t = sigma @ e
sigma_n = np.dot(t, e)
tau = np.linalg.norm(t - sigma_n * e)

print("Vektor napätia t =", np.round(t, 1), "MPa")
print("Normálové napätie =", round(sigma_n, 1), "MPa")
print("Šmykové napätie =", round(tau, 1), "MPa")
{% endcapture %}
{% include python-window.html id="python-traction" title="napätie na rovine" matrices="sigma" matrix_limit="1000" symmetric="true" vectors="n" visual="/assets/interactive/tensor-traction-3d.html" rows="20" code=python_code %}

[↗ Napätie na rovine — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/tensor-traction-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Hlavné napätia

Pri otáčaní roviny sa mení normálové aj šmykové napätie. V každom bode však existujú tri navzájom kolmé roviny, na ktorých je šmykové napätie nulové. Nazývajú sa **hlavné roviny**, ich normály určujú **hlavné smery** a normálové napätia na nich sú **hlavné napätia**.

Na hlavnej rovine má vektor napätia smer normály, preto platí

$$
\boldsymbol{\sigma}\,\hat{\mathbf{n}} = \sigma\,\hat{\mathbf{n}}
$$

To je rovnica pre vlastné čísla a vlastné vektory z kapitoly [Matice]({{ '/chapters/matice/' | relative_url }}). Hlavné napätia sú teda vlastné čísla tenzora napätia a hlavné smery určujú jeho vlastné vektory. Zvyčajne sa zoraďujú podľa veľkosti:

$$
\sigma_1 \ge \sigma_2 \ge \sigma_3
$$

V sústave otočenej do hlavných smerov má tenzor napätia tvar

$$
\boldsymbol{\sigma}' =
\begin{pmatrix}
\sigma_1 & 0 & 0 \\
0 & \sigma_2 & 0 \\
0 & 0 & \sigma_3
\end{pmatrix}
$$

Otočením sa zmenili iba zložky, napätie v bode zostáva rovnaké. Od voľby sústavy nezávisia ani hlavné napätia, ani súčet diagonálnych prvkov.

### Najväčšie šmykové napätie

Najväčšie normálové napätie v bode je $$\sigma_1$$ a najmenšie $$\sigma_3$$. Najväčšie šmykové napätie je

$$
\tau_{\max} = \frac{\sigma_1 - \sigma_3}{2}
$$

Pôsobí na rovinách, ktorých normála zviera uhol 45° so smermi $$\sigma_1$$ a $$\sigma_3$$.

### Hlavné napätia v Pythone

Tenzor napätia je symetrický, preto sa na vlastné čísla hodí funkcia `np.linalg.eigh`. Vráti ich zoradené od najmenšieho a k nim maticu, ktorej stĺpce sú hlavné smery. Vo vizualizácii sa kocka do týchto smerov otočí tlačidlom „Otočiť do hlavných smerov“.

{% capture python_code %}
import numpy as np

# Tenzor napätia v MPa, hodnoty sa dajú zmeniť (matica musí zostať symetrická)
sigma = np.array([[90, 30, 0],
                  [30, 60, 0],
                  [0, 0, 30]])

# Funkcia eigh zoradí hlavné napätia od najmenšieho
napatia, smery = np.linalg.eigh(sigma)
s3, s2, s1 = napatia

print("sigma_1 =", round(s1, 1), "MPa, smer", np.round(smery[:, 2], 2))
print("sigma_2 =", round(s2, 1), "MPa, smer", np.round(smery[:, 1], 2))
print("sigma_3 =", round(s3, 1), "MPa, smer", np.round(smery[:, 0], 2))
print("Najväčšie šmykové napätie =", round((s1 - s3) / 2, 1), "MPa")

# Súčet diagonálnych prvkov sa otočením sústavy nemení
print("Stopa =", np.trace(sigma))
print("Súčet hlavných napätí =", round(s1 + s2 + s3, 1))
{% endcapture %}
{% include python-window.html id="python-principal" title="hlavné napätia a hlavné smery" matrices="sigma" matrix_limit="1000" symmetric="true" visual="/assets/interactive/tensor-principal-stresses-3d.html" rows="20" code=python_code %}

[↗ Hlavné napätia — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/tensor-principal-stresses-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Indexový zápis a Einsteinova sumačná konvencia

Rozpisovanie všetkých zložiek je zdĺhavé, preto sa tenzorové rovnice často zapisujú pomocou indexov. Podľa **Einsteinovej sumačnej konvencie** sa cez index, ktorý sa v jednom člene vyskytuje dvakrát, automaticky sčítava a znak sumy sa vynecháva.

Skalárny súčin:

$$
\mathbf{a} \cdot \mathbf{b} = a_i b_i = \sum_{i=1}^{3} a_i b_i
$$

Násobenie matice vektorom:

$$
c_i = A_{ij} b_j = \sum_{j=1}^{3} A_{ij} b_j
$$

Index $$j$$ je sčítací a vo výsledku sa neobjaví. Index $$i$$ je voľný a určuje, o ktorú zložku výsledku ide. Tento zápis sa bežne používa v literatúre o mechanike kontinua a metóde konečných prvkov.

## Operácie s tenzormi

- **Súčet** sa počíta po zložkách: $$(A + B)_{ij} = A_{ij} + B_{ij}$$.
- **Násobenie skalárom** zmení každú zložku: $$(kA)_{ij} = k A_{ij}$$.
- **Stopa** je súčet diagonálnych prvkov: $$\mathrm{tr}(A) = A_{ii} = A_{11} + A_{22} + A_{33}$$. Výsledkom je skalár.
- **Dvojité zúženie** dvoch tenzorov 2. rádu je skalár: $$A:B = A_{ij}B_{ij}$$.

Stopa tenzora napätia určuje stredné napätie $$\sigma_m = \tfrac{1}{3}\,\mathrm{tr}(\boldsymbol{\sigma})$$. Dvojité zúženie sa používa pri výpočte energie, napríklad hustota deformačnej energie lineárne pružného materiálu je $$w = \tfrac{1}{2}\,\boldsymbol{\sigma}:\boldsymbol{\varepsilon}$$.

## Stredné napätie a deviátor

Každý tenzor napätia možno rozložiť na dve časti:

$$
\boldsymbol{\sigma} = \sigma_m\,\mathbf{I} + \mathbf{s}, \qquad \sigma_m = \tfrac{1}{3}\,\mathrm{tr}(\boldsymbol{\sigma})
$$

- **Stredné napätie** $$\sigma_m$$ pôsobí vo všetkých smeroch rovnako. V izotropnom materiáli pružne mení objem, nie tvar. Záporná hodnota znamená všestranný tlak.
- **Deviátor napätia** $$\mathbf{s}$$ je zvyšok po odčítaní stredného napätia od diagonálnych prvkov. Jeho stopa je nulová a v izotropnom materiáli mení tvar, nie objem.

Pre tenzor napätia, ktorý sa používa aj v riešenom príklade nižšie, je $$\sigma_m = (90+60+30)/3 = 60\ \text{MPa}$$ a

$$
\begin{pmatrix}
90 & 30 & 0 \\
30 & 60 & 0 \\
0 & 0 & 30
\end{pmatrix}
=
\begin{pmatrix}
60 & 0 & 0 \\
0 & 60 & 0 \\
0 & 0 & 60
\end{pmatrix}
+
\begin{pmatrix}
30 & 30 & 0 \\
30 & 0 & 0 \\
0 & 0 & -30
\end{pmatrix}\ \text{MPa}
$$

### Ekvivalentné napätie

Plastická deformácia kovov závisí najmä od deviátora. Podľa von Misesovej podmienky sa materiál začne plasticky deformovať, keď ekvivalentné napätie

$$
\sigma_{eq} = \sqrt{\tfrac{3}{2}\,\mathbf{s}:\mathbf{s}}
$$

dosiahne medzu klzu pri jednoosovom ťahu. V uvedenom príklade je

$$
\sigma_{eq} = \sqrt{\tfrac{3}{2}\left(30^2 + 0^2 + 30^2 + 2\cdot30^2\right)} = \sqrt{5400} \approx 73{,}5\ \text{MPa}
$$

Samotný všestranný tlak má nulový deviátor, preto podľa tejto podmienky plastickú deformáciu nevyvolá.

### Stredné napätie a deviátor v Pythone

Stopu počíta `np.trace` a jednotkovú maticu vytvorí `np.eye(3)`. Operátor `*` násobí polia po prvkoch, preto `np.sum(s * s)` je dvojité zúženie $$\mathbf{s}:\mathbf{s}$$. V okne je tenzor napätia z predchádzajúceho príkladu.

{% capture python_code %}
import numpy as np

# Tenzor napätia v MPa, hodnoty sa dajú zmeniť (matica musí zostať symetrická)
sigma = np.array([[90, 30, 0],
                  [30, 60, 0],
                  [0, 0, 30]])

# Stredné napätie je tretina stopy, deviátor je zvyšok
sigma_m = np.trace(sigma) / 3
s = sigma - sigma_m * np.eye(3)

# Ekvivalentné napätie podľa von Misesa, np.sum(s * s) je dvojité zúženie s : s
sigma_eq = np.sqrt(3 / 2 * np.sum(s * s))

print("Stredné napätie =", round(sigma_m, 1), "MPa")
print("Deviátor (MPa) =")
print(np.round(s, 1))
print("Ekvivalentné napätie =", round(sigma_eq, 1), "MPa")
{% endcapture %}
{% include python-window.html id="python-deviator" title="stredné napätie, deviátor a ekvivalentné napätie" matrices="sigma" matrix_limit="1000" symmetric="true" visual="/assets/interactive/tensor-mean-deviator-3d.html" rows="19" code=python_code %}

[↗ Stredné napätie a deviátor — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/tensor-mean-deviator-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Tenzory pri simulácii tvárnenia

Pri simulácii tvárnenia kovov opisujú tenzory stav materiálu v každom bode:

- **Tenzor napätia** $$\boldsymbol{\sigma}$$ opisuje vnútorné sily pripadajúce na jednotku plochy.
- **Tenzor deformácie** $$\boldsymbol{\varepsilon}$$ opisuje zmenu dĺžok a uhlov.
- **Tenzor tuhosti** $$\mathbb{C}$$ spája napätie s pružnou deformáciou. Ide o zovšeobecnený Hookov zákon $$\sigma_{ij} = C_{ijkl}\,\varepsilon_{kl}$$.
- **Deformačný gradient** $$\mathbf{F}$$ opisuje, ako sa malý úsek materiálu natiahne a otočí: $$\mathrm{d}\mathbf{x} = \mathbf{F}\,\mathrm{d}\mathbf{X}$$.

## Deformačný gradient pri ubíjaní

Deformačný gradient $$\mathbf{F}$$ priraďuje malému úseku materiálu pred deformáciou $$\mathrm{d}\mathbf{X}$$ ten istý úsek po deformácii $$\mathrm{d}\mathbf{x}$$:

$$
\mathrm{d}\mathbf{x} = \mathbf{F}\,\mathrm{d}\mathbf{X}
$$

Symbol $$\mathbf{F}$$ tu neoznačuje silu, ale tenzor 2. rádu.

Pri ubíjaní valca v smere osi z sa zmenší výška a zväčší priemer. Ak sa valec deformuje rovnomerne, bez trenia a bez vydutia, platí

$$
\mathbf{F} =
\begin{pmatrix}
\lambda_r & 0 & 0 \\
0 & \lambda_r & 0 \\
0 & 0 & \lambda_z
\end{pmatrix},
\qquad
\lambda_r = \frac{d}{d_0}, \qquad \lambda_z = \frac{h}{h_0}
$$

### Zachovanie objemu

Determinant deformačného gradientu udáva pomer konečného a pôvodného objemu. Pri plastickej deformácii kovov sa objem takmer nemení, preto

$$
\det\mathbf{F} = \lambda_r^2\,\lambda_z = 1 \quad\Rightarrow\quad \lambda_r = \frac{1}{\sqrt{\lambda_z}}
$$

Príklad: valec s výškou $$h_0 = 40\ \text{mm}$$ a priemerom $$d_0 = 30\ \text{mm}$$ sa ubije na výšku $$h = 20\ \text{mm}$$. Potom

$$
\lambda_z = \frac{20}{40} = 0{,}5, \qquad \lambda_r = \frac{1}{\sqrt{0{,}5}} \approx 1{,}414, \qquad d = 1{,}414\cdot30 \approx 42{,}4\ \text{mm}
$$

V tvárnení sa často používa logaritmická deformácia, teda prirodzený logaritmus pomeru dĺžok. Pri stálom objeme je súčet jej troch hlavných hodnôt nulový:

$$
\ln\lambda_z + 2\ln\lambda_r \approx -0{,}693 + 2\cdot0{,}347 \approx 0
$$

### Deformácia a otočenie

Deformačný gradient zahŕňa aj otočenie telesa. Ak sa teleso iba otočí, $$\mathbf{F}$$ je rotačná matica a materiál sa nedeformuje. Vplyv otočenia odstráni súčin $$\mathbf{F}^T\mathbf{F}$$, ktorý sa pri samotnom otočení rovná jednotkovej matici.

### Deformačný gradient v Pythone

Funkcia `np.diag` zostaví diagonálnu maticu a `np.log` je prirodzený logaritmus. V okne je príklad valca ubitého zo 40 mm na 20 mm. Vizualizácia zobrazí maticu `F`, preto sa dá do programu zapísať aj iný deformačný gradient, napríklad so šmykom alebo otočením.

{% capture python_code %}
import numpy as np

# Pôvodné rozmery valca a výška po ubití v mm, hodnoty sa dajú zmeniť
h0 = 40
d0 = 30
h = 20

# Pomery dĺžok, priemer vyplýva zo stáleho objemu
lam_z = h / h0
lam_r = 1 / np.sqrt(lam_z)
F = np.diag([lam_r, lam_r, lam_z])

print("F =")
print(np.round(F, 3))
print("Konečný priemer =", round(lam_r * d0, 1), "mm")
print("det F =", round(np.linalg.det(F), 3))

# Súčin F^T F odstráni vplyv otočenia, z neho sú hlavné pomery dĺžok
# (pri ubíjaní lam_z a dvakrát lam_r)
C = F.T @ F
pomery = np.sqrt(np.linalg.eigvalsh(C))
logaritmicke = np.log(pomery)

print("Hlavné pomery dĺžok =", np.round(pomery, 3))
print("Logaritmické deformácie =", np.round(logaritmicke, 3))
print("Je ich súčet nulový?", np.isclose(np.sum(logaritmicke), 0))
{% endcapture %}
{% include python-window.html id="python-gradient" title="deformačný gradient pri ubíjaní" matrices="F" visual="/assets/interactive/tensor-deformation-gradient-3d.html" rows="27" code=python_code %}

[↗ Deformačný gradient — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/tensor-deformation-gradient-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Riešený príklad: napätie na šikmej rovine

V bode telesa je daný tenzor napätia

$$
\boldsymbol{\sigma} =
\begin{pmatrix}
90 & 30 & 0 \\
30 & 60 & 0 \\
0 & 0 & 30
\end{pmatrix}\ \text{MPa}
$$

Úlohou je určiť normálové a šmykové napätie na rovine, v ktorej ležia vektory $$\mathbf{a}=(1,0,1)$$ a $$\mathbf{b}=(0,2,1)$$, a porovnať ich s hlavnými napätiami.

### Krok 1: jednotková normála

Normála tejto roviny je vypočítaná v kapitole Vektory:

$$
\mathbf{n}=\mathbf{a}\times\mathbf{b}=(-2,-1,2), \qquad |\mathbf{n}|=\sqrt{4+1+4}=3
$$

$$
\hat{\mathbf{n}}=\tfrac{1}{3}(-2,-1,2)
$$

### Krok 2: vektor napätia

$$
\mathbf{t} = \boldsymbol{\sigma}\,\hat{\mathbf{n}} =
\frac{1}{3}
\begin{pmatrix}
90\cdot(-2) + 30\cdot(-1) + 0\cdot2 \\
30\cdot(-2) + 60\cdot(-1) + 0\cdot2 \\
0\cdot(-2) + 0\cdot(-1) + 30\cdot2
\end{pmatrix}
=
\begin{pmatrix} -70 \\ -40 \\ 20 \end{pmatrix}\ \text{MPa}
$$

### Krok 3: normálové napätie

$$
\sigma_n = \mathbf{t}\cdot\hat{\mathbf{n}} = \frac{(-70)(-2) + (-40)(-1) + 20\cdot2}{3} = \frac{220}{3} \approx 73{,}3\ \text{MPa}
$$

### Krok 4: šmykové napätie

$$
|\mathbf{t}|^2 = 70^2 + 40^2 + 20^2 = 6900\ \text{MPa}^2
$$

$$
\tau = \sqrt{|\mathbf{t}|^2 - \sigma_n^2} = \sqrt{6900 - \left(\tfrac{220}{3}\right)^2} \approx 39{,}0\ \text{MPa}
$$

### Krok 5: hlavné napätia

Os z je hlavný smer, lebo na rovine kolmej na ňu nepôsobí šmyk. Jedno hlavné napätie je preto 30 MPa. Ostatné dve sú vlastné čísla zvyšnej časti matice:

$$
\frac{90+60}{2} \pm \sqrt{\left(\frac{90-60}{2}\right)^2 + 30^2} = 75 \pm \sqrt{1125}
$$

Po zoradení

$$
\sigma_1 \approx 108{,}5\ \text{MPa}, \qquad \sigma_2 \approx 41{,}5\ \text{MPa}, \qquad \sigma_3 = 30\ \text{MPa}
$$

Hlavné smery v rovine xy sú otočené okolo osi z o uhol $$\varphi$$:

$$
\tan 2\varphi = \frac{2\cdot30}{90-60} = 2 \quad\Rightarrow\quad \varphi \approx 31{,}7^\circ
$$

Najväčšie šmykové napätie v bode je

$$
\tau_{\max} = \frac{108{,}5 - 30}{2} \approx 39{,}3\ \text{MPa}
$$

### Interpretácia

Normálové napätie je kladné, na rovinu teda pôsobí ťah. Šmykové napätie nie je nulové, preto táto rovina nie je hlavnou rovinou. Hodnota 39,0 MPa je blízka najväčšiemu šmykovému napätiu 39,3 MPa, rovina teda patrí medzi najviac šmykovo namáhané.

## Typické chyby

- stotožňovanie tenzora s maticou jeho zložiek,
- použitie normály, ktorá nie je jednotková, vo vzťahu $$\mathbf{t} = \boldsymbol{\sigma}\,\hat{\mathbf{n}}$$,
- zámena vektora napätia $$\mathbf{t}$$ s normálovým napätím $$\sigma_n$$,
- zámena sčítacieho a voľného indexu.

## Zhrnutie

1. Rád tenzora je počet indexov potrebných na označenie jeho zložky.
2. Matica obsahuje zložky tenzora v konkrétnej súradnicovej sústave.
3. Tenzor napätia je symetrický a má šesť nezávislých zložiek.
4. Napätie na rovine s jednotkovou normálou určuje vzťah $$\mathbf{t} = \boldsymbol{\sigma}\,\hat{\mathbf{n}}$$.
5. Cez opakovaný index sa podľa Einsteinovej konvencie sčítava.
6. Hlavné napätia sú vlastné čísla tenzora napätia. Na hlavných rovinách je šmykové napätie nulové.
7. Najväčšie šmykové napätie je $$\tau_{\max} = (\sigma_1 - \sigma_3)/2$$.
8. Deformačný gradient opisuje deformáciu aj otočenie. Pri stálom objeme je jeho determinant rovný 1.
9. Stredné napätie súvisí so zmenou objemu, deviátor so zmenou tvaru. Ekvivalentné napätie podľa von Misesa závisí iba od deviátora.

## Python na precvičovanie

Prázdne okno slúži na vlastné výpočty a na úlohy z nasledujúcej časti. Knižnica NumPy sa načíta príkazom `import numpy as np`.

{% include python-window.html id="python-practice" title="okno na precvičovanie" reset="Vymazať" rows="14" code="" %}

## Úlohy na precvičenie

Pri každej úlohe je vhodné najprv vypočítať výsledok na papieri a až potom otvoriť riešenie. Tlačidlo „Vlož Python“ pripraví v okne na precvičovanie zadanie úlohy, po zaškrtnutí „Hotové riešenie“ celý program. V časti „Testuj“ sa dajú výsledky skontrolovať.

### Úloha 1: napätie na rovine

Určiť vektor napätia, normálové a šmykové napätie na rovine s normálou $$\mathbf{n}=(1,2,2)$$, ak

$$
\boldsymbol{\sigma} =
\begin{pmatrix}
60 & 30 & 0 \\
30 & 0 & 0 \\
0 & 0 & 30
\end{pmatrix}\ \text{MPa}
$$

{% capture python_code %}
import numpy as np

# Úloha 1: napätie na rovine
sigma = np.array([[60, 30, 0],
                  [30, 0, 0],
                  [0, 0, 30]])
n = np.array([1, 2, 2])

# Jednotková normála


# Vektor napätia, normálové a šmykové napätie


# Výsledok sa vypíše príkazom print, napríklad:
print("n =", n)
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 1: napätie na rovine
sigma = np.array([[60, 30, 0],
                  [30, 0, 0],
                  [0, 0, 30]])
n = np.array([1, 2, 2])

# Jednotková normála
e = n / np.linalg.norm(n)

# Vektor napätia, normálové a šmykové napätie
t = sigma @ e
sigma_n = np.dot(t, e)
tau = np.sqrt(np.dot(t, t) - sigma_n**2)

print("t =", np.round(t, 2))
print("sigma_n =", round(sigma_n, 2))
print("tau =", round(tau, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Normála nie je jednotková. Jej veľkosť je $$\sqrt{1+4+4}=3$$, preto $$\hat{\mathbf{n}}=\tfrac{1}{3}(1,2,2)$$.

$$
\mathbf{t} = \boldsymbol{\sigma}\,\hat{\mathbf{n}} = \tfrac{1}{3}(120,\ 30,\ 60) = (40,\ 10,\ 20)\ \text{MPa}
$$

$$
\sigma_n = \mathbf{t}\cdot\hat{\mathbf{n}} = \frac{40\cdot1 + 10\cdot2 + 20\cdot2}{3} = \frac{100}{3} \approx 33{,}3\ \text{MPa}
$$

$$
\tau = \sqrt{40^2 + 10^2 + 20^2 - \left(\tfrac{100}{3}\right)^2} \approx 31{,}4\ \text{MPa}
$$

</details>
{% include exercise-tools.html task="1" code=python_code solution=python_solution answers="Vektor napätia t (MPa) | 40, 10, 20; Normálové napätie (MPa) | 100/3; Šmykové napätie (MPa) | 31.4466" %}
</div>

### Úloha 2: hlavné napätia

Určiť hlavné napätia, uhol otočenia hlavných smerov v rovine xy a najväčšie šmykové napätie pre tenzor

$$
\boldsymbol{\sigma} =
\begin{pmatrix}
70 & 40 & 0 \\
40 & 10 & 0 \\
0 & 0 & -20
\end{pmatrix}\ \text{MPa}
$$

Výsledok možno overiť vo [vizualizácii hlavných napätí]({{ '/assets/interactive/tensor-principal-stresses-3d.html' | relative_url }}){:target="_blank" rel="noopener"} po prepísaní zložiek a otočení kocky do hlavných smerov.

{% capture python_code %}
import numpy as np

# Úloha 2: hlavné napätia
sigma = np.array([[70, 40, 0],
                  [40, 10, 0],
                  [0, 0, -20]])

# Hlavné napätia zoradené od najväčšieho


# Uhol otočenia hlavných smerov v rovine xy v stupňoch


# Najväčšie šmykové napätie
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 2: hlavné napätia
sigma = np.array([[70, 40, 0],
                  [40, 10, 0],
                  [0, 0, -20]])

# Hlavné napätia, funkcia eigh ich zoradí od najmenšieho
napatia, smery = np.linalg.eigh(sigma)
s3, s2, s1 = napatia

# Uhol otočenia hlavných smerov zo vzťahu pre tan 2 phi
phi = np.degrees(np.arctan2(2 * sigma[0, 1], sigma[0, 0] - sigma[1, 1])) / 2

# Najväčšie šmykové napätie
tau_max = (s1 - s3) / 2

print("sigma_1 =", round(s1, 2))
print("sigma_2 =", round(s2, 2))
print("sigma_3 =", round(s3, 2))
print("phi =", round(phi, 2))
print("tau_max =", round(tau_max, 2))
print("Kontrola, stopa a súčet hlavných napätí:", np.trace(sigma), round(s1 + s2 + s3, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Os z je hlavný smer s hlavným napätím −20 MPa. Pre rovinu xy platí

$$
\frac{70+10}{2} \pm \sqrt{\left(\frac{70-10}{2}\right)^2 + 40^2} = 40 \pm 50
$$

Po zoradení je $$\sigma_1 = 90\ \text{MPa}$$, $$\sigma_2 = -10\ \text{MPa}$$ a $$\sigma_3 = -20\ \text{MPa}$$. Kontrola: súčet hlavných napätí 60 MPa sa rovná stope tenzora $$70+10-20$$.

$$
\tan 2\varphi = \frac{2\cdot40}{70-10} = \frac{4}{3} \quad\Rightarrow\quad \varphi \approx 26{,}6^\circ
$$

$$
\tau_{\max} = \frac{90-(-20)}{2} = 55\ \text{MPa}
$$

</details>
{% include exercise-tools.html task="2" code=python_code solution=python_solution answers="Hlavné napätie σ₁ (MPa) | 90; Hlavné napätie σ₂ (MPa) | -10; Hlavné napätie σ₃ (MPa) | -20; Uhol otočenia φ (stupne) | 26.5651; Najväčšie šmykové napätie (MPa) | 55" %}
</div>

### Úloha 3: najväčší šmyk pri jednoosovom tlaku

Valec sa stláča v smere osi z napätím $$\sigma_{zz} = -100\ \text{MPa}$$, ostatné zložky sú nulové. Vo [vizualizácii napätia na rovine]({{ '/assets/interactive/tensor-traction-3d.html' | relative_url }}){:target="_blank" rel="noopener"} zadať tento tenzor a zmenou sklonu normály nájsť rovinu s najväčším šmykovým napätím. Výsledok potvrdiť výpočtom.

{% capture python_code %}
import numpy as np

# Úloha 3: najväčší šmyk pri jednoosovom tlaku
sigma = np.array([[0, 0, 0],
                  [0, 0, 0],
                  [0, 0, -100]])

# Pre rôzne uhly medzi normálou a osou z vypočítať šmykové napätie
# a nájsť uhol, pri ktorom je najväčšie
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 3: najväčší šmyk pri jednoosovom tlaku
sigma = np.array([[0, 0, 0],
                  [0, 0, 0],
                  [0, 0, -100]])

# Normála zviera s osou z uhol 0 až 90 stupňov, hľadá sa najväčšie tau
tau_max = 0
for uhol in range(0, 91):
    f = np.radians(uhol)
    e = np.array([np.sin(f), 0, np.cos(f)])
    t = sigma @ e
    sigma_n = np.dot(t, e)
    tau = np.linalg.norm(t - sigma_n * e)
    if tau > tau_max:
        tau_max = tau
        najlepsi_uhol = uhol
        napatie = sigma_n

print("Uhol =", najlepsi_uhol)
print("tau_max =", round(tau_max, 2))
print("sigma_n =", round(napatie, 2))

# Rovnaký výsledok dajú hlavné napätia
hlavne = np.linalg.eigvalsh(sigma)
print("Kontrola zo vzťahu:", (hlavne[2] - hlavne[0]) / 2)
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Najväčšie šmykové napätie je na rovinách, ktorých normála zviera s osou z uhol 45°. Vo vizualizácii tomu zodpovedá sklon 45° alebo −45°, smer v rovine xy môže byť ľubovoľný.

Hlavné napätia sú $$\sigma_1 = \sigma_2 = 0$$ a $$\sigma_3 = -100\ \text{MPa}$$, preto

$$
\tau_{\max} = \frac{0-(-100)}{2} = 50\ \text{MPa}
$$

Na týchto rovinách pôsobí aj normálové napätie $$\sigma_n = -50\ \text{MPa}$$. Rovina s najväčším šmykom teda nemusí byť bez normálového napätia.

</details>
{% include exercise-tools.html task="3" code=python_code solution=python_solution answers="Uhol medzi normálou a osou z (stupne) | 45; Najväčšie šmykové napätie (MPa) | 50; Normálové napätie na tejto rovine (MPa) | -50" %}
</div>

### Úloha 4: ubíjanie valca

Valec s výškou $$h_0 = 50\ \text{mm}$$ a priemerom $$d_0 = 40\ \text{mm}$$ sa rovnomerne ubije na výšku $$h = 32\ \text{mm}$$. Objem sa nemení. Určiť deformačný gradient, konečný priemer a logaritmickú deformáciu v osovom a radiálnom smere.

{% capture python_code %}
import numpy as np

# Úloha 4: ubíjanie valca
h0 = 50
d0 = 40
h = 32

# Pomery dĺžok a deformačný gradient, objem sa nemení


# Konečný priemer


# Logaritmická deformácia v osovom a radiálnom smere
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 4: ubíjanie valca
h0 = 50
d0 = 40
h = 32

# Pomery dĺžok a deformačný gradient, objem sa nemení
lam_z = h / h0
lam_r = 1 / np.sqrt(lam_z)
F = np.diag([lam_r, lam_r, lam_z])

print("F =")
print(np.round(F, 2))
print("Konečný priemer =", round(lam_r * d0, 2))
print("Osová deformácia =", round(np.log(lam_z), 3))
print("Radiálna deformácia =", round(np.log(lam_r), 3))
print("Kontrola objemu, det F:", round(np.linalg.det(F), 3))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

$$
\lambda_z = \frac{32}{50} = 0{,}64, \qquad \lambda_r = \frac{1}{\sqrt{0{,}64}} = 1{,}25, \qquad d = 1{,}25\cdot40 = 50\ \text{mm}
$$

$$
\mathbf{F} =
\begin{pmatrix}
1{,}25 & 0 & 0 \\
0 & 1{,}25 & 0 \\
0 & 0 & 0{,}64
\end{pmatrix},
\qquad
\det\mathbf{F} = 1{,}25^2\cdot0{,}64 = 1
$$

$$
\ln\lambda_z \approx -0{,}446, \qquad \ln\lambda_r \approx 0{,}223
$$

Kontrola: $$-0{,}446 + 2\cdot0{,}223 = 0$$.

</details>
{% include exercise-tools.html task="4" code=python_code solution=python_solution answers="Deformačný gradient F | 1.25, 0, 0, 0, 1.25, 0, 0, 0, 0.64; Konečný priemer (mm) | 50; Logaritmická deformácia v osovom smere | -0.4463; Logaritmická deformácia v radiálnom smere | 0.2231" %}
</div>

### Úloha 5: začiatok plastickej deformácie

Materiál s medzou klzu 320 MPa je v zápustke stláčaný v smere osi z napätím −400 MPa. Steny zápustky vyvolávajú v smeroch x a y napätie −100 MPa. Šmykové napätia sú nulové.

1. Určiť stredné napätie, deviátor a ekvivalentné napätie. Začne sa materiál plasticky deformovať?
2. Pri akom napätí v smeroch x a y by sa plastická deformácia začala?
3. Ako sa zmení ekvivalentné napätie, ak bude vo všetkých troch smeroch −400 MPa?

{% capture python_code %}
import numpy as np

# Úloha 5: začiatok plastickej deformácie
sigma = np.diag([-100, -100, -400])
medza_klzu = 320

# 1. Stredné napätie, deviátor a ekvivalentné napätie


# 2. Napätie v smeroch x a y, pri ktorom sa začne plastická deformácia


# 3. Ekvivalentné napätie pri −400 MPa vo všetkých smeroch
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 5: začiatok plastickej deformácie
sigma = np.diag([-100, -100, -400])
medza_klzu = 320

def ekvivalentne(sigma):
    s = sigma - np.trace(sigma) / 3 * np.eye(3)
    return np.sqrt(3 / 2 * np.sum(s * s))

# 1. Stredné napätie, deviátor a ekvivalentné napätie
sigma_m = np.trace(sigma) / 3
s = sigma - sigma_m * np.eye(3)
sigma_eq = ekvivalentne(sigma)

# 2. Z podmienky |sigma_z - sigma_r| = medza klzu, menší bočný tlak
sigma_r = sigma[2, 2] + medza_klzu

print("sigma_m =", round(sigma_m, 2))
print("Deviátor =")
print(np.round(s, 2))
print("sigma_eq =", round(sigma_eq, 2))
print("sigma_r =", sigma_r)

# 3. Všestranný tlak
print("Pri všestrannom tlaku =", round(ekvivalentne(np.diag([-400, -400, -400])), 2))

print("Kontrola, začne sa plastická deformácia:", sigma_eq >= medza_klzu)
print("Kontrola časti 2:", round(ekvivalentne(np.diag([sigma_r, sigma_r, -400])), 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Stredné napätie je $$\sigma_m = (-100-100-400)/3 = -200\ \text{MPa}$$. Deviátor má na diagonále hodnoty 100, 100 a −200 MPa, ostatné zložky sú nulové.

$$
\sigma_{eq} = \sqrt{\tfrac{3}{2}\left(100^2 + 100^2 + 200^2\right)} = 300\ \text{MPa}
$$

Ekvivalentné napätie je menšie ako medza klzu, materiál sa plasticky nedeformuje, hoci osové napätie má väčšiu veľkosť ako medza klzu.

**2.** Ak je v smeroch x a y rovnaké napätie $$\sigma_r$$, vzťah sa zjednoduší na $$\sigma_{eq} = \lvert\sigma_z - \sigma_r\rvert$$. Z podmienky

$$
\lvert-400 - \sigma_r\rvert = 320
$$

vyplýva $$\sigma_r = -80\ \text{MPa}$$. Druhé riešenie $$\sigma_r = -720\ \text{MPa}$$ zodpovedá bočnému tlaku väčšiemu ako osový.

**3.** Deviátor je nulový, preto $$\sigma_{eq} = 0$$. Podľa von Misesovej podmienky sa materiál plasticky nedeformuje.

Výsledky možno overiť vo [vizualizácii deviátora]({{ '/assets/interactive/tensor-mean-deviator-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

</details>
{% include exercise-tools.html task="5" code=python_code solution=python_solution answers="Stredné napätie (MPa) | -200; Deviátor (MPa) | 100, 0, 0, 0, 100, 0, 0, 0, -200; Ekvivalentné napätie (MPa) | 300; Bočné napätie na začiatku plastickej deformácie, menší tlak (MPa) | -80; Ekvivalentné napätie pri všestrannom tlaku (MPa) | 0" %}
</div>
