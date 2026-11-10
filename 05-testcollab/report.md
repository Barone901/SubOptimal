# CV5 D – Výsledky OrangeHRM

**Vykonanie** · 10. 11. 2026, Chrome 157.0.8103.39 na Windows, lokálny Playwright proti verejnému demu. Čas je CET. [Plán behu](README.md)

## RUN-OHR-01 · 10:13–10:14

| Prípad | Stav | Pozorovanie |
| --- | --- | --- |
| TC-OHR-AUTH-001 | PASS | Platné údaje otvorili Dashboard. |
| TC-OHR-AUTH-002 | PASS | Nesprávne heslo zobrazilo Invalid credentials a používateľ zostal na login URL. |
| TC-OHR-AUTH-003 | PASS | Prázdne heslo vyvolalo Required pri príslušnom poli. |
| TC-OHR-PIM-001 | PASS | Filter pre ID 0730 vrátil jeden riadok s tým istým ID. |
| TC-OHR-PIM-002 | BLOCKED | Formulár bol dostupný, ale Dashboard sa neotvoril. Scenár sa nedostal k filtru. |
| TC-OHR-NAV-001 | PASS | Po Logout aj pri priamej návšteve uloženej URL sa zobrazil login. |

Prvý beh mal 5 PASS a 1 BLOCKED. Pri zablokovanom prípade sa nepodarilo otvoriť Dashboard, takže vyhľadávanie sa ešte nezačalo. [Dôkaz RUN-OHR-01](../evidence/browser/orangehrm-lab-run-1.json)

| Sada | Plán | PASS | FAIL | BLOCKED |
| --- | ---: | ---: | ---: | ---: |
| Authentication | 3 | 3 | 0 | 0 |
| PIM Search | 2 | 1 | 0 | 1 |
| Navigation | 1 | 1 | 0 | 0 |
| **Spolu** | **6** | **5** | **0** | **1** |

## RUN-OHR-02 · 10:18, samostatné opakovanie

TC-OHR-PIM-002 prešiel v rovnakej konfigurácii po úspešnom prihlásení. Hodnota `ZTSQ999` vrátila No Records Found a 0 riadkov. Výsledok prvého pokusu ostáva BLOCKED. Úspešné opakovanie má vlastný záznam. [Dôkaz RUN-OHR-02](../evidence/browser/orangehrm-pim-retest.json)

## 60-sekundový briefing

1. V Chrome sa overilo prihlásenie, hľadanie podľa ID a prístup k Dashboardu po odhlásení.
2. Z prvých šiestich scenárov päť prešlo. Pri šiestom sa nepodarilo vytvoriť potrebnú reláciu.
3. Blokovaný scenár prešiel pri samostatnom opakovaní. PIM vrátil existujúci záznam aj prázdny výsledok pre neexistujúce ID podľa očakávania.
4. Verejné demo môže mať premenlivý stav. O ďalších prehliadačoch, rolách alebo úpravách zamestnancov tento beh nedáva dôkaz.
5. Ďalší krok je opakovaný smoke prístupu a PIM v kontrolovanom prostredí, ak má výsledok slúžiť na rozhodnutie o vydaní.

## Oponentúra správy · lokálna kontrola

| Otázka | Odpoveď z evidencie |
| --- | --- |
| Najväčšie zostávajúce riziko? | Ak sa demo neprihlási, prípady PIM sa nedajú dokončiť. |
| Ktorý výsledok zmení rozhodnutie? | Opakované zlyhanie platného prihlásenia alebo prístup k Dashboardu po odhlásení. |
| Kedy je BLOCKED dôležitejší ako FAIL? | Keď znemožní získať dôkaz pre kritický tok, kým porovnateľný FAIL zasahuje iba nižšiu prioritu. |
| Čo spustiť ďalej? | Platný login a PIM s kontrolovateľnými dátami. Najprv treba potvrdiť prihlásenie a až potom hodnotiť filter. |
