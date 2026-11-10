# ParaBank – výsledky RUN-PB-01

**Beh plánu** · ParaBank – Sprint 01. 10. 11. 2026, 10:31 CET. ParaBank 6.0.0-SNAPSHOT `7bae8d0`, Tomcat 11.0.27, Chrome 157.0.8103.39 na Windows. Vykonanie cez lokálny Playwright s novým zákazníkom pre každý prípad. [Plán](test-plan.md) · [Definície a očakávania](test-cases.md)

| Prípad | Stav | Pozorovanie a dôkaz |
| --- | --- | --- |
| TC-PB-AUTH-001 | PASS | Po prihlásení bol v Accounts Overview jeden účet. |
| TC-PB-AUTH-002 | PASS | Chyba overenia údajov a viditeľný login bez prehľadu účtov. |
| TC-PB-AUTH-003 | FAIL | Po odhlásení sa údaje účtov nezobrazili, ale chránená URL vrátila HTTP 500. [DEF-PB-02](../defects/DEF-PB-02.md) |
| TC-PB-AUTH-004 | PASS | Potvrdenie registrácie a jeden východiskový účet. |
| TC-PB-ACC-001 | PASS | Zostatok účtu 18006 bol $515.50. Detail zobrazil rovnaké ID. |
| TC-PB-ACC-002 | PASS | Z účtu 18117 vznikol sporiaci účet 18228. V prehľade boli oba. |
| TC-PB-TRF-001 | PASS | Prevod $25.00 medzi 18339 a 18450 zmenil $415.50/$100.00 na $390.50/$125.00. |
| TC-PB-TRF-002 | FAIL | Prevod `-1.00` medzi 18561 a 18672 bol potvrdený. Zostatky sa zmenili na $416.50/$99.00. [DEF-PB-01](../defects/DEF-PB-01.md) |

**Súhrn** · 8 z 8 vykonaných. PASS 6, FAIL 2, BLOCKED 0, UNEXECUTED 0. Otvorené sú dve chyby. Prvá sa týka záporného prevodu, druhá návratu na prehľad po odhlásení. Po oprave treba zopakovať oba prípady, platný prevod aj prihlásenie a odhlásenie.

[Surové výsledky s UTC časmi](../evidence/browser/parabank-local.json)
