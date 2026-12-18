# Projekt · ParaBank – Sprint 01

**Verzia** · lokálne nasadenie ParaBank `6.0.0-SNAPSHOT`, revízia `7bae8d07f6e497ef8040cd9d38208d394de3fc0f`.  
**Cieľ** · Overiť vstup a ukončenie relácie, životný cyklus účtov a presnosť dvoch zostatkov pri prevode.  
**Vstup** · Otvoriteľné lokálne nasadenie, inicializovaná databáza, syntetické účty a Chrome.  
**Prerušenie a návrat** · Ak zlyhá vytvorenie fixture alebo dostupnosť prostredia, závislý prípad je BLOCKED. Po obnovení podmienok zopakovať smoke a pokračovať s novým účtom.  
**Výstup** · Všetky prípady HIGH majú výsledok a kritické toky prešli bez nevysvetlenej odchýlky. Pri porušení zostatkov zostane výstupná podmienka nesplnená.

| Sada | Účel | Prípady | HIGH |
| --- | --- | --- | ---: |
| Prístup a relácia | Registrácia, platný a neplatný login, ochrana po odhlásení | TC-PB-AUTH-001 až 004 | 3 |
| Účty | Správny účet a vznik nového sporiaceho účtu | TC-PB-ACC-001 a 002 | 0 |
| Prevody | Finančný výsledok platnej a zakázanej transakcie | TC-PB-TRF-001 a 002 | 2 |

Poradie v sprinte začína smoke prihlásením. Po ňom sú prevody a odhlásenie kvôli dopadu. Ostatné prípady pokrývajú vznik a dostupnosť účtov. Každý prípad je opakovateľný s vlastným zákazníkom. Záznam prvého behu identifikuje konkrétne vykonanie a aktuálne riziká.

[QA Canvas](qa-canvas-v1.md) · [Osem testovacích prípadov](test-cases.md) · [CSV na import](test-cases.csv) · [RUN-PB-01](run-PB-01.md)
