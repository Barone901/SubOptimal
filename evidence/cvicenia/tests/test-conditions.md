
# Testovacie podmienky · ParaBank login

| ID | Podmienka | Očakávaný signál alebo otvorená otázka | Pokrytie CV2 |
| --- | --- | --- | --- |
| CON-LOGIN-01 | Existujúci zákazník a správne heslo | Accounts Overview a účty prihláseného zákazníka | TC-LOGIN-01 |
| CON-LOGIN-02 | Existujúci zákazník a nesprávne heslo | Chyba overenia, používateľ ostáva odhlásený | TC-LOGIN-02 |
| CON-LOGIN-03 | Prázdne heslo | Odmietnutie a informácia o prázdnych údajoch | Návrh, mimo behu CV2 |
| CON-LOGIN-04 | Neexistujúce používateľské meno | Rovnaké odmietnutie ako pri chybnom hesle | Návrh, mimo behu CV2 |
| CON-LOGIN-05 | Tri neúspešné pokusy, potom správne heslo | Každý nesprávny pokus odmietnutý. Správanie ďalšieho pokusu vyžaduje potvrdenie politiky | EX-PB-01 |
| CON-LOGIN-06 | Odhlásenie a návrat na predtým otvorenú URL | Nová požiadavka vyžiada login bez účtov a bez internej chyby | TC-LOGIN-03 |

Výber zámerne rozlišuje základný úspech, negatívne overenie a zmenu stavu relácie. [Vykonané záznamy](test-records.md)
