# Záverečná QA správa

**Stanovisko pre testovanú časť: GO WITH RISK.** Pri práci s lokálnym účtom prešli skúšky časovača, úprav záznamov, zákazníkov a súčtov. CSV vynecháva nulu v stĺpci Minutes. Pred fakturáciou treba porovnať prázdne hodnoty v exporte s údajmi v aplikácii.

## Výsledky

Sada má **20 rôznych prípadov**. V každom dokončenom behu prešlo 16 zo 17 prípadov používateľského rozhrania a všetky 3 prípady HTTP API. Jediné zlyhanie bolo RPT-03. Z troch meraných behov tak vychádza 57 úspešných a 3 neúspešné vykonania. Všetky tri zlyhania majú rovnakú príčinu.

| Spôsob vykonania | Dátum | PASS | FAIL | BLOCKED | NOT RUN |
| --- | --- | ---: | ---: | ---: | ---: |
| [Automatizácia, beh 1](../evidence/reports/runs.md) | 16. 12. 2026 | 19 | 1 | 0 | 0 |
| Automatizácia, beh 2 | 16. 12. 2026 | 19 | 1 | 0 | 0 |
| Automatizácia, beh 3 | 16. 12. 2026 | 19 | 1 | 0 | 0 |
| Kontrolný beh z lokálnej kópie | 16. 12. 2026 | 19 | 1 | 0 | 0 |
| [Interaktívne overenie v Chrome a PowerShelli](../evidence/manual/README.md) | 17. 12. 2026 | 19 | 1 | 0 | 0 |
| Samostatné manuálne vykonanie členmi tímu | nedoložené | 0 | 0 | 0 | 20 |

Každý riadok opisuje rovnakých 20 prípadov. Posledný riadok uvádza NOT RUN pre všetky ID, pretože k nim chýba samostatný záznam člena tímu. Interaktívne overenie má vlastné výsledky a [opis spôsobu vykonania](../AI_USAGE.md). Dodatočné snímky vybraných obrazoviek sa nezapočítali ako ďalší beh.

## Verzia a prostredie

- ClockClock `1.0.0`, zdrojový commit `37655b3c330e1a75f06341f172cf620bc1e7aed2` podľa sprievodnej dokumentácie. Uvedený SHA-256 pôvodného zdrojového archívu `ClockClock-main.zip` je `1314b21e32daee6696919a29970a6533a857976fd2b17fe74893ce7ef5aa116b`.
- Merané automatizované behy na Windows používali Node.js 22.19.0, npm 11.21.3, `better-sqlite3` 11.10.0 (SQLite 3.49.2), Microsoft Edge 159.0.4402.55 a Playwright 1.62.1. Každý beh začal s novou SQLite databázou a mal vypnuté automatické opakovanie zlyhaní. Časové pásmo bolo Europe/Bratislava.
- Pri interaktívnom overení na Windows sa použili Chrome 158.0.8127.108, PowerShell 7 a Node.js 22.17.1. Aplikácia v oboch prostrediach používala lokálne prihlásenie a anglické rozhranie.

## Interaktívne overenie 17. 12. 2026

Pri RPT-03 ostala po obnovení stránky [v riadku nula](../evidence/manual/RPT-03.png), kým v [CSV](../evidence/manual/RPT-03.csv) bolo prázdne pole. [Kontrolný export](../evidence/manual/RPT-02.csv) zachoval 30 minút. Samotné porovnanie celkového súčtu by túto chybu neodhalilo.

Pri TMR-02 sa dvojminútová pauza nezapočítala. Začiatok uloženého intervalu bol oproti prvému stlačeniu Start posunutý o trvanie pauzy. [Otvorená otázka k interpretácii času](defects.md#čas-začiatku-pri-pauze) sa hodnotí samostatne.

## Riziká a odporúčania

| Riziko | Stav pokrytia |
| --- | --- |
| R1 · Tracker | Overené stavy, odpočítanie pauzy a obnova po načítaní. Reštart servera a dlhé meranie mimo rozsahu. |
| R2 · Oddelenie účtov | Overená navigácia a výpis prihlásených bežných účtov. Pokrytie je funkčné, v rozsahu dvoch samostatných relácií. |
| R3 · Časové záznamy | Overené krátke intervaly, prechod cez polnoc, chýbajúci koniec, editácia a zrušenie mazania. |
| R4 · Reporty a CSV | Súčet, filter a úvodzovky prešli. ZTS-01 ovplyvňuje export pre vyúčtovanie. |
| R5 · Zákazníci | Overené vytvorenie, premenovanie a blokovanie odstránenia zákazníka s časovým záznamom. |
| R6 · Lokálne prihlásenie | Platné a neplatné údaje aj ukončenie relácie prešli. OIDC a SMTP mimo rozsahu. |

Najväčším zostávajúcim rizikom je zámena nulového trvania za chýbajúci údaj pri vyúčtovaní. Bežná evidencia času môže pokračovať. Kým sa [ZTS-01](defects.md) neopraví, export bez porovnania so zdrojovými údajmi nie je vhodný na automatickú fakturáciu.

| Oblasť | Odporúčaná zmena | Ako overiť výsledok |
| --- | --- | --- |
| Správnosť údajov | Pri prevode hodnôt do CSV rozlíšiť 0 od prázdnej hodnoty. | Zopakovať RPT-02 a RPT-03. Piaty stĺpec má obsahovať 30 a 0. Popis s úvodzovkami musí zostať v jednom poli. |
| Testovateľnosť | Oddeliť tvorbu textu CSV od sťahovania súboru v prehliadači. | Samostatne porovnať výstup funkcie pre nulu, chýbajúcu hodnotu, čiarku a úvodzovky. Zachovať aj kontrolu stiahnutého súboru. |
| Používateľské rozhranie | Pri prázdnom čase ukončenia zvýrazniť pole To a vysvetliť, prečo Save neuložilo záznam. | V ENT-03 overiť zobrazenie hlásenia a možnosť doplniť čas bez straty ostatných údajov. |
