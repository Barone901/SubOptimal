# CV3 F – Prieskum ParaBanku

**Prostredie** · ParaBank 6.0.0-SNAPSHOT `7bae8d0`, lokálny Tomcat, Chrome 157 na Windows. 10. 11. 2026. [Evidencia úvodných sond EX-PB-01 a EX-PB-02](../../evidence/browser/parabank-local.json)

## EXP-PB-08 · Adaptívny prieskum histórie po obnovení

**Otázka:** Zopakuje sa prevod po obnovení stránky s potvrdením? Kontrola zahŕňa zostatky aj históriu účtov A `18783` a B `18894`.

Na prieskum bolo vyhradených 8 minút. Trval od **10:37:51 do 10:38:52 CET**, kým sa podarilo porovnať oba účty aj kontrolný prevod. [Časovaný záznam](../../evidence/browser/exploration-08.json)

| Pozorovanie počas práce | Rozhodnutie a nasledujúci krok |
| --- | --- |
| Po jednom prevode $25 a obnovení je suma prázdna a zostatky sú $390.50/$125.00. | Správne saldo nevylučuje kompenzujúce zápisy. Preto nasledovala kontrola počtu odpisov v Account Activity. |
| Zdroj ukázal dva riadky s rovnakým názvom Funds Transfer Sent, $100 a $25. | Názov riadka sám o sebe nestačí na rozlíšenie. Ďalšia kontrola porovnala sumy, smery a ID na cieľovom účte. |
| Cieľ mal jeden kredit $100 a jeden $25. Vyhľadávanie podľa $25 vrátilo jeden riadok. | Nasledovala kontrola detailu staršieho kreditu $100. Zobrazil ID 19471, typ Credit a sumu. Účel vkladu sa v popise neodlišoval. |
| Na porovnanie bol odoslaný ešte jeden prevod $25. | Filter už vrátil dva kredity $25 s rôznymi ID 19693 a 19915. Zdroj mal dva debety $25 s ID 19582 a 19804. Po druhom obnovení boli zostatky $365.50/$150.00. |

**Výsledok PASS.** Každé odoslanie pridalo jeden zápis na každom účte. Obnovenie stránky nepridalo ďalší. Pri hľadaní duplicitného prevodu treba porovnať počet odoslaní a ID transakcií, lebo text zápisov sa opakuje. Otvorený ostáva dvojklik pri pomalej odpovedi.

## EX-PB-01 · Opakované chyby pri prihlásení

**Charter** · Preskúmať správanie loginu po opakovaných chybných heslách s jedným novým účtom, aby sa odhalilo, či chyby vedú k neprístupnosti účtu alebo prijatiu nesprávneho hesla.  
**Heuristika** · Opakovanie rovnakého vstupu a zmena vstupu po zmene histórie.  
**Vykonané** · Po odhlásení trikrát použiť rovnaké neplatné heslo, potom správne heslo.  
**Pozorovanie 1** · Každý neplatný pokus zobrazil chybu a prehľad sa neotvoril.  
**Pozorovanie 2** · Správne heslo po troch pokusoch otvorilo Accounts Overview.  
**Stav** · PASS pre odmietnutie zlých hesiel. Otvorená požiadavka pre obmedzenie pokusov.  
**Ďalšia otázka** · Aká ochrana pred opakovanými pokusmi patrí do akceptačných kritérií ParaBanku? Cvičný model CV3 zamykanie definuje samostatne.

## EX-PB-02 · Obnovenie stránky po potvrdenom prevode

**Charter** · Preskúmať, či obnovenie stránky s potvrdením zopakuje finančný zápis. Použiť dva účty jedného syntetického zákazníka s kontrolou oboch zostatkov.  
**Heuristika** · Obnovenie obrazovky po odoslaní formulára.  
**Vykonané** · Zapísať zostatky $415.50 a $100.00, previesť $25.00 z A do B, počkať na potvrdenie, obnoviť stránku a znova načítať prehľad.  
**Pozorovanie 1** · Po obnovení sa zobrazil nový formulár.  
**Pozorovanie 2** · Prehľad ukázal $390.50 a $125.00, čo zodpovedá jednému prevodu.  
**Stav** · PASS pre vykonanú sekvenciu.  
**Ďalšia otázka** · Dvojklik počas pomalej odpovede a automatické opakovanie požiadavky sú samostatné riziká.

[Ekvivalencia a hranice](equivalence-bva.md) · [Rozhodovacia tabuľka](decision-table.md) · [Stavový model](state-model.md) · [Biela skrinka](white-box.md)
