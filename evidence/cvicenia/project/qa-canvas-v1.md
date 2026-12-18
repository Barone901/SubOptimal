# QA Canvas v1 · ParaBank

| Pole | Obsah |
| --- | --- |
| Systém | Cvičná webová banka Parasoft. Východiskový projekt tímu obsahoval poznámky o ParaBanku, preto pokračujeme na ňom. [Zdroj a zostavenie](https://github.com/parasoft/parabank/tree/7bae8d07f6e497ef8040cd9d38208d394de3fc0f) |
| Používatelia | Nový zákazník, existujúci zákazník s jedným účtom a zákazník s viacerými účtami. |
| Rozsah | 1. registrácia, 2. prihlásenie, 3. odhlásenie, 4. prehľad a detail účtu, 5. otvorenie SAVINGS, 6. prevod medzi vlastnými účtami. |
| Kritické toky | Registrácia → prvý účet. Login → prehľad → prevod → overenie oboch zostatkov. Logout → nový pokus otvoriť chránenú URL. |
| Úrovne | Systémové UI testy, vybrané E2E toky. Zmenu zostatkov kontrolujeme cez reálne prepojenie UI, služby a databázy. Jednotkové cvičné modely majú samostatné výsledky. |
| Dáta a prostredie | Lokálna aplikácia, Tomcat a HSQLDB, jeden nový syntetický zákazník na prípad, oddelená relácia Chrome. [Príprava údajov](../tests/parabank-fixtures.md) |
| Kandidáti na automatizáciu | Validný a nevalidný login, ochrana relácie, dvojstranný prevod a odmietnutie zápornej sumy. [Testovací plán](test-plan.md) |
| Mimo rozsahu | Pôžička, platba faktúry, zmena profilu, obnova hesla, vyhľadávanie transakcií, záťaž a viac prehliadačov. |
| Otvorené otázky | Má login obmedzenie pokusov? Aké formáty a limity prevodu garantuje banka? Je po odhlásení požadované aj blokovanie zobrazenia údajov z cache? |

## Päť hlavných rizík

| ID | Riziko | Dopad | Pravdepodobnosť | Odôvodnenie a pokrytie |
| --- | --- | --- | --- | --- |
| PB-R1 | Chybný debet/kredit alebo prijatie zápornej sumy | vysoký | vysoká | Mení stav na dvoch účtoch. TC-PB-TRF-001/002. |
| PB-R2 | Použitie prehľadu po odhlásení | vysoký | stredná | Účty obsahujú citlivé informácie. TC-PB-AUTH-003. |
| PB-R3 | Prijatie nesprávneho hesla alebo zablokovanie platného zákazníka | vysoký | stredná | Login chráni a sprístupňuje všetky účty. TC-PB-AUTH-001/002. |
| PB-R4 | Vznik duplicitného alebo chýbajúceho účtu | vysoký | nízka | Nový účet musí byť jednoznačný a dostupný. TC-PB-AUTH-004, TC-PB-ACC-002. |
| PB-R5 | Nesprávny účet v detaile | vysoký | nízka | Chybný výber účtu môže viesť k rozhodnutiu podľa cudzieho zostatku. TC-PB-ACC-001. |

Tri reprezentatívne prípady pre vstup do CV5 sú **TC-PB-AUTH-002**, **TC-PB-AUTH-003** a **TC-PB-TRF-001**. Pokrývajú negatívnu validáciu, prechod relácie a kritický finančný tok. [Definície prípadov](test-cases.md)
