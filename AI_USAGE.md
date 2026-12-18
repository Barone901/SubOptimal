# Použitie AI

Pri každom významnom použití AI uvádzame: úloha → poskytnutý kontext → čo AI navrhla → čo tím prijal, upravil alebo odmietol → ako bol výsledok overený. Polia v hranatých zátvorkách dopĺňa tím podľa skutočnosti.

## 1. Interaktívne overenie 20 prípadov v Chrome a PowerShelli (17. 12. 2026)

- **Úloha:** Overiť 20 prípadov dodanej verzie SP_ZTS_Final, porovnať ich so skoršími behmi a zdokumentovať výsledky.
- **Poskytnutý kontext:** Katalóg testov, pravidlá aplikácie a výpočty v jednotlivých prípadoch.
- **Čo AI urobila:** Ovládala Chrome, posielala jednotlivé požiadavky cez PowerShell a výsledky spracovala do [protokolu](evidence/manual/README.md). Doplňujúce snímky vznikli pri opakovaní vybraných postupov cez Playwright. Kód aplikácie a pôvodné testy ostali bez zmien.
- **Čo tím prijal, upravil alebo odmietol:** [doplňte]
- **Ako bol výsledok overený:** Pri RPT-03 sa porovnala hodnota po obnovení stránky so stĺpcom Minutes v stiahnutom CSV. Výsledky všetkých 20 prípadov sa zhodovali s [automatizovanými behmi](evidence/reports/runs.md). [Po vlastnom vykonaní doplňte odkaz na manuálny záznam tímu: evidence/manual/tim-beh.md]

Toto overenie nenahrádza manuálne vykonanie tímom. V správe je uvedené ako samostatný beh.

## 3. Ďalšie použitie AI

[Ak AI významne pomáhala aj pri iných častiach, napríklad pri testovacích prípadoch, matici rizík, kóde automatizácie, README alebo správe, pridajte za každú časť záznam s rovnakými piatimi bodmi. Ak nie, napíšte to sem jednou vetou.]
