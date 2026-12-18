# DEF-PB-01 · Záporný prevod obráti finančný pohyb

**Stav** · Reprodukované na dvoch syntetických zákazníkoch.  
**Závažnosť** · HIGH. Ukladá nesprávny debet aj kredit.  
**Priorita** · P1 pre RC-7. Pri chybe v kritickom finančnom toku nie je splnené výstupné kritérium.  
**Prostredie** · ParaBank 6.0.0-SNAPSHOT `7bae8d0`, Tomcat 11.0.27, Chrome 157.0.8103.39, Windows, 10. 11. 2026. Lokálna URL `http://127.0.0.1:18080/parabank/transfer.htm`.

## Reprodukcia

1. Pripravte vlastného syntetického zákazníka a dva účty podľa [F-PB-02](../tests/parabank-fixtures.md).
2. V prehľade zapíšte zostatky účtov A a B. Otvorte Transfer Funds, zadajte `-1.00` a vyberte A ako zdroj a B ako cieľ.
3. Kliknite na Transfer. Potom znova načítajte Accounts Overview a porovnajte oba zostatky.

**Očakávané** · Záporná suma sa odmietne. Oba zostatky ostanú rovnaké. Orákulum je doménové pravidlo kladnej sumy pri pohybe z účtu A na účet B.  
**Skutočné** · HTTP 200 a Transfer Complete pre `-$1.00`. Zostatok A stúpol o $1.00, zostatok B klesol o $1.00.

| Dôkaz | Účty | Pred A/B | Po A/B |
| --- | --- | --- | --- |
| TC08 v RUN-RC7-01 | 17340 → 17451 | $415.50 / $100.00 | $416.50 / $99.00 |
| TC-PB-TRF-002 v RUN-PB-01 | 18561 → 18672 | $415.50 / $100.00 | $416.50 / $99.00 |

Kontrolný kladný prevod na čerstvých účtoch prešiel. Odchýlka sa zopakovala s inými číslami účtov a je viditeľná v novom načítaní prehľadu.

[Prvé potvrdenie](../04-management/run-RC7-01/evidence/TC08-confirmation.png) · [Prvé zostatky](../04-management/run-RC7-01/evidence/TC08-balances.png) · [Opakované potvrdenie](../evidence/browser/TC-PB-TRF-002-confirmation.png) · [Opakované zostatky](../evidence/browser/TC-PB-TRF-002-balances.png)
