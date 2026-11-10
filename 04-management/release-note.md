# CV4 F – Odporúčanie pre RC-7

**NO-GO pre RC-7.** ParaBank prijal zápornú sumu a posunul peniaze opačným smerom. Problém sa zopakoval s čerstvými účtami v projektovom behu. [DEF-PB-01](../defects/DEF-PB-01.md)

| Plánované | Vykonané | PASS | FAIL | BLOCKED | NOT RUN |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 8 | 3 | 2 | 1 | 0 | 5 |

Platný login a jeden kladný prevod prešli. Faktúra a ostatné plánované scenáre bez výsledku ostávajú otvorené pre RC-7. Po oprave treba najprv skúsiť rovnakú zápornú sumu. Potom zopakovať platný prevod a pridať iné neplatné vstupy. [Pôvodné výsledky](run-RC7-01/results.md) · [Revidovaný plán](selected-tests.md#e--karta-a-hotfix-v-prevode)

## 60-sekundový QA briefing

1. V simulácii RC-7 sa testovalo prihlásenie, platný prevod a prevod so zápornou sumou.
2. Z troch testov prešli dva. Pri zápornom prevode aplikácia potvrdila úspech, pripísala dolár na zdrojový účet a odpočítala ho z cieľového.
3. Päť plánovaných testov nemá v tomto behu výsledok, vrátane platby faktúry. Podobné správanie pri iných zápisoch zostáva otvorené.
4. Odporúčam NO-GO. Opravu treba potvrdiť na rovnakom vstupe a potom preveriť, že platné prevody a platby naďalej správne menia zostatky.
