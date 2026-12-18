# Testovacie prípady

Všetky scenáre používajú syntetické dáta a lokálnu autentifikáciu. A a B označujú dva samostatné bežné účty. Používateľské kroky sú pre anglické rozhranie. Postup prípravy je v [pláne](test-plan.md). Automatizácia používa čerstvú databázu každého behu a oddelené účty.

Každý prípad používa rovnakú [šablónu](test-case-template.md). Pri každom ID sa stav vo všetkých troch [meraných behoch](../evidence/reports/runs.md) zhodoval s [interaktívnym overením](../evidence/manual/README.md). Spôsob vykonania a počty podľa stavov uvádza [QA správa](test-report.md#výsledky).

## Rozhodovacia tabuľka

| Operácia | Podmienka | Očakávané správanie | Test |
| --- | --- | --- | --- |
| Zobrazenie navigácie | Prihlásená rola user | Account dostupné, Users skryté | AUTH-04 |
| Spustenie merania | Bez zákazníka | Upozornenie a zastavený časovač | TMR-01 |
| Spustenie merania | Vybraný zákazník | Časovač beží a dá sa pozastaviť | TMR-02 |
| Uloženie práce | Oba časy vyplnené, platný zákazník | Vznikne riadok s vypočítaným trvaním | ENT-01, ENT-02 |
| Uloženie cez formulár | Prázdne pole To | Formulár zostane otvorený a práca nevznikne | ENT-03 |
| Priame volanie API | V požiadavke chýba time_to | Server vráti HTTP 400 a práca nevznikne | API-01 |
| Odstránenie práce | Používateľ zruší potvrdenie | Pôvodný riadok ostane uložený | ENT-05 |
| Odstránenie zákazníka | Potvrdené, existuje naviazaná práca | Upozornenie, oba záznamy zostanú | CUS-02 |
| Výpis prác | Aktívna relácia A alebo B | Každá relácia vráti len vlastné údaje | API-03 |

## Účet

### AUTH-01 · Platné prihlásenie

- **Cieľ** — Overiť vstup do pracovného priestoru a identitu. **Riziko** R6, priorita vysoká. **Technika** Triedy ekvivalencie.
- **Predpoklady a dáta** — Odhlásená stránka, účet A s e-mailom a platné údaje.
- **Kroky** — Otvorte domovskú stránku, zadajte údaje A a zvoľte Login.
- **Očakávanie a orákulum** — Zobrazí sa Tracker a meno účtu s rolou user. Prihlasovací panel zmizne.
- **Automatizácia** — **PASS**. Tracker bol viditeľný a hlavička uviedla správne meno s rolou user.

### AUTH-02 · Nesprávne heslo

- **Cieľ** — Overiť reakciu na neplatné údaje. **Riziko** R6, priorita vysoká. **Technika** Triedy ekvivalencie.
- **Predpoklady a dáta** — Odhlásená stránka, existujúci účet A, zámerne odlišné heslo.
- **Kroky** — Zadajte meno A a nesprávne heslo. Zvoľte Login.
- **Očakávanie a orákulum** — Zobrazí sa Invalid credentials. Pracovné rozhranie ostane skryté podľa zmluvy lokálneho prihlásenia.
- **Automatizácia** — **PASS**. Rozhranie zobrazilo Invalid credentials a pracovný panel sa neotvoril.

### AUTH-03 · Obnovenie stránky po odhlásení

- **Cieľ** — Overiť ukončenie relácie používateľa. **Riziko** R6, priorita vysoká. **Technika** Stavové prechody.
- **Predpoklady a dáta** — Pracovný priestor účtu A je otvorený, existujúca relácia A.
- **Kroky** — Kliknite na Logout. Po zobrazení prihlasovania obnovte stránku.
- **Očakávanie a orákulum** — Prihlasovanie ostane viditeľné a aplikačná časť skrytá po načítaní.
- **Automatizácia** — **PASS**. Po Logout aj po obnovení zostalo viditeľné prihlasovanie.

### AUTH-04 · Voľby bežného účtu

- **Cieľ** — Overiť priradenie navigácie k role user. **Riziko** R2, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Používateľ A má rolu user a pridelený e-mail.
- **Kroky** — Prihláste A. Skontrolujte horný panel a hlavné karty.
- **Očakávanie a orákulum** — Account je dostupný. Správcovská karta Users je skrytá podľa rolí popísaných v README.
- **Automatizácia** — **PASS**. Account bol viditeľný, Users bol skrytý.

## Tracker

### TMR-01 · Spustenie bez zákazníka

- **Cieľ** — Skontrolovať podmienku spustenia časovača. **Riziko** R1, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Prihlásený účet A, zastavený Tracker, Select customer bez vybranej položky.
- **Kroky** — Kliknite Start. Prečítajte hlásenie a potvrďte ho.
- **Očakávanie a orákulum** — Zobrazí sa Please select a customer. Zostane 00:00:00 a pauza nebude dostupná podľa obsluhy Trackeru.
- **Automatizácia** — **PASS**. Prišlo upozornenie a časovač zostal stáť na 00:00:00.

### TMR-02 · Pauza sa nezapočíta do záznamu

- **Cieľ** — Porovnať trvanie v Trackeri a v uloženom zázname. **Riziko** R1, priorita vysoká. **Technika** Stavové prechody.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion, popis Paused work. Beh 60 s, pauza 120 s, beh 60 s.
- **Kroky** — Vyberte zákazníka, zadajte popis a stlačte Start. Po 60 s stlačte Pause. Po 120 s bez zmeny hodnoty stlačte Resume. Po ďalších 60 s zvoľte Stop a Save. Otvorte Entries.
- **Očakávanie a orákulum** — Pauza nepridá meraný čas. Súhrn je 2 min a v Entries je jeden záznam s rovnakým popisom a 2 min. Orákulum 60 + 60 s.
- **Automatizácia** — **PASS**. Počas pauzy ostalo 00:01:00, súhrn uviedol 2 min a Entries zobrazili jediný záznam s 2 min.

### TMR-03 · Obnovenie pozastaveného časovača

- **Cieľ** — Overiť obnovenie rozpracovanej relácie a zahodenie. **Riziko** R1, priorita vysoká. **Technika** Stavové prechody.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion, rovnaký profil prehliadača. Popis Reload checkpoint a beh 60 s.
- **Kroky** — Vyberte zákazníka, zadajte popis a spustite Tracker. Po 60 s stlačte Pause a obnovte stránku. Skontrolujte stav. Potom stlačte Stop a Discard a otvorte Entries.
- **Očakávanie a orákulum** — Obnoví sa Resume, približne 1 min a popis zo zachovaného lokálneho stavu. Po zahodení sa Tracker vynuluje a Entries sú prázdne.
- **Automatizácia** — **PASS**. Obnovili sa Resume, 00:01:00 a popis. Po Discard ostali Entries prázdne.

## Časové záznamy

### ENT-01 · Jednominútový záznam

- **Cieľ** — Overiť uloženie krátkeho nenulového intervalu. **Riziko** R3, priorita vysoká. **Technika** Hraničné hodnoty.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion. Dátum 2026-03-10, 09:00–09:01, One-minute handover.
- **Kroky** — V Entries zvoľte Add Entry, vyplňte zákazníka, dátum, interval a popis. Skontrolujte trvanie, uložte.
- **Očakávanie a orákulum** — Formulár ukáže 1 min a riadok po uložení má koniec 09:01 a minúty 1. Orákulum je rozdiel dvoch časov.
- **Automatizácia** — **PASS**. Formulár aj uložený riadok uviedli 1 min, koniec bol 09:01.

### ENT-02 · Záznam cez polnoc

- **Cieľ** — Overiť čas kratšieho intervalu s ďalším kalendárnym dňom. **Riziko** R3, priorita vysoká. **Technika** Hraničné hodnoty.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion. Dátum 2026-03-10, 23:55–00:05, Midnight handover.
- **Kroky** — V Entries pridajte záznam s uvedenými údajmi a skontrolujte náhľad trvania. Uložte a skontrolujte riadok.
- **Očakávanie a orákulum** — Náhľad aj uložená hodnota sú 10 min (5 + 5), stĺpec Date zachová zvolený dátum.
- **Automatizácia** — **PASS**. Zobrazených a uložených bolo 10 min, dátum ostal 2026-03-10.
- **Poznámka** — Účtovné delenie cez dva dni zostáva otvorené.

### ENT-03 · Chýbajúci koniec záznamu

- **Cieľ** — Overiť neuloženie neúplného záznamu. **Riziko** R3, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion. Dátum 2026-03-10, začiatok 09:00, prázdny koniec.
- **Kroky** — Otvorte Add Entry, vyplňte dáta a vymažte koniec. Stlačte Save, potom Cancel a skontrolujte Entries.
- **Očakávanie a orákulum** — Save neuzavrie formulár a nepribudne riadok. Formulár vyžaduje oba časy.
- **Automatizácia** — **PASS**. Formulár ostal otvorený a zoznam neobsahoval nový záznam.

### ENT-04 · Prepočet pri úprave a obnova

- **Cieľ** — Overiť trvácnosť úpravy po novom načítaní. **Riziko** R3, priorita vysoká. **Technika** Stavové prechody.
- **Predpoklady a dáta** — Účet A má jeden záznam ZTS Orion, Design review. Dátum 2026-03-10, 09:00–09:30, pôvodne 30 min. Nový koniec 09:45.
- **Kroky** — Pri položke kliknite Edit, nastavte koniec 09:45 a uložte. Obnovte stránku.
- **Očakávanie a orákulum** — Náhľad aj uložený riadok uvádzajú 45 min. Po obnovení zostane 09:45 a 45 min podľa rozdielu časov.
- **Automatizácia** — **PASS**. 45 min sa zobrazilo pred aj po obnovení a koniec bol 09:45.

### ENT-05 · Zrušenie mazania

- **Cieľ** — Overiť, že odmietnutie dialógu ponechá položku. **Riziko** R3, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Účet A má jeden záznam ZTS Orion, Design review. Dátum 2026-03-10, 09:00–09:30, 30 min.
- **Kroky** — Pri zázname kliknite Delete. V dialógu Delete this entry? vyberte Cancel a obnovte stránku.
- **Očakávanie a orákulum** — Záznam ostane v Entries s 30 min. Mazanie vyžaduje potvrdenie.
- **Automatizácia** — **PASS**. Riadok ostal viditeľný a serverový výpis vrátil rovnaký záznam s 30 min.

## Zákazníci

### CUS-01 · Pridanie a premenovanie

- **Cieľ** — Overiť konzistentný názov vo výpise a výbere. **Riziko** R5, priorita stredná. **Technika** Stavové prechody.
- **Predpoklady a dáta** — Prihlásený čistý účet A. ZTS Atlas, potom ZTS Atlas North.
- **Kroky** — V Customers pridajte ZTS Atlas. Otvorte Edit, prepíšte názov a uložte. Prejdite na Tracker a otvorte výber zákazníka.
- **Očakávanie a orákulum** — V zozname aj výbere sa zobrazí nový názov, pôvodný riadok zmizne podľa zmluvy úpravy zákazníka.
- **Automatizácia** — **PASS**. Customers a Tracker zobrazili ZTS Atlas North, samostatný riadok so starým názvom zmizol.

### CUS-02 · Zákazník s existujúcim záznamom

- **Cieľ** — Overiť ochranu referencie na zákazníka. **Riziko** R5, priorita stredná. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Účet A má ZTS Orion a jeden vlastný záznam. Linked appointment, 2026-03-10, 09:00–09:30.
- **Kroky** — V Customers kliknite Delete pri ZTS Orion. Potvrďte dialóg a skontrolujte upozornenie, potom Customers a Entries.
- **Očakávanie a orákulum** — Aplikácia informuje o naviazaných záznamoch. Zákazník aj záznam ostanú zachované podľa pravidla v README.
- **Automatizácia** — **PASS**. Zobrazilo sa upozornenie na naviazané záznamy, zákazník aj záznam s 30 min ostali.

## Reporty a CSV

### RPT-01 · Súčet a zákaznícky filter

- **Cieľ** — Porovnať report s prepočtom obsahu Entries. **Riziko** R4, priorita vysoká. **Technika** Triedy ekvivalencie.
- **Predpoklady a dáta** — Prihlásený čistý účet A. Dátum 2026-03-10. ZTS Orion 09:00–09:30 (Design review) a ZTS Vega 09:00–10:15 (Planning).
- **Kroky** — V Entries pripravte a skontrolujte oba záznamy. V Reports vyberte All Time a All Customers. Potom vyberte iba ZTS Vega.
- **Očakávanie a orákulum** — Bez filtra 2 položky, 105 min (1h 45min). Po výbere Vega 1 položka a 75 min, bez bloku Orion. Orákulum 30 + 75.
- **Automatizácia** — **PASS**. Report uviedol 2/105 a 1h 45min. Filter ponechal 1/75 a nezobrazil Orion.

### RPT-02 · Čiarka a úvodzovky v CSV

- **Cieľ** — Overiť, že zvláštne znaky neporušia stĺpce. **Riziko** R4, priorita vysoká. **Technika** Odhadovanie chýb.
- **Predpoklady a dáta** — Účet A má jediný záznam ZTS Orion. Dátum 2026-03-10, 09:00–09:30; popis Review, "handover".
- **Kroky** — V Entries overte záznam a vyberte Export CSV. Otvorte súbor ako čistý text v editore.
- **Očakávanie a orákulum** — CSV má šesť stĺpcov bežného účtu, minúty 30 a posledné pole je "Review, ""handover""". Orákulum je zachovanie jedného textového poľa v CSV.
- **Automatizácia** — **PASS**. Export zachoval 30 min aj čiarku a zdvojené úvodzovky v jedinom poli.

### RPT-03 · Nulová hodnota v CSV

- **Cieľ** — Overiť číselnú zhodu nuly v UI a exporte. **Riziko** R4, priorita vysoká. **Technika** Hraničné hodnoty.
- **Predpoklady a dáta** — Prihlásený čistý účet A, ZTS Orion. Dátum 2026-03-10, 09:00–09:00, Zero-minute checkpoint.
- **Kroky** — V Entries pridajte uvedený záznam. Pred uložením overte 0 min vo formulári. V tabuľke skontrolujte nulu po uložení a pri interaktívnom overení aj po obnovení stránky. Exportujte CSV a skontrolujte piaty stĺpec ako čistý text.
- **Očakávanie a orákulum** — Ak aplikácia záznam prijme a zobrazí 0, CSV musí preniesť číselnú hodnotu 0; ide o porovnanie s údajom tabuľky.
- **Automatizácia** — **FAIL**. Tabuľka ukázala 0, CSV obsahoval prázdny piaty stĺpec.
- **Poznámka** — Potvrdený ZTS-01. Povolenie nulového času je samostatná produktová otázka.

## HTTP API

### API-01 · Neúplný príkaz na vytvorenie

- **Cieľ** — Overiť povinný čas konca na serveri. **Riziko** R3, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Čistá relácia A, vlastný zákazník. Dátum 2026-03-10, začiatok 09:00, 30 min, bez poľa time_to.
- **Kroky** — Podľa plánu odošlite POST /api/entries bez time_to. Potom načítajte GET /api/entries.
- **Očakávanie a orákulum** — HTTP 400 s Missing required fields a prázdny zoznam podľa zmluvy o povinných poliach.
- **Automatizácia** — **PASS**. Server vrátil 400/Missing required fields; výpis bol prázdny.

### API-02 · Obe hranice dátumov

- **Cieľ** — Overiť inkluzívny filter od–do. **Riziko** R4, priorita vysoká. **Technika** Hraničné hodnoty.
- **Predpoklady a dáta** — Čistá relácia A, vlastný zákazník. Jeden záznam 09:00–09:30 v každý deň 2026-03-09 až 2026-03-12. Filter 10. až 11. marca.
- **Kroky** — Podľa plánu vytvorte štyri záznamy. Načítajte výpis s dateFrom a dateTo v uvedenom rozsahu.
- **Očakávanie a orákulum** — HTTP 200 a presne 2026-03-11, 2026-03-10 v tomto poradí. Dátumový filter zahŕňa obe hranice a radí zostupne.
- **Automatizácia** — **PASS**. Výpis vrátil 200 a len 11. a 10. marec v zostupnom poradí.

### API-03 · Samostatné bežné výpisy účtov

- **Cieľ** — Overiť, že štandardné výpisy používajú aktívnu používateľskú reláciu. **Riziko** R2, priorita vysoká. **Technika** Rozhodovacia tabuľka.
- **Predpoklady a dáta** — Dve čisté relácie A a B s rolou user. A má ZTS Orion/Orion work, B má ZTS Vega/Vega work, každý po 30 min.
- **Kroky** — Podľa plánu v každej relácii vytvorte vlastného zákazníka a položku. V oboch reláciách načítajte /api/customers a /api/entries.
- **Očakávanie a orákulum** — Každá relácia dostane HTTP 200 a presne svojho zákazníka a časový záznam podľa izolácie uvedenej v README.
- **Automatizácia** — **PASS**. Každý účet dostal vo výpise svoj jediný záznam aj svojho zákazníka.
