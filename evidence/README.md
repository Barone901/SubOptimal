# Priebeh práce a dôkazy

## Výber rozsahu a návrh

ClockClock umožňuje sledovať tú istú prácu od spustenia časovača cez uloženie do databázy až po výkaz. Dá sa spustiť lokálne a porovnať údaje v prehliadači, v odpovedi servera aj v súbore CSV. Preto sa testovanie sústredilo na presnosť účtovaného času a oddelenie údajov jednotlivých účtov.

[Stratégia](../docs/test-strategy.md) vymedzuje rozsah. Zo [šiestich rizík](../docs/risk-matrix.md) majú najvyššie skóre meranie času, úpravy záznamov a výstupy pre vyúčtovanie. Pri návrhu sa použili [šablóna](../docs/test-case-template.md) a [katalóg 20 vyplnených prípadov](../docs/test-cases.md) vrátane rozhodovacej tabuľky. [Plán](../docs/test-plan.md) opisuje prípravu údajov a vyhodnotenie.

## Vykonanie

| Dátum | Čo sa overilo | Dôkaz |
| --- | --- | --- |
| 16. 12. 2026 | Tri merané behy Playwrightu a kontrola lokálnej kópie. Vždy sa odchýlil len export nulovej hodnoty. | [Časy a stavy podľa ID](reports/runs.md) · [Riadok a export](automation/README.md) |
| 17. 12. 2026 | V Chrome sa porovnalo 17 scenárov vrátane časovača v reálnom čase. V PowerShelli sa overili tri prípady HTTP. | [Výsledky a prílohy](manual/README.md) · [Dátumový filter](manual/README.md#filter) |
| 17. 12. 2026 | Pri doplňujúcom opakovaní sa zachytili vybrané formuláre, filtre a výsledné riadky. | [Galéria 12 snímok](manual/snimky/README.md) |

## Vyhodnotenie

Pri [RPT-03](manual/README.md#export) bola po obnovení stránky stále viditeľná nula. V CSV chýbala. Kontrolný export RPT-02 zachoval 30 minút aj popis obsahujúci čiarku a úvodzovky. Porovnanie zúžilo problém na prevod nulovej hodnoty pri exporte. Pri časovači ostala otvorená otázka, ako zobrazovať začiatok práce prerušenej pauzou.

[Rozbor zistení](../docs/defects.md) · [Záverečná správa a zdôvodnenie GO WITH RISK](../docs/test-report.md)
