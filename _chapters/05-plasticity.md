---
title: Plasticita pri tvárnení
slug: plasticita
order: 4
summary: >-
  Kedy sa kov začne plasticky deformovať, ako sa pritom spevňuje a aké údaje
  o materiáli potrebuje simulácia tvárnenia.
mathjax: true
sections:
  - id: ciele-kapitoly
    title: Ciele kapitoly
  - id: pružná-a-plastická-deformácia
    title: Pružná a plastická deformácia
  - id: skutočné-napätie-a-logaritmická-deformácia
    title: Skutočné napätie a logaritmická deformácia
  - id: podmienka-plasticity
    title: Podmienka plasticity
  - id: plocha-plasticity
    title: Plocha plasticity
  - id: spevnenie-a-krivka-spevnenia
    title: Spevnenie a krivka spevnenia
  - id: zákon-tečenia
    title: Zákon tečenia
  - id: čo-z-toho-potrebuje-simulácia
    title: Čo z toho potrebuje simulácia
  - id: riešený-príklad-von-mises-a-tresca
    title: "Riešený príklad: von Mises a Tresca"
  - id: riešený-príklad-sila-pri-ubíjaní
    title: "Riešený príklad: sila pri ubíjaní"
  - id: typické-chyby
    title: Typické chyby
  - id: zhrnutie
    title: Zhrnutie
  - id: python-na-precvičovanie
    title: Python na precvičovanie
  - id: úlohy-na-precvičenie
    title: Úlohy na precvičenie
