---
title: Základy algebry
slug: algebra
order: 4
appendix: true
summary: >-
  Stručné opakovanie počtových pravidiel, mocnín, lineárnych rovníc a funkcií,
  ktoré sa používajú v ostatných kapitolách.
mathjax: true
sections:
  - id: skaláre-a-premenné
    title: Skaláre a premenné
  - id: základné-počtové-operácie
    title: Základné počtové operácie
  - id: mocniny-a-odmocniny
    title: Mocniny a odmocniny
  - id: lineárne-rovnice
    title: Lineárne rovnice
  - id: funkcie
    title: Funkcie
---
Príloha stručne opakuje algebru potrebnú v ostatných kapitolách: prácu s číslami, pravidlá ich spájania a výpočet neznámej. Ak je toto učivo známe, možno ju preskočiť.

## Skaláre a premenné

**Skalár** je veličina určená jediným číslom, teda veľkosťou bez smeru. Príkladom je teplota, hmotnosť alebo súčiniteľ trenia. Skaláre sa zvyčajne označujú kurzívou:

$$
a = 5, \qquad T = 293\ \text{K}, \qquad \mu = 0{,}15
$$

**Premenná** je symbol, ktorý zastupuje neznámu alebo meniacu sa hodnotu, napríklad rýchlosť lisovníka $$v$$ pri simulácii tvárnenia.

## Základné počtové operácie

Pri úprave vzorcov sa používajú tieto vlastnosti sčítania a násobenia:

| Vlastnosť | Zápis |
|---|---|
| komutatívnosť | $$a + b = b + a$$, $$ab = ba$$ |
| asociatívnosť | $$(a+b)+c = a+(b+c)$$, $$(ab)c = a(bc)$$ |
| distributívnosť | $$a(b+c) = ab + ac$$ |
| neutrálny prvok | $$a + 0 = a$$, $$a \cdot 1 = a$$ |
| inverzný prvok | $$a + (-a) = 0$$, $$a \cdot \tfrac{1}{a} = 1$$ pre $$a \ne 0$$ |

Pre násobenie matíc komutatívnosť vo všeobecnosti neplatí.

## Mocniny a odmocniny

Mocnina s prirodzeným exponentom vyjadruje opakované násobenie:

$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\text{-krát}}
$$

Pre $$a > 0$$ platia pravidlá

$$
a^m a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad
\left(a^m\right)^n = a^{mn}, \qquad a^{-n} = \frac{1}{a^n}
$$

Druhá odmocnina z nezáporného čísla $$a$$ je nezáporné číslo $$x$$, pre ktoré $$x^2 = a$$. Odmocniny možno zapísať ako mocniny:

$$
\sqrt{a} = a^{1/2}, \qquad \sqrt[n]{a} = a^{1/n}
$$

## Lineárne rovnice

Lineárnu rovnicu s jednou neznámou možno upraviť na tvar $$ax + b = 0$$ a vyriešiť osamostatnením neznámej:

$$
ax + b = 0 \quad \Longrightarrow \quad x = -\frac{b}{a}, \qquad a \ne 0
$$

Príklad:

$$
3x - 7 = 11 \quad\Rightarrow\quad 3x = 18 \quad\Rightarrow\quad x = 6
$$

Sústavy lineárnych rovníc s viacerými neznámymi sa prehľadne zapisujú a riešia pomocou matíc, ktorým sa venuje kapitola [Matice]({{ '/chapters/matice/' | relative_url }}).

## Funkcie

**Funkcia** $$f$$ priraďuje každému vstupu $$x$$ práve jeden výstup $$f(x)$$. V mechanike a pri modelovaní materiálov sa často používajú dva typy.

Lineárna funkcia, napríklad Hookov zákon $$\sigma = E\varepsilon$$:

$$
f(x) = kx
$$

Mocninová funkcia, napríklad krivka spevnenia $$\sigma = K\varepsilon^n$$:

$$
f(x) = x^n
$$

Lineárne zobrazenia v kapitole Matice sú tiež funkcie, ich vstupom aj výstupom sú však vektory.
