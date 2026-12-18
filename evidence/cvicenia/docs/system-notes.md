# Poznámky k ParaBanku

V CV2 ide hlavne o prihlásenie, otvorenie **Accounts Overview** a odhlásenie.

1. Verejná úvodná stránka ponúka formulár Customer Login, registráciu a obnovu údajov. Po prihlásení sa v ľavom menu objaví prehľad účtov, otvorenie účtu, prevod, platba faktúry, história transakcií, kontaktné údaje, pôžička a odhlásenie.
2. Na prihlásenie treba existujúceho zákazníka a správne heslo. Každý test začína s novým testovacím zákazníkom a čistou reláciou. [Príprava údajov](../tests/parabank-fixtures.md)
3. Po prihlásení sa musí otvoriť `overview.htm` a v tabuľke sa musí ukázať aspoň jeden účet. Nadpis sa totiž môže zobraziť skôr, než sa načítajú údaje.
4. Kritické riziká sú prijatie nesprávneho hesla, nedostupný účet po platnom prihlásení a prístup k účtom po odhlásení. Pri poslednom scenári je rozhodujúca nová požiadavka na chránenú URL, lebo história prehliadača môže dočasne zobraziť starú stránku.
5. Otvorená otázka je politika opakovaných chybných pokusov. CV3 zadáva samostatný model zamykania. Pre ParaBank treba politiku potvrdiť s vlastníkom systému. [Prieskum opakovaných pokusov](cv03/exploratory-notes.md)

Popis aplikácie a lokálneho nasadenia. [ParaBank](https://github.com/parasoft/parabank)
