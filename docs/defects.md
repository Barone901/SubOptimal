# Zistenia a otvorené otázky

## ZTS-01 · CSV vynechá hodnotu 0 v stĺpci Minutes

| Pole | Záznam |
| --- | --- |
| Funkcia | Entries → Export CSV |
| Prostredie | Windows, Microsoft Edge 159.0.4402.55, Node.js 22.19.0, SQLite 3.49.2, lokálne prihlásenie |
| Verzia | Snímka `37655b3c330e1a75f06341f172cf620bc1e7aed2` |
| Predpoklad | Bežný testovací účet A a jeho zákazník ZTS Orion |
| Kroky | V Entries → Add Entry zadať 2026-03-10, 09:00–09:00, popis Zero-minute checkpoint, uložiť a skontrolovať 0 v tabuľke. Zvoliť Export CSV, otvoriť súbor ako čistý text a skontrolovať piaty stĺpec. |
| Očakávanie | Export zachová už uloženú a zobrazenú číselnú hodnotu `0`. |
| Skutočnosť | Stĺpec Minutes je prázdny, hoci má ten istý riadok v aplikácii hodnotu `0`. |
| Závažnosť / priorita | Stredná / vysoká. Export preberá nesprávnu hodnotu do nadväzujúceho spracovania. Pôvodný záznam v aplikácii je dostupný. |
| Reprodukovateľnosť | 3 z 3 meraných behov, kontrolný beh aj [interaktívne overenie](../evidence/manual/README.md#export). |
| Test a dôkaz | RPT-03. [Snímka a skutočný export](../evidence/automation/README.md). |

RPT-02 v rovnakých behoch ukázal, že nenulové minúty sa exportujú správne. Pri kontrole zdroja sa v `exportCsv` našla konverzia `String(v || '')`, ktorá prevádza číselnú nulu na prázdny reťazec. Pri oprave možno použiť `String(v ?? '')`. Potom treba zopakovať RPT-02 a RPT-03 a overiť aj prázdny voliteľný popis. [Implementácia CSV](../public/app.js#L1020)

Pri príprave vznikli problémy so spustením Edge, duplicitnou inštaláciou Playwrightu a obsadeným portom. Po zjednotení verzie Playwrightu a použití voľného portu všetky merané behy dokončili 20 prípadov. Prípravné odchýlky sa do metrík aplikácie nezapočítali.

## Otvorené produktové otázky

- Má byť nulová dĺžka povolená vo všetkých vstupoch? ZTS-01 posudzuje iba vernosť exportu hodnoty, ktorú aplikácia prijala.
- Ako má fakturácia deliť položku cez polnoc? ENT-02 overuje dĺžku intervalu a zvolený dátum záznamu. Priradenie minút k dvom dňom vyžaduje produktovú dohodu.

## Čas začiatku pri pauze

V [TMR-02](../evidence/manual/prilohy/TMR-02.txt) trvalo meranie približne od 16:23 do 16:27 vrátane dvojminútovej pauzy. Displej aj uložené trvanie zodpovedali dvom minútam práce. Riadok uvádzal 16:25–16:27. [Výpočet začiatku](../public/app.js#L493) odpočíta aktívne trvanie od času zastavenia. Pri pauze preto začiatok v riadku nemusí byť okamihom stlačenia Start. Na rozhodnutie, či má výkaz zobrazovať prvý štart alebo súvislý úsek čistej práce, chýba produktové pravidlo. Očakávanie TMR-02 hodnotí počet položiek, popis a minúty.
