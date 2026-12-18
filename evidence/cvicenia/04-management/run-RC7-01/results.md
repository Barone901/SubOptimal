# CV4 D · RUN-RC7-01

**Zostavenie** · RC-7 je štítok školskej simulácie. Vykonanie je na ParaBank 6.0.0-SNAPSHOT `7bae8d0`.  
**Konfigurácia** · Windows, Chrome 157.0.8103.39, Tomcat 11.0.27 na lokálnej adrese.  
**Čas a vykonanie** · 10. 11. 2026, 10:31 CET, lokálny Playwright, vlastné testovacie dáta podľa [F-PB-01 a F-PB-02](../../tests/parabank-fixtures.md).  
**Časový rámec** · Tri vykonané prípady v rámci 12 minút vyhradených na vykonanie. [Pôvodný výber](../selected-tests.md)

## TC01 · Smoke login

**Prerekvizita** · F-PB-01, po registrácii odhlásený zákazník.  
**Dáta a kroky** · Do Customer Login zadať správne meno a heslo, kliknúť Log In a skontrolovať tabuľku.  
**Očakávané** · Accounts Overview a aspoň jeden účet.  
**Aktuálne** · Prehľad sa otvoril a zobrazil jeden účet.  
**Stav** · PASS.  
**Dôkaz** · TC01 v [zázname](../../evidence/browser/parabank-local.json).

## TC07 · Platný prevod

**Prerekvizita** · Dva rôzne účty podľa F-PB-02, A $415.50, B $100.00.  
**Dáta a kroky** · V Transfer Funds zadať `25.00` z účtu A `17118` do B `17229`. Po potvrdení otvoriť Accounts Overview.  
**Očakávané** · Transfer Complete a A $390.50, B $125.00.  
**Aktuálne** · HTTP 200, potvrdenie $25.00, zostatky $390.50 a $125.00.  
**Stav** · PASS.  
**Dôkaz** · TC07 v [zázname](../../evidence/browser/parabank-local.json).

## TC08 · Záporný vstup

**Prerekvizita** · Nová dvojica účtov podľa F-PB-02, A $415.50, B $100.00.  
**Dáta a kroky** · V Transfer Funds zadať `-1.00` z účtu A `17340` do B `17451`. Skontrolovať odpoveď a oba zostatky.  
**Očakávané** · Suma odmietnutá, bez potvrdenia a zmeny zostatkov.  
**Aktuálne** · HTTP 200 a Transfer Complete. A stúpol na $416.50 a B klesol na $99.00.  
**Stav** · FAIL.  
**Dôkaz** · [Potvrdenie](evidence/TC08-confirmation.png) · [Zostatky](evidence/TC08-balances.png) · [Reprodukcia DEF-PB-01](../../defects/DEF-PB-01.md).

| Sada | Plánované | PASS | FAIL | BLOCKED | NOT RUN |
| --- | ---: | ---: | ---: | ---: | ---: |
| Smoke | 2 | 1 | 0 | 0 | 1 |
| Pohyb peňazí | 3 | 1 | 1 | 0 | 1 |
| Relácia a účet | 3 | 0 | 0 | 0 | 3 |
| **Spolu** | **8** | **2** | **1** | **0** | **5** |

NOT RUN v tomto behu sú TC02, TC05, TC06, TC09 a TC11. Výsledky rovnakých tokov v iných cvičeniach patria k ich vlastným behom. [Správa k vydaniu](../release-note.md)
