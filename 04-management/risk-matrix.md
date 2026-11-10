# CV4 A · Matica rizík pre ParaBank RC-7

RC-7 je označenie simulácie vydania. Pravdepodobnosť je odborný odhad pre plánovanie. Maticu zo snímky CV4/6 používame na kombináciu pravdepodobnosti a dopadu.

| Pravdepodobnosť / dopad | Nízky | Stredný | Vysoký |
| --- | --- | --- | --- |
| Vysoká | stredné | vysoké | kritické |
| Stredná | nízke | stredné | vysoké |
| Nízka | nízke | nízke | stredné |

| Riziko | Oblasť a spôsob zlyhania | Dopad | Pravdepodobnosť | Úroveň | Dôvod |
| --- | --- | --- | --- | --- | --- |
| R01 | Registrácia nevytvorí použiteľný účet | stredný | stredná | stredná | Viac povinných polí a založenie účtu. Týka sa nových zákazníkov. |
| **R02 · TOP 2** | Login odmietne platného zákazníka alebo prijme zlé heslo | vysoký | stredná | vysoká | Brána ku všetkým finančným funkciám. |
| R03 | Prehľad ukáže chybný zostatok alebo odkaz | vysoký | nízka | stredná | Chybný výber účtu môže viesť k ďalšej chybe. Čítací tok je jednoduchší. |
| R04 | Otvorenie účtu vytvorí nesprávny účet alebo odpočíta chybný vklad | vysoký | nízka | stredná | Operácia mení stav, ale má málo vstupov. |
| **R05 · TOP 1** | Prevod upraví nesprávny zostatok alebo prijme neplatnú sumu | vysoký | vysoká | kritická | Zápis na dva účty a viac tried vstupov. |
| **R06 · TOP 3** | Platba faktúry použije nesprávneho príjemcu, sumu alebo účet | vysoký | stredná | vysoká | Potvrdenie bez správneho debetu by zavádzalo zákazníka. |
| R07 | Pôžička nesprávne vyhodnotí žiadosť | vysoký | nízka | stredná | Finančný dopad je vysoký. V simulácii sa modul nemenil a tok je menej frekventovaný. |
| R08 | Kontaktné údaje sa po uložení stratia | stredný | stredná | stredná | Úspech má význam až po ďalšom načítaní alebo prihlásení. |

Prevod má prednosť, lebo chyba môže zmeniť dva zostatky naraz. Login odomyká celé testovanie. Platba faktúry pokrýva ďalší nezávislý zápis peňazí. [Výber a sady](selected-tests.md)
