# CV4 B, C a E · Výber, sady a zmena plánu

## B–C · Plán za 12 bodov

| Sada | Účel | Prípad a jeho očakávanie | Riziko | Body |
| --- | --- | --- | --- | ---: |
| Smoke | Rýchlo potvrdiť, že sa dá pokračovať | TC01 · Platný login otvorí Accounts Overview s účtom | R02 | 1 |
| Smoke | Rýchlo potvrdiť, že sa dá pokračovať | TC05 · Zostatok je čitateľný a odkaz otvorí ten istý účet | R03 | 1 |
| Pohyb peňazí | Overiť úspešné aj zakázané zápisy | TC07 · Prevod $25 z A do B zmení oba zostatky presne o $25 | R05 | 2 |
| Pohyb peňazí | Overiť úspešné aj zakázané zápisy | TC08 · Záporná suma sa zamietne a oba zostatky zostanú rovnaké | R05 | 2 |
| Pohyb peňazí | Overiť úspešné aj zakázané zápisy | TC09 · Platba fiktívnej faktúry $10 vykáže správneho príjemcu a jeden debet $10 | R06 | 2 |
| Relácia a účet | Skontrolovať ochranu a životný cyklus zákazníka | TC02 · Nesprávne heslo odmietne prihlásenie | R02 | 1 |
| Relácia a účet | Skontrolovať ochranu a životný cyklus zákazníka | TC06 · Otvorenie SAVINGS pridá jeden nový účet do prehľadu | R04 | 2 |
| Relácia a účet | Skontrolovať ochranu a životný cyklus zákazníka | TC11 · Telefón zmenený na 555-9999 zostane uložený po ďalšom prihlásení | R08 | 1 |
| | | **Spolu** | | **12** |

Výber pokrýva TOP 3 riziká v pláne. Úspešný prevod sám o sebe by nechal otvorenú validáciu neplatných súm. Mimo plánu ostali TC03 a TC04 (rozšírená registrácia), TC10 (hľadanie transakcií) a TC12 (pôžička). Pôžička ostáva vedome otvorená, lebo spotrebuje tri body a v scenári nemá avizovanú zmenu.

**Roly pre simuláciu** · Test lead zodpovedá za kapacitu, risk owner za zdôvodnenie, executor za dôkazy a reporter za odporúčanie. Výsledky v zázname sú z lokálneho vykonania scenárov.

**Kritériá** · Vstupom je dostupné zostavenie a kontrolovateľné testovacie účty. Pri poruche prípravy zastavte závislé prípady a označte ich BLOCKED. Pokračujte po obnovení dát a opakovaní TC01. Pre GO musí prejsť kritické jadro a treba uzavrieť otvorené riziká s vysokým dopadom. Reprodukovaný chybný zápis zostatkov vedie k NO-GO.

## E · Karta A, hotfix v prevode

| Pôvodne | Nová informácia v simulácii | Rozhodnutie |
| --- | --- | --- |
| RC-7 mal plán 8 prípadov za 12 bodov. | Po prvom behu prichádza hypotetická oprava prevodu. | V novom behu najprv TC01, potom potvrdenie TC08-R a regresia TC07. Výsledky RC-7 ostávajú evidenciou pre jeho zostavenie. |
| TC06 bol naplánovaný na otvorenie účtu. | Na potvrdenie treba dva body navyše. | TC06 odložiť. Pridať TC08-R za dva body pre presnú reprodukciu so zápornou sumou. TC08 ponechať pre druhú neplatnú triedu, napríklad nečíselný vstup, so samostatnými čerstvými dátami. |
| R06 zostáva medzi TOP 3. | Hotfix sa týka pohybu peňazí. | TC09 ponechať v pláne. Po oprave má samostatne preveriť zápis pri platbe. |

Revidovaný rozpočet je `12 − 2 + 2 = 12`. Pri audite sa dajú oddeliť pôvodný výsledok, dôvod odloženia TC06 a dôkaz z nového zostavenia. Karta a revidovaný plán sú výstup simulácie. [Vykonanie RC-7](run-RC7-01/results.md)