---
Tvárnenie mení tvar kovu plastickou deformáciou. Kapitola vysvetľuje, kedy sa plastická deformácia začne, ako sa pri nej materiál spevňuje a akú silu to vyžaduje. Nadväzuje na kapitolu [Tenzory]({{ '/chapters/tenzory/' | relative_url }}), najmä na [hlavné napätia]({{ '/chapters/tenzory/' | relative_url }}#hlavné-napätia) a [deviátor]({{ '/chapters/tenzory/' | relative_url }}#stredné-napätie-a-deviátor).

## Ciele kapitoly

Cieľom kapitoly je:

- rozlišovať pružnú a plastickú deformáciu,
- vedieť prepočítať zmluvné hodnoty na skutočné napätie a logaritmickú deformáciu,
- vedieť použiť podmienku plasticity podľa von Misesa a podľa Trescu,
- rozumieť ploche plasticity a jej zmene pri spevnení,
- vedieť čítať krivku spevnenia a odhadnúť z nej silu pri ubíjaní,
- vedieť, aké údaje o materiáli potrebuje simulácia tvárnenia.

## Pružná a plastická deformácia

Pri malom zaťažení sa kov deformuje **pružne**. Po odľahčení sa vráti do pôvodného tvaru a pri jednoosovom ťahu je napätie úmerné deformácii podľa Hookovho zákona

$$
\sigma = E\,\varepsilon
$$

kde $$E$$ je modul pružnosti v ťahu.

Keď napätie dosiahne **medzu klzu** $$\sigma_k$$, začne sa **plastická deformácia**, ktorá zostane aj po odľahčení. Celková deformácia má potom dve časti:

$$
\varepsilon = \varepsilon_e + \varepsilon_p
$$

- **Pružná časť** $$\varepsilon_e = \sigma/E$$ po odľahčení zanikne. Pri tvárnení plechov spôsobuje odpruženie výlisku.
- **Plastická časť** $$\varepsilon_p$$ zostane a určuje nový tvar.

Pri objemovom tvárnení je plastická deformácia oveľa väčšia ako pružná. Pri ručných odhadoch sa preto pružná časť zvyčajne zanedbáva.

## Skutočné napätie a logaritmická deformácia

Pri ťahovej skúške sa najčastejšie vyhodnocujú **zmluvné** hodnoty. Sila sa delí pôvodným prierezom a predĺženie pôvodnou dĺžkou:

$$
R = \frac{F}{S_0}, \qquad e = \frac{l - l_0}{l_0}
$$

Pri veľkých deformáciách tento opis nestačí, lebo prierez aj dĺžka sa počas deformácie výrazne menia. Používa sa preto **skutočné napätie** a **logaritmická deformácia**:

$$
\sigma = \frac{F}{S}, \qquad \varepsilon = \ln\frac{l}{l_0}
$$

Ak sa objem nemení a skúšobná tyč sa ešte nezačala zužovať v krčku, platia prepočty

$$
\sigma = R\,(1+e), \qquad \varepsilon = \ln(1+e)
$$

### Prečo logaritmická deformácia

Logaritmické deformácie po sebe nasledujúcich krokov možno sčítať, ak sa smer deformácie nemení. Pri ubíjaní z 40 mm na 30 mm a potom na 20 mm platí

$$
\ln\frac{30}{40} + \ln\frac{20}{30} = \ln\frac{20}{40} \approx -0{,}693
$$

Pomerné deformácie sa takto sčítať nedajú: $$-0{,}25 - 0{,}333 = -0{,}583$$, ale celková pomerná deformácia je $$-0{,}5$$.

## Podmienka plasticity

Medza klzu sa meria pri jednoosovom ťahu. V tvárnenom telese však pôsobí napätie vo viacerých smeroch naraz. **Podmienka plasticity** určuje, ako z celého tenzora napätia získať jedno číslo, ktoré možno porovnať s medzou klzu.

Podľa kapitoly Tenzory plastická deformácia kovov závisí najmä od deviátora. Stredné napätie preto v nasledujúcich dvoch podmienkach nevystupuje.

### Von Misesova podmienka

Plastická deformácia sa začne, keď ekvivalentné napätie dosiahne medzu klzu:

$$
\sigma_{eq} = \sqrt{\tfrac{3}{2}\,\mathbf{s}:\mathbf{s}} = \sigma_k
$$

Pomocou hlavných napätí má ekvivalentné napätie tvar

$$
\sigma_{eq} = \sqrt{\tfrac{1}{2}\left[(\sigma_1-\sigma_2)^2 + (\sigma_2-\sigma_3)^2 + (\sigma_3-\sigma_1)^2\right]}
$$

### Trescova podmienka

Podľa Trescu rozhoduje najväčšie šmykové napätie. Pri jednoosovom ťahu je na medzi klzu $$\tau_{\max} = \sigma_k/2$$, preto podmienka znie

$$
\sigma_1 - \sigma_3 = \sigma_k
$$

kde $$\sigma_1$$ je najväčšie a $$\sigma_3$$ najmenšie hlavné napätie.

### Porovnanie

Pri jednoosovom ťahu dávajú obe podmienky rovnaký výsledok. Najviac sa líšia pri čistom šmyku:

| Podmienka | Šmykové napätie na začiatku plastickej deformácie |
|---|---|
| von Mises | $$\sigma_k/\sqrt{3} \approx 0{,}577\,\sigma_k$$ |
| Tresca | $$\sigma_k/2 = 0{,}5\,\sigma_k$$ |

Rozdiel je približne 15 %. Trescova podmienka nikdy nepredpovedá začiatok plastickej deformácie neskôr ako von Misesova. Pre mnohé kovy sú výsledky skúšok bližšie k von Misesovej podmienke, ktorá sa v simuláciách používa častejšie.

## Plocha plasticity

Stav napätia možno znázorniť bodom v priestore, ktorého osi sú hlavné napätia $$\sigma_1, \sigma_2, \sigma_3$$. V tomto znázornení sa nezoraďujú podľa veľkosti, najväčšie môže byť ktorékoľvek z nich. Body, v ktorých je splnená podmienka plasticity, tvoria v tomto priestore **plochu plasticity**:

- bod vnútri plochy znamená pružný stav,
- bod na ploche znamená, že môže prebiehať plastická deformácia,
- bod mimo plochy nie je možný, kým sa materiál nespevní a plocha sa nezväčší.

Priamka $$\sigma_1=\sigma_2=\sigma_3$$ sa nazýva **hydrostatická os**. Posun po nej mení iba stredné napätie. Vzdialenosť bodu od osi určuje deviátor a rovná sa $$\sqrt{2/3}\,\sigma_{eq}$$.

- **Von Misesova plocha** je valec s osou v hydrostatickej osi a s polomerom $$\sqrt{2/3}\,\sigma_k$$.
- **Trescova plocha** je pravidelný šesťboký hranol vpísaný do tohto valca.

Obe plochy sú pozdĺž osi neobmedzené. Všestranný tlak teda podľa týchto podmienok nikdy nevyvolá plastickú deformáciu.

### Podmienka plasticity v Pythone

Funkcie `np.max` a `np.min` vyberú najväčšie a najmenšie hlavné napätie, preto ich v programe netreba zoraďovať. V okne sú hlavné napätia a medza klzu z riešeného príkladu nižšie. Vo vizualizácii sa ukáže, či bod leží vnútri plôch plasticity.

{% capture python_code %}
import numpy as np

# Hlavné napätia (−150 až 150) a medza klzu (50 až 150) v MPa sa dajú zmeniť
hlavne = np.array([108.54, 41.46, 30])
sigma_k = 75

# von Mises: ekvivalentné napätie z rozdielov hlavných napätí
s1, s2, s3 = hlavne
mises = np.sqrt(((s1 - s2)**2 + (s2 - s3)**2 + (s3 - s1)**2) / 2)

# Tresca: rozdiel najväčšieho a najmenšieho hlavného napätia
tresca = np.max(hlavne) - np.min(hlavne)

print("von Mises =", round(mises, 1), "MPa")
print("  Je stav pružný?", mises < sigma_k)
print("Tresca =", round(tresca, 1), "MPa")
print("  Je stav pružný?", tresca < sigma_k)
{% endcapture %}
{% include python-window.html id="python-yield" title="podmienka plasticity" vectors="hlavne" vector_limit="150" scalar="sigma_k:50:150" visual="/assets/interactive/plasticity-yield-surface-3d.html" rows="18" code=python_code %}

[↗ Plocha plasticity — otvoriť interaktívnu 3D vizualizáciu]({{ '/assets/interactive/plasticity-yield-surface-3d.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Spevnenie a krivka spevnenia

Pri plastickej deformácii za studena sa kov spevňuje a na ďalšiu deformáciu treba väčšie napätie. Medza klzu teda nie je stála, ale rastie s dosiahnutou plastickou deformáciou. Závislosť $$\sigma_k(\bar{\varepsilon})$$ sa nazýva **krivka spevnenia**.

### Ekvivalentná plastická deformácia

Podobne ako ekvivalentné napätie nahrádza tenzor napätia jedným číslom, **ekvivalentná plastická deformácia** $$\bar{\varepsilon}$$ vyjadruje jedným číslom, koľko plastickej deformácie materiál podstúpil. Jej prírastok je

$$
\mathrm{d}\bar{\varepsilon} = \sqrt{\tfrac{2}{3}\,\mathrm{d}\boldsymbol{\varepsilon}_p:\mathrm{d}\boldsymbol{\varepsilon}_p}
$$

Prírastky sa počas deformácie sčítavajú, preto $$\bar{\varepsilon}$$ nikdy neklesá. Ak sa valec najprv ubije a potom natiahne na pôvodnú výšku, tvar sa vráti, ale spevnenie zostane.

Pri rovnomernom jednoosovom ťahu alebo ubíjaní bez zmeny smeru platí jednoducho $$\bar{\varepsilon} = \lvert\varepsilon\rvert$$.

### Hollomonov vzťah

Krivka spevnenia sa často aproximuje mocninovým vzťahom

$$
\sigma_k = K\,\bar{\varepsilon}^{\,n}
$$

kde $$K$$ je konštanta materiálu v MPa a $$n$$ exponent spevnenia. Čím je $$n$$ väčšie, tým výraznejšie sa materiál spevňuje. Pri $$n=0$$ by sa nespevňoval vôbec.

Vzťah nie je vhodný pre veľmi malé deformácie, lebo pre $$\bar{\varepsilon}=0$$ dáva nulovú medzu klzu.

### Vplyv teploty a rýchlosti deformácie

S rastúcou teplotou medza klzu zvyčajne klesá. Pri tvárnení za tepla navyše prebieha odpevňovanie a výrazne sa prejaví rýchlosť deformácie: rýchlejšia deformácia vyžaduje väčšie napätie. Krivka spevnenia preto platí iba pre teplotu a rýchlosť deformácie, pri ktorých bola nameraná.

## Zákon tečenia

Podmienka plasticity hovorí, kedy sa plastická deformácia začne. **Zákon tečenia** hovorí, ktorým smerom bude prebiehať. Pre von Misesovu podmienku platí

$$
\mathrm{d}\boldsymbol{\varepsilon}_p = \mathrm{d}\lambda\;\mathbf{s}
$$

kde $$\mathrm{d}\lambda \ge 0$$ je skalár. Prírastok plastickej deformácie je teda úmerný deviátoru napätia. Vyplývajú z toho dva závery:

- Stopa deviátora je nulová, preto je nulová aj stopa prírastku plastickej deformácie a objem sa nemení.
- V smere, v ktorom je zložka deviátora záporná, sa materiál skracuje, a v smere s kladnou zložkou sa predlžuje.

Pri jednoosovom tlaku $$\sigma_z = -\sigma_k$$ má deviátor na diagonále hodnoty $$\sigma_k/3$$, $$\sigma_k/3$$ a $$-2\sigma_k/3$$. Skrátenie v osi z je preto dvakrát väčšie ako predĺženie v každom z priečnych smerov. To zodpovedá ubíjaniu valca so stálym objemom.

## Čo z toho potrebuje simulácia

Pri simulácii tvárnenia za studena treba pre izotropný materiál zadať najmä:

- **pružné konštanty**, teda modul pružnosti $$E$$ a Poissonovo číslo $$\nu$$,
- **krivku spevnenia** ako vzťah alebo tabuľku skutočného napätia a plastickej logaritmickej deformácie,
- **podmienku plasticity**, zvyčajne von Misesovu.

Pri tvárnení za tepla sa pridáva závislosť krivky od teploty a rýchlosti deformácie.

### Pozor na rozsah nameraných dát

Pri ťahovej skúške je deformácia rovnomerná iba po vznik krčka. Pri objemovom tvárnení bývajú deformácie oveľa väčšie, takže program musí krivku predĺžiť mimo nameraných hodnôt. Dva vzťahy, ktoré sa v meranom rozsahu takmer zhodujú, sa pri veľkej deformácii môžu výrazne líšiť. Pre veľké deformácie sú preto vhodnejšie údaje zo skúšky ubíjaním.

## Riešený príklad: von Mises a Tresca

Materiál má medzu klzu 75 MPa. V bode telesa pôsobí napätie z riešeného príkladu v kapitole Tenzory s hlavnými napätiami

$$
\sigma_1 \approx 108{,}5\ \text{MPa}, \qquad \sigma_2 \approx 41{,}5\ \text{MPa}, \qquad \sigma_3 = 30\ \text{MPa}
$$

Úlohou je zistiť, či sa materiál začne plasticky deformovať.

### Krok 1: von Mises

Rozdiely hlavných napätí vypočítané z nezaokrúhlených hodnôt majú veľkosť 67,08, 11,46 a 78,54 MPa. Potom

$$
\sigma_{eq} = \sqrt{\tfrac{1}{2}\left(67{,}08^2 + 11{,}46^2 + 78{,}54^2\right)} \approx 73{,}5\ \text{MPa}
$$

Hodnota je menšia ako 75 MPa, stav je teda pružný.

### Krok 2: Tresca

$$
\sigma_1 - \sigma_3 = 108{,}5 - 30 = 78{,}5\ \text{MPa}
$$

Hodnota je väčšia ako 75 MPa, podľa Trescu sa teda plastická deformácia začne ešte pred dosiahnutím tohto napätia.

### Interpretácia

Podmienky dávajú opačnú odpoveď, lebo bod leží medzi šesťbokým hranolom a valcom. Pri takýchto stavoch záleží na tom, ktorá podmienka sa zvolí. Trescova podmienka je opatrnejšia, ak treba plastickej deformácii zabrániť. Pri výpočte tvárniacej sily to však neplatí, lebo môže vyjsť menšia sila.

## Riešený príklad: sila pri ubíjaní

Valec s výškou $$h_0 = 40\ \text{mm}$$ a priemerom $$d_0 = 30\ \text{mm}$$ sa za studena ubije na výšku $$h = 20\ \text{mm}$$. Krivka spevnenia má konštanty $$K = 500\ \text{MPa}$$ a $$n = 0{,}2$$, ktoré sú zvolené iba na ilustráciu. Úlohou je určiť silu na konci ubíjania bez trenia.

### Krok 1: deformácia

$$
\bar{\varepsilon} = \left|\ln\frac{20}{40}\right| \approx 0{,}693
$$

### Krok 2: medza klzu po spevnení

$$
\sigma_k = 500\cdot0{,}693^{0{,}2} \approx 465\ \text{MPa}
$$

### Krok 3: konečný prierez

Objem sa nemení, preto sa pri polovičnej výške prierez zdvojnásobí:

$$
S = \frac{\pi d_0^2}{4}\cdot\frac{h_0}{h} = \frac{\pi\cdot30^2}{4}\cdot2 \approx 1414\ \text{mm}^2
$$

### Krok 4: sila

$$
F = \sigma_k\,S \approx 465\cdot1414 \approx 657\,000\ \text{N} = 657\ \text{kN}
$$

### Interpretácia

Sila rastie z dvoch dôvodov: materiál sa spevňuje a zväčšuje sa prierez. Skutočná sila je väčšia, lebo trenie medzi valcom a nástrojmi bráni rozširovaniu materiálu.

### Sila pri ubíjaní v Pythone

Mocnina sa v Pythone zapisuje `**`, preto má Hollomonov vzťah tvar `K * eps**n`. V okne je výpočet z tohto príkladu krok za krokom. Po zmene hodnôt sa dá rovnaký valec aj s krivkou spevnenia otvoriť vo vizualizácii.

{% capture python_code %}
import numpy as np

# Krivka spevnenia: K (200 až 800 MPa) a n (0 až 0.5)
K = 500
n = 0.2

# Valec v mm: h0 (20 až 60), d0 (20 až 40), výška h po ubití
h0 = 40
d0 = 30
h = 20

# 1. Deformácia, 2. medza klzu po spevnení
eps = abs(np.log(h / h0))
sigma_k = K * eps**n

# 3. Prierez pri stálom objeme, 4. sila v N
S = np.pi * d0**2 / 4 * h0 / h
F = sigma_k * S

print("Deformácia =", round(eps, 3))
print("Medza klzu =", round(sigma_k, 1), "MPa")
print("Prierez =", round(S), "mm2")
print("Sila =", round(F / 1000), "kN")
{% endcapture %}
{% include python-window.html id="python-upsetting" title="sila pri ubíjaní" scalar="K:200:800,n:0:0.5,h0:20:60,d0:20:40,h:6:60" visual="/assets/interactive/plasticity-hardening-force.html" rows="24" code=python_code %}

[↗ Krivka spevnenia a sila pri ubíjaní — otvoriť interaktívnu vizualizáciu]({{ '/assets/interactive/plasticity-hardening-force.html' | relative_url }}){:.interactive-cta target="_blank" rel="noopener"}

## Typické chyby

- použitie zmluvného napätia a pomernej deformácie namiesto skutočného napätia a logaritmickej deformácie,
- porovnanie najväčšieho hlavného napätia s medzou klzu namiesto ekvivalentného napätia,
- predpoklad, že medza klzu sa počas tvárnenia nemení,
- použitie krivky spevnenia pre inú teplotu alebo rýchlosť deformácie,
- výpočet sily s pôvodným prierezom namiesto okamžitého.

## Zhrnutie

1. Plastická deformácia zostane aj po odľahčení, pružná zanikne.
2. Pri veľkých deformáciách sa používa skutočné napätie a logaritmická deformácia.
3. Podľa von Misesa sa plastická deformácia začne pri $$\sigma_{eq} = \sigma_k$$, podľa Trescu pri $$\sigma_1 - \sigma_3 = \sigma_k$$.
4. V priestore hlavných napätí je von Misesova plocha plasticity valec a Trescova šesťboký hranol.
5. Stredné napätie v týchto podmienkach nemá vplyv na začiatok plastickej deformácie.
6. Krivka spevnenia opisuje rast medze klzu s ekvivalentnou plastickou deformáciou.
7. Prírastok plastickej deformácie má podľa von Misesovho modelu smer deviátora, preto sa objem nemení.

## Python na precvičovanie

Prázdne okno slúži na vlastné výpočty a na úlohy z nasledujúcej časti. Knižnica NumPy sa načíta príkazom `import numpy as np`.

{% include python-window.html id="python-practice" title="okno na precvičovanie" reset="Vymazať" rows="14" code="" %}

## Úlohy na precvičenie

Pri každej úlohe je vhodné najprv vypočítať výsledok na papieri a až potom otvoriť riešenie. Tlačidlo „Vlož Python“ pripraví v okne na precvičovanie zadanie úlohy, po zaškrtnutí „Hotové riešenie“ celý program. V časti „Testuj“ sa dajú výsledky skontrolovať.

### Úloha 1: skutočné napätie a deformácia

Tyč s priemerom 10 mm sa pri ťahovej skúške rovnomerne predĺži z 50 mm na 55 mm. Sila je pritom 20 kN. Určiť zmluvné napätie, skutočné napätie a logaritmickú deformáciu.

{% capture python_code %}
import numpy as np

# Úloha 1: skutočné napätie a deformácia
d0 = 10      # mm
l0 = 50      # mm
l = 55       # mm
F = 20000    # N

# Zmluvné napätie


# Skutočné napätie


# Logaritmická deformácia v percentách


# Výsledok sa vypíše príkazom print, napríklad:
print("F =", F, "N")
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 1: skutočné napätie a deformácia
d0 = 10      # mm
l0 = 50      # mm
l = 55       # mm
F = 20000    # N

# Zmluvné napätie: sila delená pôvodným prierezom
S0 = np.pi * d0**2 / 4
R = F / S0

# Skutočné napätie pri stálom objeme
e = (l - l0) / l0
sigma = R * (1 + e)

# Logaritmická deformácia
eps = np.log(l / l0)

print("R =", round(R, 1))
print("sigma =", round(sigma, 1))
print("eps v % =", round(100 * eps, 2))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Pôvodný prierez je $$S_0 = \pi\cdot10^2/4 \approx 78{,}5\ \text{mm}^2$$ a pomerné predĺženie $$e = 5/50 = 0{,}1$$.

$$
R = \frac{20\,000}{78{,}5} \approx 255\ \text{MPa}
$$

$$
\sigma = R\,(1+e) \approx 280\ \text{MPa}
$$

$$
\varepsilon = \ln 1{,}1 \approx 0{,}095
$$

Skutočné napätie je o 10 % väčšie, lebo prierez sa pri predĺžení zmenšil.

</details>
{% include exercise-tools.html task="1" code=python_code solution=python_solution answers="Zmluvné napätie (MPa) | 254.648; Skutočné napätie (MPa) | 280.113; Logaritmická deformácia (%) | 9.5310" %}
</div>

### Úloha 2: porovnanie podmienok plasticity

V bode telesa sú hlavné napätia 120, 30 a −30 MPa. Medza klzu je 140 MPa. Určiť, či je stav pružný podľa von Misesa a podľa Trescu.

Výsledok možno overiť vo [vizualizácii plochy plasticity]({{ '/assets/interactive/plasticity-yield-surface-3d.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 2: porovnanie podmienok plasticity
hlavne = np.array([120, 30, -30])
sigma_k = 140

# Ekvivalentné napätie podľa von Misesa


# Rozdiel najväčšieho a najmenšieho hlavného napätia podľa Trescu


# Porovnanie s medzou klzu
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 2: porovnanie podmienok plasticity
hlavne = np.array([120, 30, -30])
sigma_k = 140

# Ekvivalentné napätie podľa von Misesa
s1, s2, s3 = hlavne
mises = np.sqrt(((s1 - s2)**2 + (s2 - s3)**2 + (s3 - s1)**2) / 2)

# Rozdiel najväčšieho a najmenšieho hlavného napätia podľa Trescu
tresca = np.max(hlavne) - np.min(hlavne)

print("von Mises =", round(mises, 1))
print("Tresca =", tresca)

# Stav je pružný, ak je hodnota menšia ako medza klzu
print("Kontrola, pružný stav podľa von Misesa:", mises < sigma_k)
print("Kontrola, pružný stav podľa Trescu:", tresca < sigma_k)
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Podľa von Misesa

$$
\sigma_{eq} = \sqrt{\tfrac{1}{2}\left(90^2 + 60^2 + 150^2\right)} \approx 130{,}8\ \text{MPa} < 140\ \text{MPa}
$$

Stav je pružný. Podľa Trescu

$$
\sigma_1 - \sigma_3 = 120-(-30) = 150\ \text{MPa} > 140\ \text{MPa}
$$

Tento stav už nie je pružný. Vo vizualizácii leží bod vnútri valca, ale mimo šesťbokého hranola.

</details>
{% include exercise-tools.html task="2" code=python_code solution=python_solution answers="Ekvivalentné napätie podľa von Misesa (MPa) | 130.767; Rozdiel hlavných napätí podľa Trescu (MPa) | 150" %}
</div>

### Úloha 3: spevnenie

Materiál má krivku spevnenia $$\sigma_k = 600\,\bar{\varepsilon}^{\,0{,}25}$$ v MPa. Určiť medzu klzu pri deformácii 0,2 a 0,4. O koľko percent vzrastie?

{% capture python_code %}
import numpy as np

# Úloha 3: spevnenie
K = 600
n = 0.25

# Medza klzu pri deformácii 0,2 a 0,4


# Nárast v percentách
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 3: spevnenie
K = 600
n = 0.25

# Medza klzu pri deformácii 0,2 a 0,4
prva = K * 0.2**n
druha = K * 0.4**n

# Nárast v percentách
narast = (druha / prva - 1) * 100

print("sigma_k(0,2) =", round(prva, 1))
print("sigma_k(0,4) =", round(druha, 1))
print("Nárast v % =", round(narast, 1))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

$$
\sigma_k(0{,}2) = 600\cdot0{,}2^{0{,}25} \approx 401\ \text{MPa}
$$

$$
\sigma_k(0{,}4) = 600\cdot0{,}4^{0{,}25} \approx 477\ \text{MPa}
$$

Pomer je $$2^{0{,}25} \approx 1{,}19$$, medza klzu teda vzrastie približne o 19 %. Dvojnásobná deformácia neznamená dvojnásobné napätie, krivka spevnenia je čoraz plochejšia.

</details>
{% include exercise-tools.html task="3" code=python_code solution=python_solution answers="Medza klzu pri deformácii 0,2 (MPa) | 401.244; Medza klzu pri deformácii 0,4 (MPa) | 477.163; Nárast medze klzu (%) | 18.9207" %}
</div>

### Úloha 4: sila pri ubíjaní

Valec z materiálu z úlohy 3 má výšku 50 mm a priemer 40 mm. Určiť silu potrebnú na ubitie na výšku 32 mm bez trenia.

Výsledok možno overiť vo [vizualizácii sily pri ubíjaní]({{ '/assets/interactive/plasticity-hardening-force.html' | relative_url }}){:target="_blank" rel="noopener"}.

{% capture python_code %}
import numpy as np

# Úloha 4: sila pri ubíjaní
K = 600
n = 0.25
h0 = 50
d0 = 40
h = 32

# Deformácia a medza klzu po spevnení


# Konečný prierez


# Sila v kN
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 4: sila pri ubíjaní
K = 600
n = 0.25
h0 = 50
d0 = 40
h = 32

# Deformácia a medza klzu po spevnení
eps = abs(np.log(h / h0))
sigma_k = K * eps**n

# Konečný prierez pri stálom objeme
S = np.pi * d0**2 / 4 * h0 / h

# Sila z N na kN
F = sigma_k * S / 1000

print("Deformácia =", round(eps, 3))
print("Medza klzu =", round(sigma_k, 1))
print("Prierez =", round(S, 1))
print("Sila =", round(F, 1))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

Deformácia je $$\bar{\varepsilon} = \lvert\ln(32/50)\rvert \approx 0{,}446$$ a medza klzu

$$
\sigma_k = 600\cdot0{,}446^{0{,}25} \approx 490\ \text{MPa}
$$

Konečný priemer je 50 mm, ako vyšlo v úlohe 4 v kapitole Tenzory. Prierez je

$$
S = \frac{\pi\cdot50^2}{4} \approx 1963\ \text{mm}^2
$$

$$
F = \sigma_k\,S \approx 963\ \text{kN}
$$

</details>
{% include exercise-tools.html task="4" code=python_code solution=python_solution answers="Deformácia | 0.446287; Medza klzu (MPa) | 490.405; Prierez (mm²) | 1963.495; Sila (kN) | 962.908" %}
</div>

### Úloha 5: smer plastickej deformácie

V bode telesa sú hlavné napätia 150, 75 a 0 MPa a materiál sa plasticky deformuje podľa von Misesovho modelu.

1. Určiť deviátor a pomer prírastkov plastickej deformácie v hlavných smeroch.
2. Aká je medza klzu materiálu v tomto okamihu?

{% capture python_code %}
import numpy as np

# Úloha 5: smer plastickej deformácie
hlavne = np.array([150, 75, 0])

# 1. Deviátor a pomer prírastkov plastickej deformácie


# 2. Medza klzu v tomto okamihu
{% endcapture %}
{% capture python_solution %}
import numpy as np

# Úloha 5: smer plastickej deformácie
hlavne = np.array([150, 75, 0])

# 1. Deviátor, prírastky plastickej deformácie sú v rovnakom pomere
s = hlavne - np.mean(hlavne)
pomer = s / s[0]

# 2. Medza klzu sa rovná ekvivalentnému napätiu
sigma_k = np.sqrt(3 / 2 * np.sum(s * s))

print("Deviátor =", s)
print("Pomer =", pomer)
print("sigma_k =", round(sigma_k, 1))
{% endcapture %}
<div class="exercise" markdown="1">
<details markdown="1">
<summary>Riešenie</summary>

**1.** Stredné napätie je 75 MPa, preto má deviátor na diagonále hodnoty 75, 0 a −75 MPa. Prírastky plastickej deformácie sú v rovnakom pomere:

$$
\mathrm{d}\varepsilon_1 : \mathrm{d}\varepsilon_2 : \mathrm{d}\varepsilon_3 = 1 : 0 : (-1)
$$

V druhom smere sa materiál plasticky nedeformuje, hoci tam pôsobí napätie 75 MPa. Ide o **rovinnú deformáciu**.

**2.** Pri plastickej deformácii sa medza klzu rovná ekvivalentnému napätiu:

$$
\sigma_k = \sqrt{\tfrac{1}{2}\left(75^2 + 75^2 + 150^2\right)} \approx 129{,}9\ \text{MPa}
$$

</details>
{% include exercise-tools.html task="5" code=python_code solution=python_solution answers="Deviátor v hlavných smeroch (MPa) | 75, 0, -75; Pomer prírastkov plastickej deformácie (prvý je 1) | 1, 0, -1; Medza klzu (MPa) | 129.904" axes="1,2,3" %}
</div>
